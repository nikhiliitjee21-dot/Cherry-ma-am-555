/**
 * types.ts
 * Unified Type Definitions for Student Profile, Account & Revision Domain
 */
import type { SubscriptionPlan, SubscriptionState } from "../../../utils/subscriptionStore";

export type { SubscriptionPlan, SubscriptionState };

export type {
  BoardSnapshot,
  StudentAccountHubProps,
} from "../../../components/account/accountTypes";

export type {
  LearnerProfileModalProps,
  LearnerTab,
} from "../../../components/learnerProfile/types";

export type {
  ReferAndEarnHubProps,
  ReferralTab,
  ReferralHeroWalletProps,
  ReferralAlertsProps,
  ReferralShareBarProps,
  ReferralPlanTabProps,
  ReferralCalculatorTabProps,
  ReferralHistoryTabProps,
  ReferralRulesTabProps,
  ReferralModalsProps,
} from "../../../components/referral/referralTypes";

export interface StudentOnboardingFormProps {
  key?: string | number;
  initialName: string;
  onSubmit: (data: { name: string; grade: string; board: string; mediumOfLearning: string }) => Promise<void>;
}

export interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  studentName?: string;
  onToast: (msg: string, type: "success" | "error" | "info") => void;
}
