/**
 * types.ts
 * Types for Trigger-to-Action Cheat Code Studio
 */
import { TriggerToActionReport, TriggerToActionItem } from "../../types/triggerToActionTypes";

export interface TriggerToActionModalProps {
  isOpen: boolean;
  onClose: () => void;
  report: TriggerToActionReport | null;
  isLoading?: boolean;
  onRefreshOrReanalyze?: () => void;
  studentName?: string;
  addToast?: (msg: string, type?: "success" | "error" | "info") => void;
}

export type TriggerCategoryFilter = "all" | string;
export type TriggerViewMode = "table" | "drill";
