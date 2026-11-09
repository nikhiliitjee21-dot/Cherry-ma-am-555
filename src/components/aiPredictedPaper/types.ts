import { AIPredictedPaperReport } from "../../types";

export type SectionFilter = "all" | "A" | "B" | "C" | "D" | "E";

export type PredictedPaperTab = "questions" | "instructions" | "tips";

export interface AIPredictedPaperModalProps {
  isOpen: boolean;
  onClose: () => void;
  report: AIPredictedPaperReport | null;
  isLoading: boolean;
  onRefreshOrReanalyze?: () => void;
  studentName?: string;
  addToast?: (msg: string, type: "success" | "error" | "info") => void;
}
