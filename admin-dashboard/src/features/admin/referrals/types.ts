/**
 * types.ts
 * Unified Type Definitions for Admin Referral & Affiliate Payouts Domain
 */
import type {
  StudentReferralSummary,
  WithdrawalRecord,
  ReferralCommissionConfig,
} from "../../../utils/referralStore";
import type { ReferralSystemMetrics } from "../core/types";

export type {
  StudentReferralSummary,
  WithdrawalRecord,
  ReferralCommissionConfig,
  ReferralSystemMetrics,
};

export interface AdminReferralsTabProps {
  referralSubTab: "network" | "payouts" | "settings";
  setReferralSubTab: (tab: "network" | "payouts" | "settings") => void;
  referralSummaries: StudentReferralSummary[];
  referralMetrics: ReferralSystemMetrics;
  allWithdrawals: WithdrawalRecord[];
  pendingWithdrawalCount: number;
  activeCommissionConfig: ReferralCommissionConfig;
  activeCommissionPlanTiers: any[];
  referralSearchQuery: string;
  setReferralSearchQuery: (val: string) => void;
  referralFilter: "all" | "active" | "balance" | "withdrawn" | "flagged";
  setReferralFilter: (val: any) => void;
  referralSortBy: "earnings" | "members" | "balance";
  setReferralSortBy: (val: "earnings" | "members" | "balance") => void;
  onOpenTierLedgerModal: () => void;
  onTriggerRefresh: () => void;
  onApprovePayoutClick: (record: WithdrawalRecord) => void;
  onRejectPayoutClick: (record: WithdrawalRecord) => void;
  onInspectStudent: (student: StudentReferralSummary) => void;
  onToggleReferralStatus: (studentId: string, status: "active" | "frozen") => void;
  onToast?: (message: string, type?: "success" | "error" | "info" | "warning") => void;
}

export interface AdminReferralNetworkSubTabProps {
  referralSummaries: StudentReferralSummary[];
  referralMetrics: ReferralSystemMetrics;
  activeCommissionConfig: ReferralCommissionConfig;
  referralSearchQuery: string;
  setReferralSearchQuery: (val: string) => void;
  referralFilter: "all" | "active" | "balance" | "withdrawn" | "flagged";
  setReferralFilter: (val: any) => void;
  referralSortBy: "earnings" | "members" | "balance";
  setReferralSortBy: (val: "earnings" | "members" | "balance") => void;
  onToggleReferralStatus: (studentId: string, status: "active" | "frozen") => void;
  onInspectStudent: (student: StudentReferralSummary) => void;
  onToast?: (message: string, type?: "success" | "error" | "info" | "warning") => void;
}

export interface AdminReferralPayoutsSubTabProps {
  withdrawals: WithdrawalRecord[];
  referralSummaries: StudentReferralSummary[];
  onApproveClick: (record: WithdrawalRecord) => void;
  onRejectClick: (record: WithdrawalRecord) => void;
  onInspectStudent: (student: StudentReferralSummary) => void;
  onToast?: (message: string, type?: "success" | "error" | "info" | "warning") => void;
}

export interface AdminReferralSettingsSubTabProps {
  activeCommissionConfig: ReferralCommissionConfig;
  activeCommissionPlanTiers: any[];
  onToast?: (message: string, type?: "success" | "error" | "info" | "warning") => void;
  onConfigSaved: () => void;
}

export interface AdminReferralStudentCardProps {
  summary: StudentReferralSummary;
  activeCommissionConfig: ReferralCommissionConfig;
  onToggleReferralStatus: (studentId: string, status: "active" | "frozen") => void;
  onInspectStudent: (student: StudentReferralSummary) => void;
  onToast?: (message: string, type?: "success" | "error" | "info" | "warning") => void;
}

export interface AdminReferralDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  summary: StudentReferralSummary | null;
  onStatusChange?: (studentId: string, newStatus: "active" | "paused" | "suspended" | "frozen" | string) => void;
  onApprovePayout?: (record: WithdrawalRecord) => void;
  onRejectPayout?: (record: WithdrawalRecord) => void;
  onToast?: (message: string, type?: "success" | "error" | "info" | "warning") => void;
  onSwitchToStudentView?: (preset?: any) => void;
}

export interface AdminTierLedgerModalProps {
  isOpen: boolean;
  onClose: () => void;
  students: StudentReferralSummary[];
  initialTierDuration?: number | "all";
  onInspectStudent?: (student: StudentReferralSummary) => void;
  onToast?: (message: string, type?: "success" | "error" | "info") => void;
}

export interface AdminPayoutApprovalModalProps {
  isOpen: boolean;
  onClose: () => void;
  record?: WithdrawalRecord | null;
  withdrawal?: WithdrawalRecord | null;
  mode: "approve" | "reject";
  onApprove: (arg1: string, arg2?: string) => void;
  onReject: (arg1: string, arg2?: string) => void;
  onToast?: (message: string, type?: "success" | "info" | "error" | "warning") => void;
}
