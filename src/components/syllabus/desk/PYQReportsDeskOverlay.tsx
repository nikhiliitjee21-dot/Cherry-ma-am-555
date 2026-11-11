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
import { TriggerToActionModal } from "../../trigger-map/TriggerToActionModal";
import { MotherQuestionsModal } from "../../mother-questions/MotherQuestionsModal";
import { ExaminerMutationModal } from "../../examiner-radar/ExaminerMutationModal";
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
          onOpenReport4_TriggerMap={pyq.openReport4_TriggerMap}
          onOpenReport5_MotherQuestions={pyq.openReport5_MotherQuestions}
          onOpenReport6_MutationRadar={pyq.openReport6_MutationRadar}
          onUploadNewPaper={onUploadNewPaper}
          onResetToNationalDB={() => {
            pyq.loadReport1_8020();
            pyq.loadReport2_Heatmap();
            pyq.loadReport3_PredictedPaper();
            pyq.loadReport4_TriggerMap();
            pyq.loadReport5_MotherQuestions();
            pyq.loadReport6_MutationRadar();
          }}
          loading8020={pyq.loading8020}
          loadingHeatmap={pyq.loadingHeatmap}
          loadingPredictedPaper={pyq.loadingPredictedPaper}
          loadingTriggerMap={pyq.loadingTriggerMap}
          loadingMotherQuestions={pyq.loadingMotherQuestions}
          loadingMutationRadar={pyq.loadingMutationRadar}
          pyq8020Report={pyq.pyq8020Report}
          heatmapReport={pyq.heatmapReport}
          predictedPaperReport={pyq.predictedPaperReport}
          triggerReport={pyq.triggerReport}
          motherQuestionsReport={pyq.motherQuestionsReport}
          mutationReport={pyq.mutationReport}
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

      {/* 3. Report 2: Trigger-to-Action Cheat Code Modal (Tool 2) */}
      <TriggerToActionModal
        isOpen={pyq.activeModal === "triggerMap"}
        onClose={pyq.closeActiveModal}
        report={pyq.triggerReport}
        isLoading={pyq.loadingTriggerMap}
        onRefreshOrReanalyze={pyq.loadReport4_TriggerMap}
        studentName={studentDetails.name}
        addToast={addToast}
      />

      {/* 4. Report 3: Mother Questions Synthesizer Modal (Tool 3) */}
      <MotherQuestionsModal
        isOpen={pyq.activeModal === "motherQuestions"}
        onClose={pyq.closeActiveModal}
        report={pyq.motherQuestionsReport}
        isLoading={pyq.loadingMotherQuestions}
        onRefreshOrReanalyze={pyq.loadReport5_MotherQuestions}
        studentName={studentDetails.name}
        addToast={addToast}
      />

      {/* 5. Report 4: Examiner Evolution & Mutation Radar Modal (Tool 4) */}
      <ExaminerMutationModal
        isOpen={pyq.activeModal === "examinerRadar"}
        onClose={pyq.closeActiveModal}
        report={pyq.mutationReport}
        isLoading={pyq.loadingMutationRadar}
        onRefreshOrReanalyze={pyq.loadReport6_MutationRadar}
        studentName={studentDetails.name}
        addToast={addToast}
      />

      {/* 6. Report 5: Weightage Heatmap & Blueprint Modal */}
      <PYQWeightageHeatmapModal
        isOpen={pyq.activeModal === "heatmap"}
        onClose={pyq.closeActiveModal}
        report={pyq.heatmapReport}
        isLoading={pyq.loadingHeatmap}
        onRefreshOrReanalyze={pyq.loadReport2_Heatmap}
        studentName={studentDetails.name}
        addToast={addToast}
      />

      {/* 6. Report 5: 2026 AI Predicted Paper Modal */}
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
