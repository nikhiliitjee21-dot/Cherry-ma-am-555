/**
 * PYQReportsDeskOverlay.tsx
 * Modular overlay component rendering PYQReportsHub and its 3 dedicated detail modals:
 * 1. 80/20 Pareto Repeat Topics
 * 2. Chapter Weightage Heatmap & Blueprint
 * 3. 2026 AI Predicted Board Paper
 * Strict < 150 LOC, 100% modular.
 */

import React from "react";
import { PYQReportsHubView } from "../../pyq-reports/PYQReportsHubView";
import { PYQ8020ReportModal } from "../../../features/student/practice-exam/PYQ8020ReportModal";
import { PYQWeightageHeatmapModal } from "../../../features/student/practice-exam/PYQWeightageHeatmapModal";
import { AIPredictedPaperModal } from "../../../features/student/practice-exam/AIPredictedPaperModal";
import { usePYQReports } from "../../../hooks/usePYQReports";

export interface PYQReportsDeskOverlayProps {
  pyq: ReturnType<typeof usePYQReports>;
  studentDetails: {
    name: string;
    grade: string;
    subject: string;
    board: string;
  };
  uploadedPYQName: string;
  onUploadNewPaper: () => void;
  addToast?: (msg: string, type?: "success" | "error" | "info") => void;
}

export const PYQReportsDeskOverlay: React.FC<PYQReportsDeskOverlayProps> = ({
  pyq,
  studentDetails,
  uploadedPYQName,
  onUploadNewPaper,
  addToast,
}) => {
  return (
    <>
      {/* 1. Main Fullscreen Reports Hub */}
      {pyq.isHubOpen && (
        <PYQReportsHubView
          studentDetails={studentDetails}
          uploadedPYQName={uploadedPYQName}
          onBackToDesk={pyq.closeHub}
          onOpenReport1_8020={pyq.openReport1_8020}
          onOpenReport2_Heatmap={pyq.openReport2_Heatmap}
          onOpenReport3_PredictedPaper={pyq.openReport3_PredictedPaper}
          onUploadNewPaper={onUploadNewPaper}
          onResetToNationalDB={() => {
            pyq.loadReport1_8020();
            pyq.loadReport2_Heatmap();
            pyq.loadReport3_PredictedPaper();
          }}
          loading8020={pyq.loading8020}
          loadingHeatmap={pyq.loadingHeatmap}
          loadingPredictedPaper={pyq.loadingPredictedPaper}
          pyq8020Report={pyq.pyq8020Report}
          heatmapReport={pyq.heatmapReport}
          predictedPaperReport={pyq.predictedPaperReport}
        />
      )}

      {/* 2. Report 1: 80/20 Pareto Modal */}
      <PYQ8020ReportModal
        isOpen={pyq.activeModal === "8020"}
        onClose={pyq.closeActiveModal}
        report={pyq.pyq8020Report}
        isLoading={pyq.loading8020}
        onRefreshOrReanalyze={pyq.loadReport1_8020}
        studentName={studentDetails.name}
        addToast={addToast}
      />

      {/* 3. Report 2: Weightage Heatmap & Blueprint Modal */}
      <PYQWeightageHeatmapModal
        isOpen={pyq.activeModal === "heatmap"}
        onClose={pyq.closeActiveModal}
        report={pyq.heatmapReport}
        isLoading={pyq.loadingHeatmap}
        onRefreshOrReanalyze={pyq.loadReport2_Heatmap}
        studentName={studentDetails.name}
        addToast={addToast}
      />

      {/* 4. Report 3: 2026 AI Predicted Paper Modal */}
      <AIPredictedPaperModal
        isOpen={pyq.activeModal === "predictedPaper"}
        onClose={pyq.closeActiveModal}
        report={pyq.predictedPaperReport}
        isLoading={pyq.loadingPredictedPaper}
        onRefreshOrReanalyze={pyq.loadReport3_PredictedPaper}
        studentName={studentDetails.name}
        addToast={addToast}
      />
    </>
  );
};
