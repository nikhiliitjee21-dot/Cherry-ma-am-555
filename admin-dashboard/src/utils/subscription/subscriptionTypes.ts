/**
 * Subscription Data Models, Tier Plans & Storage Key Constants
 */

export interface SubscriptionPlan {
  id: string;
  name: string;
  tagline?: string;
  price?: number;
  priceINR: number;
  originalPriceINR?: number;
  durationMonths: number;
  durationLabel?: string;
  description?: string;
  features: string[];
  popular?: boolean;
  [key: string]: any;
}

export interface UpiConfig {
  upiId?: string;
  receiverUpiId?: string;
  merchantName: string;
  notes?: string;
  [key: string]: any;
}

export interface StudentSubscriptionRecord {
  id: string;
  studentId?: string;
  studentName?: string;
  studentEmail?: string;
  grade?: string;
  board?: string;
  subject?: string;
  mediumOfLearning?: string;
  planId: string;
  planName: string;
  price?: number;
  amountINR?: number;
  status: "active" | "expired" | "revoked" | "pending" | "pending_verification";
  startDate?: string;
  expiryDate?: string;
  expiresAt?: string | number;
  utrNumber?: string;
  approvedBy?: string;
  notes?: string;
  updatedAt?: number;
  isPro?: boolean;
  [key: string]: any;
}

export interface SubscriptionState {
  isSubscribed: boolean;
  isPro?: boolean;
  activePlan?: SubscriptionPlan;
  subscriptionRecord?: StudentSubscriptionRecord;
  expiryDate?: string;
  [key: string]: any;
}

export const DEFAULT_SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: "monthly_49",
    name: "Monthly Pro",
    price: 49,
    priceINR: 49,
    originalPriceINR: 99,
    durationMonths: 1,
    durationLabel: "1 Month",
    description: "Full access to live AI classroom & labs",
    features: [
      "Unlimited Socratic live voice classes",
      "Interactive STEM Virtual Lab",
      "10-Year PYQ 80/20 Analysis",
      "Offline Audio Podcasts",
    ],
  },
  {
    id: "semiannual_149",
    name: "Half-Yearly Topper",
    price: 149,
    priceINR: 149,
    originalPriceINR: 299,
    durationMonths: 6,
    durationLabel: "6 Months",
    description: "Most popular choice for board preparation",
    popular: true,
    features: [
      "Everything in Monthly Pro",
      "2026 AI Predicted Board Papers",
      "Priority Doubt Resolution",
      "Detailed Performance Analytics",
    ],
  },
  {
    id: "annual_249",
    name: "Annual Master",
    price: 249,
    priceINR: 249,
    originalPriceINR: 499,
    durationMonths: 12,
    durationLabel: "12 Months",
    description: "Complete academic year coverage",
    features: [
      "All features for 365 days",
      "Unlimited Predicted Mock Tests",
      "Direct Mentor Guidance Sessions",
      "Free future feature upgrades",
    ],
  },
];

export const SUBSCRIPTION_PLANS = DEFAULT_SUBSCRIPTION_PLANS;

export const DEFAULT_UPI_CONFIG: UpiConfig = {
  upiId: "onlinework0876@okaxis",
  merchantName: "Cherry AI Education",
  notes: "Cherry AI Pro Subscription",
};

export const DEFAULT_RECEIVER_UPI_ID = DEFAULT_UPI_CONFIG.upiId;
export const DEFAULT_MERCHANT_NAME = DEFAULT_UPI_CONFIG.merchantName;

export const SUB_PLANS_KEY = "cherry_custom_sub_plans";
export const UPI_CONFIG_KEY = "cherry_custom_upi_config";
export const STUDENT_SUBS_KEY = "cherry_student_subscriptions";
export const CURRENT_USER_SUB_KEY = "cherry_current_user_sub";

export function getInitialSubscriptionState(): SubscriptionState {
  return {
    isSubscribed: false,
  };
}
