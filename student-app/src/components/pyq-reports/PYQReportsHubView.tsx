import React from "react";
import { createPortal } from "react-dom";
import { PYQReportsHubProps } from "./pyqReportTypes";
import { PYQReportsHubHeader } from "./PYQReportsHubHeader";
import { PYQReportsOverviewBanner } from "./PYQReportsOverviewBanner";
import { PYQReportCard8020 } from "./PYQReportCard8020";
import { PYQReportCardTriggerMap } from "./PYQReportCardTriggerMap";
import { PYQReportCardMotherQuestions } from "./PYQReportCardMotherQuestions";
import { PYQReportCardMutationRadar } from "./PYQReportCardMutationRadar";
import { PYQReportCardHeatmap } from "./PYQReportCardHeatmap";
import { PYQReportCardPredictedPaper } from "./PYQReportCardPredictedPaper";
import { PYQReportsBottomBar } from "./PYQReportsBottomBar";

export const PYQReportsHubView: React.FC<PYQReportsHubProps> = ({
  studentDetails,
  uploadedPYQName,
  onBackToDesk,
  onOpenReport1_8020,
  onOpenReport2_Heatmap,
  onOpenReport3_PredictedPaper,
  onOpenReport4_TriggerMap,
  onOpenReport5_MotherQuestions,
  onOpenReport6_MutationRadar,
  onUploadNewPaper,
  loading8020,
  loadingHeatmap,
  loadingPredictedPaper,
  loadingTriggerMap = false,
  loadingMotherQuestions = false,
  loadingMutationRadar = false,
  pyq8020Report,
  heatmapReport,
  predictedPaperReport,
  triggerReport,
  motherQuestionsReport,
  mutationReport,
}) => {
  const content = (
    <div className="fixed inset-0 z-[99999] w-screen w-full h-[100dvh] h-screen max-w-none max-h-none rounded-none shadow-none border-0 overflow-hidden flex flex-col bg-[#f8fafc] text-slate-800 font-sans animate-fadeIn select-none">
      {/* FULL SCREEN TOP HEADER BAR */}
      <PYQReportsHubHeader
        studentDetails={studentDetails}
        uploadedPYQName={uploadedPYQName}
        onBackToDesk={onBackToDesk}
        onUploadNewPaper={onUploadNewPaper}
      />

      {/* SCROLLABLE FULL SCREEN BODY */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 bg-slate-100/60">
        <div className="max-w-6xl mx-auto space-y-6 pb-12 select-text">
          {/* Overview Intelligence Banner */}
          <PYQReportsOverviewBanner
            studentDetails={studentDetails}
            uploadedPYQName={uploadedPYQName}
            onUploadNewPaper={onUploadNewPaper}
          />

          {/* 5 Main Action Report Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* REPORT 1: 80/20 REPEAT TOPICS */}
            <PYQReportCard8020
              pyq8020Report={pyq8020Report}
              loading8020={loading8020}
              onOpenReport1_8020={onOpenReport1_8020}
            />

            {/* REPORT 2: TRIGGER-TO-ACTION MAP (TOOL 2) */}
            <PYQReportCardTriggerMap
              triggerReport={triggerReport || null}
              loadingTriggerMap={loadingTriggerMap}
              onOpenReport4_TriggerMap={onOpenReport4_TriggerMap || (() => {})}
            />

            {/* REPORT 3: MOTHER QUESTIONS SYNTHESIZER (TOOL 3) */}
            <PYQReportCardMotherQuestions
              motherQuestionsReport={motherQuestionsReport || null}
              loadingMotherQuestions={loadingMotherQuestions}
              onOpenReport5_MotherQuestions={onOpenReport5_MotherQuestions || (() => {})}
            />

            {/* REPORT 4: EXAMINER'S EVOLUTION & MUTATION RADAR (TOOL 4) */}
            <PYQReportCardMutationRadar
              mutationReport={mutationReport || null}
              loadingMutationRadar={loadingMutationRadar}
              onOpenReport6_MutationRadar={onOpenReport6_MutationRadar || (() => {})}
            />

            {/* REPORT 5: MARKING HEATMAP & BLUEPRINT */}
            <PYQReportCardHeatmap
              heatmapReport={heatmapReport}
              loadingHeatmap={loadingHeatmap}
              onOpenReport2_Heatmap={onOpenReport2_Heatmap}
            />

            {/* REPORT 6: 2026 AI PREDICTED PAPER */}
            <PYQReportCardPredictedPaper
              predictedPaperReport={predictedPaperReport}
              loadingPredictedPaper={loadingPredictedPaper}
              onOpenReport3_PredictedPaper={onOpenReport3_PredictedPaper}
            />
          </div>

          {/* Bottom Bar Options */}
          <PYQReportsBottomBar
            onUploadNewPaper={onUploadNewPaper}
            onBackToDesk={onBackToDesk}
          />
        </div>
      </div>
    </div>
  );

  if (typeof document !== "undefined") {
    return createPortal(content, document.body);
  }
  return content;
};
