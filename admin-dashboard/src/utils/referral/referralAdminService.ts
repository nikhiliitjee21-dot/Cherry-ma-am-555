import { safeGetItem, safeSetItem } from "../safeStorage";
import { db } from "../../lib/firebase";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import {
  StudentReferralSummary,
  FraudFlag,
  ReferralCommissionConfig,
  SUMMARIES_KEY,
} from "./referralTypes";
import {
  getReferralCommissionConfig,
  saveReferralCommissionConfig,
} from "./referralTierService";
import {
  loadReferralState,
  saveReferralState,
} from "./referralAccountService";
import { getAllWithdrawalRequests } from "./referralWithdrawalService";

export function getAllStudentReferralSummaries(_mergedStudents?: any): StudentReferralSummary[] {
  try {
    const raw = safeGetItem(SUMMARIES_KEY, "");
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {}

  const state = loadReferralState();
  return [
    {
      studentId: state.userId,
      studentName: "Active Scholar",
      referralCode: state.referralCode,
      totalEarningsINR: state.totalEarningsINR,
      currentBalanceINR: state.currentBalanceINR,
      walletBalance: state.currentBalanceINR,
      totalWithdrawnINR: state.totalWithdrawnINR,
      withdrawnAmount: state.totalWithdrawnINR,
      totalEarned: state.totalEarningsINR,
      referralsCount: state.directReferralsCount,
      totalTeamMembers: state.directReferralsCount + (state.level5NetworkCount || 0),
      status: "active",
      joinedAt: Date.now() - 86400000 * 7,
    },
  ];
}

export function getReferralSystemMetrics(referralSummaries?: any) {
  const summaries: StudentReferralSummary[] = Array.isArray(referralSummaries)
    ? referralSummaries
    : getAllStudentReferralSummaries();
  const withdrawals = getAllWithdrawalRequests();

  const totalEarnings = summaries.reduce((acc, s) => acc + (s.totalEarningsINR || s.totalEarned || 0), 0);
  const totalWithdrawn = withdrawals
    .filter((w) => w.status === "approved")
    .reduce((acc, w) => acc + w.amountINR, 0);
  const totalBalance = summaries.reduce((acc, s) => acc + (s.currentBalanceINR || s.walletBalance || 0), 0);
  const directMembers = summaries.reduce((acc, s) => acc + (s.referralsCount || 0), 0);
  const indirectMembers = summaries.reduce((acc, s) => acc + Math.max(0, (s.totalTeamMembers || 0) - (s.referralsCount || 0)), 0);
  const flagged = summaries.filter((s: any) => s.isFrozen || (s.fraudFlags && s.fraudFlags.length > 0)).length;

  const pendingPayouts = withdrawals
    .filter((w) => w.status === "pending")
    .reduce((acc, w) => acc + w.amountINR, 0);

  return {
    totalReferrals: directMembers,
    totalReferrers: summaries.length,
    activeReferrers: summaries.length,
    totalConversions: directMembers,
    totalDirectMembers: directMembers,
    totalIndirectMembers: indirectMembers,
    totalNetworkMembers: directMembers + indirectMembers,
    totalCommissionsEarned: totalEarnings,
    totalActiveWalletBalance: totalBalance,
    totalCommissionsWithdrawn: totalWithdrawn,
    totalCommissionsPaidINR: totalWithdrawn,
    pendingCommissionsINR: pendingPayouts > 0 ? pendingPayouts : totalBalance,
    totalFlaggedAccounts: flagged,
    totalCommissionDistributedINR: totalEarnings,
    pendingPayoutsINR: pendingPayouts,
    completedPayoutsINR: totalWithdrawn,
  };
};

export function toggleStudentReferralStatus(studentId: string, newStatus?: string): void {
  const all = getAllStudentReferralSummaries();
  const updated = all.map((s) =>
    s.studentId === studentId
      ? {
          ...s,
          status: (newStatus || (s.status === "active" ? "suspended" : "active")) as StudentReferralSummary["status"],
        }
      : s
  );
  safeSetItem(SUMMARIES_KEY, JSON.stringify(updated));
}

export function toggleFreezeStudentReferralAccount(
  studentId: string,
  studentName?: string,
  nextFreezeState?: boolean,
  freezeReason?: string
): { success: boolean; message: string } {
  const all = getAllStudentReferralSummaries();
  const target = all.find((s) => s.studentId === studentId);
  const frozen = typeof nextFreezeState === "boolean" ? nextFreezeState : target?.status !== "frozen";
  const updated = all.map((s) =>
    s.studentId === studentId
      ? {
          ...s,
          status: (frozen ? "frozen" : "active") as StudentReferralSummary["status"],
          isFrozen: frozen,
          freezeReason: frozen ? freezeReason : undefined,
        }
      : s
  );
  safeSetItem(SUMMARIES_KEY, JSON.stringify(updated));
  const sName = studentName || target?.studentName || "Student";
  return {
    success: true,
    message: frozen
      ? `Frozen referral account for ${sName} 🔒`
      : `Unfrozen referral account for ${sName} 🔓`,
  };
}

export function addStudentFraudFlag(
  studentId: string,
  nameOrFlag: any,
  maybeFlag?: any
): { success: boolean; message: string } {
  const flagData = typeof maybeFlag === "object" ? maybeFlag : typeof nameOrFlag === "object" ? nameOrFlag : {};
  const sName = typeof nameOrFlag === "string" ? nameOrFlag : "Student";
  const all = getAllStudentReferralSummaries();
  const newFlag: FraudFlag = {
    id: `flag_${Date.now()}`,
    reason: flagData.reason || "Suspicious referral activity flagged by admin",
    severity: flagData.severity || "medium",
    type: flagData.type || "manual",
    createdAt: Date.now(),
    ...flagData,
  };
  const updated = all.map((s) =>
    s.studentId === studentId
      ? { ...s, fraudFlags: [...(s.fraudFlags || []), newFlag] }
      : s
  );
  safeSetItem(SUMMARIES_KEY, JSON.stringify(updated));
  return {
    success: true,
    message: `Fraud observation recorded for ${sName} ⚠️`,
  };
}

export function dismissStudentFraudFlag(
  studentId: string,
  nameOrFlagId: string,
  maybeFlagId?: string
): { success: boolean; message: string } {
  const flagId = maybeFlagId || nameOrFlagId;
  const sName = maybeFlagId ? nameOrFlagId : "Student";
  const all = getAllStudentReferralSummaries();
  const updated = all.map((s) =>
    s.studentId === studentId
      ? { ...s, fraudFlags: (s.fraudFlags || []).filter((f) => f.id !== flagId) }
      : s
  );
  safeSetItem(SUMMARIES_KEY, JSON.stringify(updated));
  return {
    success: true,
    message: `Fraud flag dismissed for ${sName} ✅`,
  };
}

export function adjustStudentWalletBalance(
  studentId: string,
  studentNameOrDelta: any,
  adjustmentTypeOrNotes?: any,
  amount?: any,
  _notes?: any
): { success: boolean; message: string } {
  let deltaINR = 0;
  let sName = "Student";
  if (typeof studentNameOrDelta === "number") {
    deltaINR = studentNameOrDelta;
  } else {
    sName = String(studentNameOrDelta || "Student");
    const isCredit = adjustmentTypeOrNotes === "credit" || adjustmentTypeOrNotes === "bonus" || adjustmentTypeOrNotes === "add";
    const numAmt = Number(amount) || 0;
    deltaINR = isCredit ? numAmt : -numAmt;
  }

  const state = loadReferralState(sName, studentId);
  state.currentBalanceINR = (state.currentBalanceINR || 0) + deltaINR;
  state.walletBalance = state.currentBalanceINR;
  if (deltaINR > 0) {
    state.totalEarningsINR = (state.totalEarningsINR || 0) + deltaINR;
  }
  saveReferralState(state, studentId);

  const all = getAllStudentReferralSummaries();
  const updated = all.map((s) =>
    s.studentId === studentId
      ? {
          ...s,
          currentBalanceINR: state.currentBalanceINR,
          walletBalance: state.currentBalanceINR,
          totalEarningsINR: state.totalEarningsINR,
        }
      : s
  );
  safeSetItem(SUMMARIES_KEY, JSON.stringify(updated));

  const sign = deltaINR >= 0 ? "+" : "-";
  return {
    success: true,
    message: `Wallet balance adjusted by ${sign}₹${Math.abs(deltaINR)} for ${sName} 💳`,
  };
}

export async function syncCommissionConfigFromCloud(): Promise<{ config: ReferralCommissionConfig; success: boolean; message: string }> {
  try {
    const docRef = doc(db, "system_config", "referral_commissions");
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      const cloudConfig = snap.data() as ReferralCommissionConfig;
      saveReferralCommissionConfig(cloudConfig);
      return { config: cloudConfig, success: true, message: "Referral commission config fetched from Cloud! ☁️" };
    }
  } catch (err) {
    console.warn("[ReferralStore] Cloud sync failed:", err);
  }
  return { config: getReferralCommissionConfig(), success: false, message: "Could not fetch from Cloud, using local settings." };
}

export async function saveCommissionConfigToCloud(config?: ReferralCommissionConfig): Promise<{ success: boolean }> {
  try {
    const toSave = config || getReferralCommissionConfig();
    saveReferralCommissionConfig(toSave);
    const docRef = doc(db, "system_config", "referral_commissions");
    await setDoc(docRef, { ...toSave, updatedAt: serverTimestamp() }, { merge: true });
    return { success: true };
  } catch (err) {
    console.warn("[ReferralStore] Cloud save failed:", err);
    return { success: false };
  }
}
