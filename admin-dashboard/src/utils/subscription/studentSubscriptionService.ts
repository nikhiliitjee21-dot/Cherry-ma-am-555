import { safeGetItem, safeSetItem, safeRemoveItem } from "../safeStorage";
import {
  SubscriptionPlan,
  StudentSubscriptionRecord,
  SubscriptionState,
  STUDENT_SUBS_KEY,
  CURRENT_USER_SUB_KEY,
  getInitialSubscriptionState,
} from "./subscriptionTypes";
import { getActiveSubscriptionPlans } from "./subscriptionConfigService";

export function loadSubscriptionState(): SubscriptionState {
  try {
    const raw = safeGetItem(CURRENT_USER_SUB_KEY, "");
    if (!raw) return getInitialSubscriptionState();
    const state = JSON.parse(raw);
    if (state.expiryDate && new Date(state.expiryDate).getTime() < Date.now()) {
      return { ...state, isSubscribed: false };
    }
    return state;
  } catch {
    return getInitialSubscriptionState();
  }
}

export function saveSubscriptionState(state: SubscriptionState): void {
  safeSetItem(CURRENT_USER_SUB_KEY, JSON.stringify(state));
}

export function clearUserSubscriptionState(): void {
  safeRemoveItem(CURRENT_USER_SUB_KEY);
}

export function isStudentSubscribed(state?: SubscriptionState): boolean {
  const current = state || loadSubscriptionState();
  return Boolean(current.isSubscribed);
}

export function getStudentSubscriptions(): StudentSubscriptionRecord[] {
  try {
    const raw = safeGetItem(STUDENT_SUBS_KEY, "[]");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveStudentSubscriptions(records: StudentSubscriptionRecord[]): void {
  safeSetItem(STUDENT_SUBS_KEY, JSON.stringify(records));
  if (typeof window !== "undefined") {
    try {
      window.dispatchEvent(new CustomEvent("cherry_student_subscriptions_updated", { detail: records }));
    } catch (_) {}
  }
}

function notifySubscriptionChange(record: StudentSubscriptionRecord): void {
  if (typeof window !== "undefined") {
    try {
      const isSubscribed =
        record.status === "active" &&
        (record.expiryDate ? new Date(record.expiryDate).getTime() > Date.now() : true);
      const subState = {
        isSubscribed,
        isPro: isSubscribed,
        activePlan: {
          id: record.planId || "pro_plan",
          name: record.planName || "Pro Plan",
          price: record.amountINR ?? record.price ?? 149,
          durationMonths: 6,
        },
        expiryDate: record.expiryDate,
        subscriptionRecord: record,
      };
      window.dispatchEvent(
        new CustomEvent("cherry_subscription_updated", { detail: subState })
      );
    } catch (_) {}
  }
}

export function activateSubscription(plan: SubscriptionPlan, utr: string = ""): SubscriptionState {
  const expiry = new Date();
  expiry.setMonth(expiry.getMonth() + plan.durationMonths);

  const state: SubscriptionState = {
    isSubscribed: true,
    activePlan: plan,
    expiryDate: expiry.toISOString(),
  };

  saveSubscriptionState(state);
  return state;
}

export function recordStudentUtrPayment(params: {
  studentId: string;
  studentName?: string;
  studentEmail?: string;
  grade?: string;
  board?: string;
  subject?: string;
  mediumOfLearning?: string;
  planId: string;
  amountINR?: number;
  utrNumber: string;
  status?: "pending_verification" | "active";
}): StudentSubscriptionRecord {
  const plans = getActiveSubscriptionPlans();
  const plan = plans.find((p) => p.id === params.planId) || plans[0];
  const now = new Date();
  const expiry = new Date();
  expiry.setMonth(expiry.getMonth() + (plan?.durationMonths || 1));

  const record: StudentSubscriptionRecord = {
    id: `req_${Date.now()}`,
    studentId: params.studentId,
    studentName: params.studentName,
    studentEmail: params.studentEmail,
    grade: params.grade,
    board: params.board,
    subject: params.subject,
    mediumOfLearning: params.mediumOfLearning,
    planId: plan.id,
    planName: plan.name,
    price: plan.price,
    amountINR: params.amountINR || plan.price,
    status: params.status || "pending_verification",
    startDate: now.toISOString(),
    expiryDate: expiry.toISOString(),
    utrNumber: params.utrNumber,
    isPro: true,
    updatedAt: Date.now(),
  };

  const current = getStudentSubscriptions();
  const updated = [record, ...current.filter((r) => r.studentId !== params.studentId)];
  saveStudentSubscriptions(updated);

  return record;
}

export function approveStudentSubscription(params: {
  studentId: string;
  planId: string;
  adminEmail: string;
  notes?: string;
  studentName?: string;
  studentEmail?: string;
}): StudentSubscriptionRecord | null {
  const plans = getActiveSubscriptionPlans();
  const plan = plans.find((p) => p.id === params.planId) || plans[0];
  const now = new Date();
  const expiry = new Date();
  expiry.setMonth(expiry.getMonth() + (plan?.durationMonths || 1));

  const record: StudentSubscriptionRecord = {
    id: `sub_${Date.now()}`,
    studentId: params.studentId,
    studentName: params.studentName,
    studentEmail: params.studentEmail,
    planId: plan.id,
    planName: plan.name,
    price: plan.price,
    status: "active",
    startDate: now.toISOString(),
    expiryDate: expiry.toISOString(),
    expiresAt: expiry.toISOString(),
    approvedBy: params.adminEmail,
    notes: params.notes,
    isPro: true,
    updatedAt: Date.now(),
  };

  const current = getStudentSubscriptions();
  const updated = [record, ...current.filter((r) => r.studentId !== params.studentId)];
  saveStudentSubscriptions(updated);
  notifySubscriptionChange(record);

  return record;
}

export function revokeStudentSubscription(
  param: string | { studentId: string; reason?: string },
  maybeReason?: string
): StudentSubscriptionRecord | null {
  const studentId = typeof param === "object" ? param.studentId : param;
  const reason = typeof param === "object" ? param.reason : maybeReason;
  const current = getStudentSubscriptions();
  const target = current.find((r) => r.studentId === studentId);
  if (!target) return null;
  target.status = "revoked";
  target.isPro = false;
  if (reason) target.notes = reason;
  target.updatedAt = Date.now();
  saveStudentSubscriptions([...current]);
  notifySubscriptionChange(target);
  return target;
}

export function extendStudentSubscription(
  param: string | { studentId: string; extraMonths?: number; days?: number },
  extraDaysOrMonths?: number
): StudentSubscriptionRecord | null {
  const studentId = typeof param === "object" ? param.studentId : param;
  let addedDays = 30;
  if (typeof param === "object") {
    if (param.extraMonths) addedDays = param.extraMonths * 30;
    else if (param.days) addedDays = param.days;
  } else if (typeof extraDaysOrMonths === "number") {
    addedDays = extraDaysOrMonths > 12 ? extraDaysOrMonths : extraDaysOrMonths * 30;
  }

  const current = getStudentSubscriptions();
  const target = current.find((r) => r.studentId === studentId);
  if (!target) return null;
  const currExp = new Date(target.expiryDate || "").getTime() > Date.now() ? new Date(target.expiryDate || "") : new Date();
  currExp.setDate(currExp.getDate() + addedDays);
  target.expiryDate = currExp.toISOString();
  target.expiresAt = target.expiryDate;
  target.status = "active";
  target.isPro = true;
  target.updatedAt = Date.now();
  saveStudentSubscriptions([...current]);
  notifySubscriptionChange(target);
  return target;
}

export function matchProvisionedStudent(
  query: string | { uid?: string; email?: string; phone?: string }
): any {
  const subs = getStudentSubscriptions();
  if (typeof query === "string") {
    const found = subs.find(
      (s) =>
        (s.studentId === query || s.studentEmail === query) &&
        s.status === "active" &&
        new Date(s.expiryDate || "").getTime() > Date.now()
    );
    return Boolean(found);
  }

  const cleanEmail = query.email?.toLowerCase();
  const cleanPhone = query.phone?.replace(/\D/g, "");
  const found = subs.find(
    (s) =>
      ((query.uid && s.studentId === query.uid) ||
        (cleanEmail && s.studentEmail?.toLowerCase() === cleanEmail) ||
        (cleanPhone && s.studentId?.includes(cleanPhone))) &&
      s.status === "active" &&
      new Date(s.expiryDate || "").getTime() > Date.now()
  );

  if (found) {
    found.isPro = true;
    return {
      isMatched: true,
      profileData: {
        name: found.studentName || "Student",
        grade: found.grade || "Class 10",
        board: found.board || "CBSE Board",
        subject: found.subject || "Science",
        mediumOfLearning: found.mediumOfLearning || "Hinglish",
      },
      subscription: found,
    };
  }

  return null;
}

export function getSubscriptionExpiryStatus(expiryDateStr?: string): {
  isExpired: boolean;
  daysRemaining: number;
  formattedText: string;
  isExpiringSoon?: boolean;
} {
  if (!expiryDateStr) {
    return { isExpired: true, daysRemaining: 0, formattedText: "No Expiry Set", isExpiringSoon: false };
  }
  const diffMs = new Date(expiryDateStr).getTime() - Date.now();
  const days = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  return {
    isExpired: days <= 0,
    daysRemaining: Math.max(0, days),
    formattedText: days > 0 ? `${days} days left` : "Expired",
    isExpiringSoon: days > 0 && days <= 7,
  };
}

export const getSubscriptionExpiryDetails = getSubscriptionExpiryStatus;

export function exportSubscriptionsToCSV(records: StudentSubscriptionRecord[]): string {
  const header = "Student ID,Student Name,Plan Name,Price,Status,Start Date,Expiry Date,Approved By,Notes\n";
  const rows = records
    .map(
      (r) =>
        `"${r.studentId}","${r.studentName || ""}","${r.planName}",${r.price},"${r.status}","${r.startDate}","${r.expiryDate}","${r.approvedBy || ""}","${r.notes || ""}"`
    )
    .join("\n");
  return header + rows;
}
