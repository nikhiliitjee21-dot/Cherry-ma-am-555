import { safeGetItem, safeSetItem } from "../safeStorage";
import {
  WithdrawalRecord,
  ReferralAccountState,
  WITHDRAWALS_KEY,
} from "./referralTypes";
import { getReferralCommissionConfig } from "./referralTierService";
import { loadReferralState, saveReferralState } from "./referralAccountService";
import { saveWithdrawalToCloud, updateCloudWithdrawalStatus } from "./cloudPayoutService";

// In-memory mutex to prevent concurrent race conditions on rapid double-taps
const activeWithdrawalLocks = new Set<string>();

export function getAllWithdrawalRequests(_mergedStudents?: any): WithdrawalRecord[] {
  try {
    const raw = safeGetItem(WITHDRAWALS_KEY, "[]");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function requestWithdrawal(
  arg1: any,
  arg2?: any,
  arg3?: any,
  arg4?: any,
  arg5?: any
): { success: boolean; message: string; record?: WithdrawalRecord; updatedState?: ReferralAccountState } {
  let state: ReferralAccountState;
  let amountINR: number;
  let upiId: string;
  let userId: string;
  let userName: string;

  if (typeof arg1 === "object" && arg1 !== null) {
    state = { ...arg1 };
    amountINR = Number(arg2) || 0;
    upiId = String(arg3 || "").trim();
    userId = String(arg4 || state.userId || "user_local");
    userName = String(arg5 || state.userName || "Student");
  } else {
    userId = String(arg1 || "user_local");
    userName = String(arg2 || "Student");
    upiId = String(arg3 || "").trim();
    amountINR = Number(arg4) || 0;
    state = loadReferralState(userName, userId);
  }

  // 1. Concurrency Mutex Lock: Prevent concurrent clicks within 2 seconds
  if (activeWithdrawalLocks.has(userId)) {
    return {
      success: false,
      message: "A withdrawal request is currently processing. Please wait a moment.",
      updatedState: state,
    };
  }

  // 2. Duplicate Idempotency Guard: Prevent duplicate submissions within 8 seconds
  const now = Date.now();
  const recentDuplicate = (state.withdrawals || []).find((w) => {
    if (w.status !== "pending") return false;
    const reqTime = new Date(w.requestedAt).getTime();
    return (now - reqTime < 8000) || (w.upiId === upiId && w.amountINR === amountINR && now - reqTime < 45000);
  });

  if (recentDuplicate) {
    return {
      success: false,
      message: "A pending withdrawal request is already in progress. Please wait for it to be processed.",
      updatedState: state,
    };
  }

  const config = getReferralCommissionConfig();
  const minLimit = config.minWithdrawalLimit || config.minimumWithdrawalINR || 50;

  if (amountINR < minLimit) {
    return {
      success: false,
      message: `Minimum withdrawal amount is ₹${minLimit}.`,
      updatedState: state,
    };
  }

  const currentBalance = state.walletBalance ?? state.currentBalanceINR ?? 0;
  if (amountINR > currentBalance) {
    return {
      success: false,
      message: "Insufficient wallet balance.",
      updatedState: state,
    };
  }

  activeWithdrawalLocks.add(userId);
  setTimeout(() => activeWithdrawalLocks.delete(userId), 2500);

  const isAutoApprove = amountINR <= config.autoApproveBelowINR;
  const record: WithdrawalRecord = {
    id: `wdr_${Date.now()}`,
    userId,
    userName,
    upiId,
    amount: amountINR,
    amountINR,
    status: isAutoApprove ? "approved" : "pending",
    requestedAt: new Date().toISOString(),
    processedAt: isAutoApprove ? new Date().toISOString() : undefined,
    utrNumber: isAutoApprove ? `UTR${Date.now().toString().slice(-8)}` : undefined,
  };

  state.walletBalance = currentBalance - amountINR;
  state.currentBalanceINR = state.walletBalance;
  state.totalWithdrawnINR = (state.totalWithdrawnINR || 0) + amountINR;
  state.withdrawals = [record, ...(state.withdrawals || [])];
  saveReferralState(state, userId);

  const allWd = getAllWithdrawalRequests();
  const updatedAllWd = [record, ...allWd.filter((w) => w.id !== record.id)];
  safeSetItem(WITHDRAWALS_KEY, JSON.stringify(updatedAllWd));
  if (typeof window !== "undefined") {
    try {
      window.dispatchEvent(new CustomEvent("cherry_referrals_updated", { detail: updatedAllWd }));
    } catch (_) {}
  }
  saveWithdrawalToCloud(record).catch((e) => console.warn("Cloud payout save deferred:", e));

  return {
    success: true,
    message: "Withdrawal requested successfully!",
    record,
    updatedState: state,
  };
}

export function approveWithdrawalRequest(id: string, notes?: string, _mergedStudents?: any): { success: boolean; message: string } {
  const all = getAllWithdrawalRequests();
  const target = all.find((w) => w.id === id);
  if (!target) {
    return { success: false, message: "Withdrawal request not found." };
  }
  const resolvedUtr = notes && !notes.includes(" ") ? notes : target.utrNumber || `UTR${Date.now()}`;
  const updated = all.map((w) =>
    w.id === id
      ? {
          ...w,
          status: "approved" as WithdrawalRecord["status"],
          processedAt: new Date().toISOString(),
          adminNotes: notes,
          utrNumber: resolvedUtr,
        }
      : w
  );
  safeSetItem(WITHDRAWALS_KEY, JSON.stringify(updated));

  // Sync student's personal account state
  try {
    const studentState = loadReferralState(target.userName, target.userId);
    studentState.withdrawals = (studentState.withdrawals || []).map((w) =>
      w.id === id
        ? {
            ...w,
            status: "approved" as WithdrawalRecord["status"],
            processedAt: new Date().toISOString(),
            adminNotes: notes,
            utrNumber: resolvedUtr,
          }
        : w
    );
    saveReferralState(studentState, target.userId);
  } catch (err) {
    console.warn("[ReferralWithdrawal] Error updating student account state:", err);
  }

  if (typeof window !== "undefined") {
    try {
      window.dispatchEvent(new CustomEvent("cherry_referrals_updated", { detail: updated }));
    } catch (_) {}
  }

  updateCloudWithdrawalStatus(id, "approved", resolvedUtr, notes).catch((e) =>
    console.warn("Cloud payout approval deferred:", e)
  );
  const payoutAmt = target.amountINR ?? target.amount ?? 0;
  return { success: true, message: `Approved payout of ₹${payoutAmt} for ${target.userName || "Student"} ✅` };
}

export function rejectWithdrawalRequest(id: string, notes?: string, _mergedStudents?: any): { success: boolean; message: string } {
  const all = getAllWithdrawalRequests();
  const target = all.find((w) => w.id === id);
  if (!target) {
    return { success: false, message: "Withdrawal request not found." };
  }
  // refund balance and update withdrawal item status in student's state
  const refundAmt = target.amountINR ?? target.amount ?? 0;
  const state = loadReferralState(target.userName, target.userId);
  state.currentBalanceINR = (state.currentBalanceINR || 0) + refundAmt;
  state.walletBalance = state.currentBalanceINR;
  state.totalWithdrawnINR = Math.max(0, (state.totalWithdrawnINR || 0) - refundAmt);
  state.withdrawals = (state.withdrawals || []).map((w) =>
    w.id === id
      ? {
          ...w,
          status: "rejected" as WithdrawalRecord["status"],
          processedAt: new Date().toISOString(),
          adminNotes: notes,
          rejectionReason: notes,
        }
      : w
  );
  saveReferralState(state, target.userId);

  const updated = all.map((w) =>
    w.id === id
      ? {
          ...w,
          status: "rejected" as WithdrawalRecord["status"],
          processedAt: new Date().toISOString(),
          adminNotes: notes,
        }
      : w
  );
  safeSetItem(WITHDRAWALS_KEY, JSON.stringify(updated));

  if (typeof window !== "undefined") {
    try {
      window.dispatchEvent(new CustomEvent("cherry_referrals_updated", { detail: updated }));
    } catch (_) {}
  }

  updateCloudWithdrawalStatus(id, "rejected", undefined, notes).catch((e) =>
    console.warn("Cloud payout reject deferred:", e)
  );
  return { success: true, message: `Rejected payout request. ₹${refundAmt} refunded to student wallet. 🔄` };
}
