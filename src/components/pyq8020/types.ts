import { PYQ8020AnalysisReport } from "../../types";

export type PYQ8020FilterType = "all" | "guaranteed" | "high" | "moderate";
export type PYQ8020MainTab = "topics" | "roi_ranking" | "skip_list" | "checklist";

export interface PYQ8020ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  report: PYQ8020AnalysisReport | null;
  isLoading: boolean;
  onRefreshOrReanalyze?: () => void;
  studentName?: string;
  addToast?: (msg: string, type: "success" | "error" | "info") => void;
}
