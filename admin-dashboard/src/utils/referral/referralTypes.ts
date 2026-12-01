/**
 * Referral System Interfaces, Tiers and Configuration Types
 */

export interface PlanReferralTier {
  id: string;
  name: string;
  label?: string;
  minMonths: number;
  durationMonths?: number;
  isMaxVip?: boolean;
  level1Percent: number;
  level2Percent: number;
  level3Percent: number;
  level4Percent: number;
  level5Percent: number;
  totalPercent?: number;
  badge: string;
  planName?: string;
  [key: string]: any;
}

export interface ReferralCommissionConfig {
  minimumWithdrawalINR: number;
  minWithdrawalLimit?: number;
  autoApproveBelowINR: number;
  allowSelfReferral: boolean;
  level1Reward?: number;
  level5Reward?: number;
  tiers: PlanReferralTier[];
  [key: string]: any;
}

export interface WithdrawalRecord {
  id: string;
  userId: string;
  userName: string;
  userEmail?: string;
  upiId: string;
  amount?: number;
  amountINR: number;
  status: "pending" | "approved" | "rejected" | "processing" | "successful";
  requestedAt: string;
  processedAt?: string;
  adminNotes?: string;
  utrNumber?: string;
  [key: string]: any;
}

export interface FraudFlag {
  id: string;
  type?: string;
  reason: string;
  severity: "low" | "medium" | "high";
  createdAt: number;
  [key: string]: any;
}

export interface StudentReferralSummary {
  studentId: string;
  studentName: string;
  studentEmail?: string;
  referralCode: string;
  totalEarningsINR: number;
  currentBalanceINR: number;
  totalWithdrawnINR: number;
  referralsCount: number;
  status: "active" | "suspended" | "frozen" | "paused";
  fraudFlags?: FraudFlag[];
  joinedAt?: number;
  isFrozen?: boolean;
  totalTeamMembers?: number;
  walletBalance?: number;
  withdrawnAmount?: number;
  totalEarned?: number;
  [key: string]: any;
}

export interface ReferralAccountState {
  userId: string;
  userName?: string;
  referralCode: string;
  walletBalance: number;
  totalEarningsINR: number;
  currentBalanceINR: number;
  totalWithdrawnINR: number;
  directReferralsCount: number;
  level5NetworkCount: number;
  tierCounts: Record<number, number>;
  activities?: Array<{
    id: string;
    level: number;
    status: string;
    amount: number;
    [key: string]: any;
  }>;
  lastMissedEarning?: {
    isAcknowledged?: boolean;
    missedDiffINR?: number;
    [key: string]: any;
  };
  withdrawals: WithdrawalRecord[];
  referredUsers?: Array<{
    id: string;
    name: string;
    date: string;
    level: number;
    planPurchased: string;
    commissionEarnedINR: number;
  }>;
  [key: string]: any;
}

export interface ReferralLookupResult {
  valid: boolean;
  referrerName?: string;
  referrerUid?: string;
  discountPercent?: number;
  message?: string;
  referralCode?: string;
  referrerTierLabel?: string;
  level1Percent?: number;
  level1Reward?: number | string;
  [key: string]: any;
}

export const PLAN_REFERRAL_TIERS: PlanReferralTier[] = [
  {
    id: "free",
    name: "Standard Learner",
    label: "Standard Learner",
    minMonths: 0,
    durationMonths: 0,
    isMaxVip: false,
    level1Percent: 10,
    level2Percent: 5,
    level3Percent: 3,
    level4Percent: 2,
    level5Percent: 1,
    totalPercent: 21,
    badge: "Free",
    planName: "Standard Learner",
  },
  {
    id: "pro_3m",
    name: "3 Months Scholar",
    label: "3 Months Scholar",
    minMonths: 3,
    durationMonths: 3,
    isMaxVip: false,
    level1Percent: 15,
    level2Percent: 8,
    level3Percent: 4,
    level4Percent: 2,
    level5Percent: 1,
    totalPercent: 30,
    badge: "Pro 3M",
    planName: "3 Months Scholar",
  },
  {
    id: "pro_6m",
    name: "Pro Scholar",
    label: "Pro Scholar",
    minMonths: 6,
    durationMonths: 6,
    isMaxVip: false,
    level1Percent: 20,
    level2Percent: 10,
    level3Percent: 5,
    level4Percent: 3,
    level5Percent: 2,
    totalPercent: 40,
    badge: "Pro 6M",
    planName: "Pro Scholar",
  },
  {
    id: "vip_12m",
    name: "VIP Topper",
    label: "VIP Topper",
    minMonths: 12,
    durationMonths: 12,
    isMaxVip: true,
    level1Percent: 30,
    level2Percent: 15,
    level3Percent: 8,
    level4Percent: 5,
    level5Percent: 3,
    totalPercent: 61,
    badge: "VIP 12M",
    planName: "VIP Topper",
  },
];

export const DEFAULT_PLAN_REFERRAL_TIERS = PLAN_REFERRAL_TIERS;

export const REFERRAL_5_LEVEL_CONFIG = {
  levels: [
    { level: 1, label: "Direct Referral", defaultPercent: 20 },
    { level: 2, label: "Level 2 Network", defaultPercent: 10 },
    { level: 3, label: "Level 3 Network", defaultPercent: 5 },
    { level: 4, label: "Level 4 Network", defaultPercent: 3 },
    { level: 5, label: "Level 5 Network", defaultPercent: 2 },
  ],
};

export const DEFAULT_REFERRAL_COMMISSION_CONFIG: ReferralCommissionConfig = {
  minimumWithdrawalINR: 50,
  minWithdrawalLimit: 50,
  autoApproveBelowINR: 500,
  allowSelfReferral: false,
  level1Reward: 30,
  level5Reward: 5,
  tiers: PLAN_REFERRAL_TIERS,
};

export const REFERRAL_STATE_KEY = "cherry_referral_state";
export const REFERRAL_CONFIG_KEY = "cherry_referral_config";
export const WITHDRAWALS_KEY = "cherry_all_withdrawals";
export const SUMMARIES_KEY = "cherry_student_referral_summaries";
