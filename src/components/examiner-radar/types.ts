/**
 * types.ts
 * Types for Examiner Evolution & Mutation Radar (Tool 4)
 */
import { ExaminerMutationReport } from "../../types/examinerMutationTypes";

export type ExaminerRadarTab = "mutations" | "twists" | "next_gen";
export type ExaminerMasteryFilter = "all" | "pending" | "mastered";

export interface ExaminerMutationModalProps {
  isOpen: boolean;
  onClose: () => void;
  report: ExaminerMutationReport | null;
  isLoading?: boolean;
  onRefreshOrReanalyze?: () => void;
  studentName?: string;
  addToast?: (msg: string, type?: "success" | "error" | "info") => void;
}
