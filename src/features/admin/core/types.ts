/**
 * types.ts
 * Unified Type Definitions for Admin Core Domain
 */
import type { AdminTabType, StudentCRMRecord, ReferralSystemMetrics } from "../../../components/admin/types";
import type { AdminDashboardState } from "../../../components/admin/useAdminDashboardState";

export type { AdminTabType, StudentCRMRecord, ReferralSystemMetrics, AdminDashboardState };

export interface AdminDashboardProps {
  onBack: () => void;
  onSwitchToStudentView: (preset?: {
    grade?: string;
    subject?: string;
    board?: string;
    mediumOfLearning?: string;
    name?: string;
  }) => void;
  onToast?: (message: string, type?: "success" | "error" | "info" | "warning") => void;
  initialTab?: AdminTabType;
}

export interface AdminHeaderBarProps {
  currentUser: any;
  isSyncingCloud: boolean;
  onBack: () => void;
  onSwitchToStudentView: (preset?: any) => void;
  onSyncCloud: () => void;
  onLogout: () => void;
}

export interface AdminCalloutBannerProps {
  onSwitchToStudentView?: () => void;
  onToast?: (message: string, type?: "success" | "error" | "info" | "warning") => void;
}

export interface AdminTabsNavProps {
  activeTab: AdminTabType;
  setActiveTab: (tab: AdminTabType) => void;
  pendingUtrCount: number;
  pendingWithdrawalCount: number;
  activeProCount: number;
  studentsCount: number;
}

export interface AdminDashboardModalsProps {
  state: AdminDashboardState;
  onSwitchToStudentView: (preset?: {
    grade?: string;
    subject?: string;
    board?: string;
    mediumOfLearning?: string;
    name?: string;
  }) => void;
  onToast?: (message: string, type?: "success" | "error" | "info" | "warning") => void;
}
