import { 
  PYQ8020AnalysisReport, 
  PYQWeightageHeatmapReport, 
  AIPredictedPaperReport,
  TriggerToActionReport,
  MotherQuestionsReport,
  ExaminerMutationReport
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
  onOpenReport4_TriggerMap?: () => void;
  onOpenReport5_MotherQuestions?: () => void;
  onOpenReport6_MutationRadar?: () => void;
  onUploadNewPaper: () => void;
  onResetToNationalDB: () => void;
  loading8020: boolean;
  loadingHeatmap: boolean;
  loadingPredictedPaper: boolean;
  loadingTriggerMap?: boolean;
  loadingMotherQuestions?: boolean;
  loadingMutationRadar?: boolean;
  pyq8020Report: PYQ8020AnalysisReport | null;
  heatmapReport: PYQWeightageHeatmapReport | null;
  predictedPaperReport: AIPredictedPaperReport | null;
  triggerReport?: TriggerToActionReport | null;
  motherQuestionsReport?: MotherQuestionsReport | null;
  mutationReport?: ExaminerMutationReport | null;
}

export type { 
  PYQ8020AnalysisReport, 
  PYQWeightageHeatmapReport, 
  AIPredictedPaperReport,
  TriggerToActionReport,
  MotherQuestionsReport,
  ExaminerMutationReport
};
