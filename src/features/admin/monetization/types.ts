/**
 * types.ts
 * Unified Type Definitions for Admin Monetization, Pricing & Commission Domain
 */
import type { SubscriptionPlan, UpiConfig } from "../../../utils/subscriptionStore";
import type { PlanFormData } from "../../../components/admin/planManager/types";

export type { SubscriptionPlan, UpiConfig, PlanFormData };

export interface AdminPricingTabProps {
  plans: SubscriptionPlan[];
  setPlans: (plans: SubscriptionPlan[]) => void;
  hasPlanChanges: boolean;
  setHasPlanChanges: (val: boolean) => void;
  isSavingPlans: boolean;
  upiReceiverInput: string;
  setUpiReceiverInput: (val: string) => void;
  merchantNameInput: string;
  setMerchantNameInput: (val: string) => void;
  hasUpiChanges: boolean;
  setHasUpiChanges: (val: boolean) => void;
  isSavingUpi: boolean;
  testQrDataUrl: string;
  testPlanId: string;
  setTestPlanId: (val: string) => void;
  copiedUpi: boolean;
  onCopyUpi: () => void;
  onSaveAllPlans: (newPlans?: SubscriptionPlan[]) => void;
  onResetPlans: () => void;
  onSaveUpiConfig: () => void;
  onResetUpiConfig: () => void;
  onToast?: (message: string, type?: "success" | "error" | "info" | "warning") => void;
}

export interface AdminUpiSettingsCardProps {
  upiReceiverInput: string;
  setUpiReceiverInput: (val: string) => void;
  merchantNameInput: string;
  setMerchantNameInput: (val: string) => void;
  hasUpiChanges: boolean;
  setHasUpiChanges: (val: boolean) => void;
  isSavingUpi: boolean;
  testQrDataUrl: string;
  testPlanId: string;
  setTestPlanId: (val: string) => void;
  plans: SubscriptionPlan[];
  copiedUpi: boolean;
  onCopyUpi: () => void;
  onSaveUpiConfig: () => void;
  onResetUpiConfig: () => void;
}

export interface AdminUnifiedPlanManagerProps {
  plans: SubscriptionPlan[];
  onPlansChange: (newPlans: SubscriptionPlan[]) => void;
  onSaveAllPlans: (newPlans?: SubscriptionPlan[]) => Promise<void>;
  onResetPlans: () => void;
  isSaving: boolean;
  hasChanges: boolean;
  onToast?: (msg: string, type?: "success" | "error" | "info") => void;
}

export interface AdminNoticeManagerProps {
  adminEmail?: string;
}
