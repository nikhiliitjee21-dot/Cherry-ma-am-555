import { safeGetItem, safeSetItem } from "../safeStorage";
import {
  ReferralAccountState,
  ReferralLookupResult,
  REFERRAL_STATE_KEY,
} from "./referralTypes";

export function loadReferralState(nameOrId?: string, uid?: string): ReferralAccountState {
  const effectiveUid = uid || (nameOrId && nameOrId.startsWith("user_") ? nameOrId : "local_user");
  const key = `${REFERRAL_STATE_KEY}_${effectiveUid}`;
  try {
    const raw = safeGetItem(key, "") || safeGetItem(REFERRAL_STATE_KEY, "");
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed) {
        const bal = parsed.walletBalance ?? parsed.currentBalanceINR ?? 0;
        return {
          userId: parsed.userId || effectiveUid,
          userName: parsed.userName || (typeof nameOrId === "string" && !nameOrId.startsWith("user_") ? nameOrId : "Student"),
          referralCode: parsed.referralCode || `CHERRY${effectiveUid.slice(-4).toUpperCase()}`,
          walletBalance: bal,
          currentBalanceINR: bal,
          totalEarningsINR: parsed.totalEarningsINR ?? 0,
          totalWithdrawnINR: parsed.totalWithdrawnINR ?? 0,
          directReferralsCount: parsed.directReferralsCount ?? 0,
          level5NetworkCount: parsed.level5NetworkCount ?? 0,
          tierCounts: parsed.tierCounts || { 1: parsed.directReferralsCount || 0, 2: 0, 3: 0, 4: 0, 5: 0 },
          activities: parsed.activities || [],
          withdrawals: parsed.withdrawals || [],
          referredUsers: parsed.referredUsers || [],
          lastMissedEarning: parsed.lastMissedEarning,
        };
      }
    }
  } catch {}

  const initial: ReferralAccountState = {
    userId: effectiveUid,
    userName: typeof nameOrId === "string" && !nameOrId.startsWith("user_") ? nameOrId : "Student",
    referralCode: `CHERRY${effectiveUid.slice(-4).toUpperCase()}`,
    walletBalance: 0,
    currentBalanceINR: 0,
    totalEarningsINR: 0,
    totalWithdrawnINR: 0,
    directReferralsCount: 0,
    level5NetworkCount: 0,
    tierCounts: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
    activities: [],
    withdrawals: [],
    referredUsers: [],
  };
  saveReferralState(initial, effectiveUid);
  return initial;
}

export function saveReferralState(state: ReferralAccountState, uid?: string): void {
  const effectiveUid = uid || state.userId || "local_user";
  state.walletBalance = state.walletBalance ?? state.currentBalanceINR ?? 0;
  state.currentBalanceINR = state.currentBalanceINR ?? state.walletBalance ?? 0;
  safeSetItem(`${REFERRAL_STATE_KEY}_${effectiveUid}`, JSON.stringify(state));
  safeSetItem(REFERRAL_STATE_KEY, JSON.stringify(state));
  if (typeof window !== "undefined") {
    try {
      window.dispatchEvent(new CustomEvent("cherry_referrals_updated", { detail: state }));
    } catch (_) {}
  }
}

export function lookupReferralCode(
  code: string,
  _studentId?: string,
  _studentName?: string,
  _planOptions?: any
): ReferralLookupResult {
  const clean = (code || "").trim().toUpperCase();
  if (!clean || clean.length < 4) {
    return { valid: false, message: "Please enter a valid invite code." };
  }

  // Check locally
  const state = loadReferralState();
  if (state.referralCode === clean) {
    return {
      valid: true,
      referrerName: "Scholar Friend",
      referrerUid: state.userId,
      discountPercent: 10,
      message: "🎉 Referral code applied! You get a 10% instant discount.",
    };
  }

  // Accept general format CHERRY*
  if (clean.startsWith("CHERRY")) {
    return {
      valid: true,
      referrerName: "Peer Scholar",
      referrerUid: `ref_${clean}`,
      discountPercent: 10,
      message: "🎉 Valid invite code applied! 10% instant discount credited.",
    };
  }

  return { valid: false, message: "Invite code not found or expired." };
}

export async function distributeAndCreditReferralCommission(params: {
  referralCode?: string;
  referrerCode?: string;
  newStudentId?: string;
  newStudentName?: string;
  newStudentGrade?: string;
  newStudentEmail?: string;
  buyerUid?: string;
  buyerName?: string;
  amountINR?: number;
  planPriceINR?: number;
  planDurationMonths?: number;
  planId?: string;
  planName?: string;
  [key: string]: any;
}): Promise<{ success: boolean; message: string; isSelfReferral?: boolean }> {
  const code = (params.referralCode || params.referrerCode || "").trim().toUpperCase();
  const state = loadReferralState();
  const currentUserId = params.newStudentId || params.buyerUid;

  if (code === state.referralCode && currentUserId === state.userId) {
    return {
      success: false,
      message: "Self-referral is not permitted.",
      isSelfReferral: true,
    };
  }

  const amount = params.amountINR || params.planPriceINR || 49;
  const reward = Math.round(amount * 0.2); // 20%
  state.totalEarningsINR += reward;
  state.currentBalanceINR += reward;
  state.directReferralsCount += 1;
  state.referredUsers = [
    {
      id: currentUserId || `buyer_${Date.now()}`,
      name: params.newStudentName || params.buyerName || "Student",
      date: new Date().toISOString(),
      level: 1,
      planPurchased: params.planName || "Pro Plan",
      commissionEarnedINR: reward,
    },
    ...(state.referredUsers || []),
  ];
  saveReferralState(state);

  return {
    success: true,
    message: `🎉 Invite code applied! 20% reward (₹${reward}) credited.`,
  };
}
