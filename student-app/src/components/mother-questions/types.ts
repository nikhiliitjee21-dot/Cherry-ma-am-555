/**
 * types.ts
 * Types for Mother Questions Synthesizer (Tool 3)
 */
import { MotherQuestionsReport, MotherQuestionItem } from "../../types/motherQuestionTypes";

export interface MotherQuestionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  report: MotherQuestionsReport | null;
  isLoading?: boolean;
  onRefreshOrReanalyze?: () => void;
  studentName?: string;
  addToast?: (msg: string, type?: "success" | "error" | "info") => void;
}
