import { db } from "../../lib/firebase";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import {
  SubscriptionPlan,
  UpiConfig,
  StudentSubscriptionRecord,
  SubscriptionState,
} from "./subscriptionTypes";
import {
  getActiveSubscriptionPlans,
  saveCustomSubscriptionPlans,
  getActiveUpiConfig,
  saveCustomUpiConfig,
} from "./subscriptionConfigService";
import {
  getStudentSubscriptions,
  saveStudentSubscriptions,
  saveSubscriptionState,
} from "./studentSubscriptionService";

export async function checkStudentApprovalStatus(params: {
  studentId?: string;
  studentEmail?: string;
  studentName?: string;
}): Promise<{ isApproved: boolean; record?: StudentSubscriptionRecord }> {
  // Check local store first
  const subs = getStudentSubscriptions();
  const matched = subs.find(
    (s) =>
      (params.studentId && s.studentId === params.studentId) ||
      (params.studentEmail && s.studentEmail === params.studentEmail)
  );

  if (matched && matched.status === "active") {
    matched.isPro = true;
    const state: SubscriptionState = {
      isSubscribed: true,
      subscriptionRecord: matched,
      expiryDate: matched.expiryDate,
    };
    saveSubscriptionState(state);
    return { isApproved: true, record: matched };
  }

  // Check Firestore
  try {
    if (params.studentId) {
      const docRef = doc(db, "student_subscriptions", params.studentId);
      const snap = await getDoc(docRef);
      if (snap.exists()) {
        const data = snap.data() as StudentSubscriptionRecord;
        if (data.status === "active") {
          data.isPro = true;
          saveSubscriptionState({
            isSubscribed: true,
            subscriptionRecord: data,
            expiryDate: data.expiryDate,
          });
          return { isApproved: true, record: data };
        }
      }
    }
  } catch (e) {
    console.warn("[SubscriptionStore] Firestore check approval status error:", e);
  }

  return { isApproved: false };
}

export async function saveStudentSubscriptionToCloud(record: StudentSubscriptionRecord): Promise<boolean> {
  try {
    const docId = record.studentId || record.id || `sub_${Date.now()}`;
    const docRef = doc(db, "student_subscriptions", docId);
    await setDoc(docRef, { ...record, updatedAt: serverTimestamp() }, { merge: true });
    return true;
  } catch (err) {
    console.warn("[SubscriptionStore] Save student sub to cloud failed:", err);
    return false;
  }
}

export async function provisionStudentDirectlyByAdmin(params: {
  studentName: string;
  studentPhone?: string;
  studentEmail?: string;
  grade: string;
  board: string;
  subject: string;
  mediumOfLearning: string;
  planId: string;
  adminEmail: string;
  notes?: string;
}): Promise<{ subscriptionRecord: StudentSubscriptionRecord }> {
  const plans = getActiveSubscriptionPlans();
  const plan = plans.find((p) => p.id === params.planId) || plans[0];
  const now = new Date();
  const expiry = new Date();
  expiry.setMonth(expiry.getMonth() + (plan?.durationMonths || 1));

  const studentId = `admin_std_${Date.now()}`;
  const record: StudentSubscriptionRecord = {
    id: `sub_${Date.now()}`,
    studentId,
    studentName: params.studentName,
    studentEmail: params.studentEmail,
    grade: params.grade,
    board: params.board,
    subject: params.subject,
    mediumOfLearning: params.mediumOfLearning,
    planId: plan.id,
    planName: plan.name,
    price: plan.price,
    status: "active",
    startDate: now.toISOString(),
    expiryDate: expiry.toISOString(),
    approvedBy: params.adminEmail,
    notes: params.notes,
    isPro: true,
    updatedAt: Date.now(),
  };

  const current = getStudentSubscriptions();
  saveStudentSubscriptions([record, ...current]);
  await saveStudentSubscriptionToCloud(record);

  return { subscriptionRecord: record };
}

export async function syncSubscriptionSettingsFromCloud(): Promise<{
  plans: SubscriptionPlan[];
  upiConfig: UpiConfig;
} | null> {
  try {
    const docRef = doc(db, "system_config", "subscriptions");
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      const data = snap.data();
      if (data.plans) saveCustomSubscriptionPlans(data.plans);
      if (data.upi) saveCustomUpiConfig(data.upi);
      return {
        plans: data.plans || getActiveSubscriptionPlans(),
        upiConfig: data.upi || getActiveUpiConfig(),
      };
    }
  } catch (err) {
    console.warn("[SubscriptionStore] Cloud sync failed:", err);
  }
  return {
    plans: getActiveSubscriptionPlans(),
    upiConfig: getActiveUpiConfig(),
  };
}

export async function saveSubscriptionSettingsToCloud(
  plans?: SubscriptionPlan[],
  upiConfig?: UpiConfig
): Promise<boolean> {
  try {
    if (plans) saveCustomSubscriptionPlans(plans);
    if (upiConfig) saveCustomUpiConfig(upiConfig);
    const docRef = doc(db, "system_config", "subscriptions");
    await setDoc(
      docRef,
      {
        plans: plans || getActiveSubscriptionPlans(),
        upi: upiConfig || getActiveUpiConfig(),
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
    return true;
  } catch (err) {
    console.warn("[SubscriptionStore] Cloud save failed:", err);
    return false;
  }
}

export async function syncStudentSubscriptionsFromCloud(): Promise<StudentSubscriptionRecord[] | null> {
  return getStudentSubscriptions();
}
