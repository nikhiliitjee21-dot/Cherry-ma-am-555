/**
 * types.ts
 * Unified Type Definitions for Admin Students Domain
 */
import type React from "react";
import type { StudentCRMRecord } from "../core/types";
import type { SubscriptionPlan, StudentSubscriptionRecord } from "../../../utils/subscriptionStore";

export type { StudentCRMRecord, SubscriptionPlan, StudentSubscriptionRecord };

export interface CategoryDefinition {
  id: string;
  title: string;
  description: string;
  badgeClass: string;
  icon: React.ReactNode;
  students: StudentCRMRecord[];
}

export interface AdminStudentsFilterToolbarProps {
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  gradeFilter: string;
  setGradeFilter: (val: string) => void;
  boardFilter: string;
  setBoardFilter: (val: string) => void;
  statusFilter: "All" | "pending_verification" | "active" | "free" | "suspended";
  setStatusFilter: (val: "All" | "pending_verification" | "active" | "free" | "suspended") => void;
  mergedStudentsLength: number;
  pendingUtrCount: number;
  activeProCount: number;
  isLoadingStudents: boolean;
  onFetchStudents: (showNotification?: boolean) => void;
  onShowManualOnboardModal: () => void;
  onExportCSV?: () => void;
}


export interface AdminStudentPendingUtrBoxProps {
  student: StudentCRMRecord;
  plans: SubscriptionPlan[];
  isProcessingAction: boolean;
  copiedUtrId: string | null;
  onCopyUtr: (utr: string) => void;
  onOpenManageSub: (student: StudentCRMRecord) => void;
  onQuickApprove: (student: StudentCRMRecord, planId?: string) => void;
}

export interface AdminStudentProPlanStripProps {
  student: StudentCRMRecord;
  studentSubscriptions: StudentSubscriptionRecord[];
  isProcessingAction: boolean;
  onExtend: (student: StudentCRMRecord, months: number) => void;
  onOpenManageSub: (student: StudentCRMRecord) => void;
  onOpenReceipt: (sub: StudentSubscriptionRecord) => void;
}

export interface AdminStudentCardProps {
  student: StudentCRMRecord;
  plans: SubscriptionPlan[];
  studentSubscriptions: StudentSubscriptionRecord[];
  isProcessingAction: boolean;
  copiedUtrId: string | null;
  onCopyUtr: (utr: string) => void;
  onQuickApprove: (student: StudentCRMRecord, planId?: string) => void;
  onExtend: (student: StudentCRMRecord, months: number) => void;
  onOpenManageSub: (student: StudentCRMRecord) => void;
  onOpenReceipt: (sub: StudentSubscriptionRecord) => void;
  onSelectStudentForModal: (student: StudentCRMRecord) => void;
  onSwitchToStudentView: (preset?: {
    grade?: string;
    subject?: string;
    board?: string;
    mediumOfLearning?: string;
    name?: string;
  }) => void;
}

export interface AdminStudentsCategoryTrackProps {
  category: CategoryDefinition;
  plans: SubscriptionPlan[];
  studentSubscriptions: StudentSubscriptionRecord[];
  isProcessingAction: boolean;
  copiedUtrId: string | null;
  onCopyUtr: (utr: string) => void;
  onQuickApprove: (student: StudentCRMRecord, planId?: string) => void;
  onExtend: (student: StudentCRMRecord, months: number) => void;
  onOpenManageSub: (student: StudentCRMRecord) => void;
  onOpenReceipt: (sub: StudentSubscriptionRecord) => void;
  onSelectStudentForModal: (student: StudentCRMRecord) => void;
  onSwitchToStudentView: (preset?: {
    grade?: string;
    subject?: string;
    board?: string;
    mediumOfLearning?: string;
    name?: string;
  }) => void;
}

export interface AdminStudentsTabProps {
  mergedStudents: StudentCRMRecord[];
  pendingUtrCount: number;
  activeProCount: number;
  isLoadingStudents: boolean;
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  gradeFilter: string;
  setGradeFilter: (val: string) => void;
  boardFilter: string;
  setBoardFilter: (val: string) => void;
  statusFilter: "All" | "pending_verification" | "active" | "free" | "suspended";
  setStatusFilter: (val: "All" | "pending_verification" | "active" | "free" | "suspended") => void;
  plans: SubscriptionPlan[];
  studentSubscriptions: StudentSubscriptionRecord[];
  isProcessingAction: boolean;
  copiedUtrId: string | null;
  onCopyUtr: (utr: string) => void;
  onQuickApprove: (student: StudentCRMRecord, planId?: string) => void;
  onExtend: (student: StudentCRMRecord, months: number) => void;
  onOpenManageSub: (student: StudentCRMRecord) => void;
  onOpenReceipt: (sub: StudentSubscriptionRecord) => void;
  onSelectStudentForModal: (student: StudentCRMRecord) => void;
  onSwitchToStudentView: (preset?: {
    grade?: string;
    subject?: string;
    board?: string;
    mediumOfLearning?: string;
    name?: string;
  }) => void;
  onFetchStudents: (showNotification?: boolean) => void;
  onShowManualOnboardModal: () => void;
}

export interface AdminManualOnboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (studentName: string, planName: string) => void;
  adminEmail?: string;
  onToast?: (message: string, type?: "success" | "error" | "info" | "warning") => void;
}
