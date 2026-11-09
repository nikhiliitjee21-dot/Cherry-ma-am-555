import { 
  PYQ8020AnalysisReport, 
  PYQWeightageHeatmapReport, 
  AIPredictedPaperReport 
} from "../../types";

export interface StudentDetailsSummary {
  name: string;
  grade: string;
  subject: string;
  board: string;
}

export interface PYQReportsHubProps {
  studentDetails: StudentDetailsSummary;
  uploadedPYQName: string;
  onBackToDesk: () => void;
  onOpenReport1_8020: () => void;
  onOpenReport2_Heatmap: () => void;
  onOpenReport3_PredictedPaper: () => void;
  onUploadNewPaper: () => void;
  onResetToNationalDB: () => void;
  loading8020: boolean;
  loadingHeatmap: boolean;
  loadingPredictedPaper: boolean;
  pyq8020Report: PYQ8020AnalysisReport | null;
  heatmapReport: PYQWeightageHeatmapReport | null;
  predictedPaperReport: AIPredictedPaperReport | null;
}

export type { 
  PYQ8020AnalysisReport, 
  PYQWeightageHeatmapReport, 
  AIPredictedPaperReport 
};
