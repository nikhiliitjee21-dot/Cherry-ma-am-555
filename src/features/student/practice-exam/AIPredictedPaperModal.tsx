/**
 * AIPredictedPaperModal.tsx
 * Student Practice & Exam Arena Feature Domain
 */
import React from "react";
import { createPortal } from "react-dom";
import { Flame } from "lucide-react";
import { AIPredictedPaperModalProps } from "../../../components/aiPredictedPaper/types";
import { useAIPredictedPaper } from "../../../components/aiPredictedPaper/useAIPredictedPaper";
import { PredictedPaperHeader } from "../../../components/aiPredictedPaper/PredictedPaperHeader";
import { PredictedPaperSubNav } from "../../../components/aiPredictedPaper/PredictedPaperSubNav";
import { PredictedPaperMetaCard } from "../../../components/aiPredictedPaper/PredictedPaperMetaCard";
import { PredictedPaperQuestionsTab } from "../../../components/aiPredictedPaper/PredictedPaperQuestionsTab";
import { PredictedPaperInstructionsTab } from "../../../components/aiPredictedPaper/PredictedPaperInstructionsTab";
import { PredictedPaperTipsTab } from "../../../components/aiPredictedPaper/PredictedPaperTipsTab";
import { PredictedPaperFooter } from "../../../components/aiPredictedPaper/PredictedPaperFooter";

export type { AIPredictedPaperModalProps };

export const AIPredictedPaperModal: React.FC<AIPredictedPaperModalProps> = ({
  isOpen,
  onClose,
  report,
  isLoading,
  onRefreshOrReanalyze,
  studentName = "Student",
  addToast,
}) => {
  const {
    selectedSectionFilter,
    setSelectedSectionFilter,
    expandedQuestionIds,
    showAllSolutions,
    copied,
    activeTab,
    setActiveTab,
    handlePrint,
    toggleQuestionExpand,
    handleToggleAllSolutions,
    handleCopyPaper,
    filteredQuestions,
  } = useAIPredictedPaper(report, addToast);

  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-2 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn overflow-y-auto">
      <div
        className="relative w-full max-w-5xl bg-white rounded-[32px] shadow-2xl border border-slate-200/80 flex flex-col max-h-[92vh] overflow-hidden my-auto text-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <PredictedPaperHeader
          report={report}
          isLoading={isLoading}
          onRefreshOrReanalyze={onRefreshOrReanalyze}
          handleCopyPaper={handleCopyPaper}
          copied={copied}
          handlePrint={handlePrint}
          onClose={onClose}
        />

        {/* Sub-Navigation Bar */}
        <PredictedPaperSubNav
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          totalQuestions={report?.questions?.length || 0}
        />

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-6 bg-slate-50/50 print:p-0 print:bg-white">
          {isLoading ? (
            <div className="py-24 flex flex-col items-center justify-center gap-4 text-center">
              <div className="w-16 h-16 rounded-3xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center animate-pulse">
                <Flame className="w-8 h-8 text-rose-600 animate-spin" />
              </div>
              <div className="space-y-1">
                <h4 className="text-base font-black text-slate-800 tracking-tight">
                  Synthesizing 2026 AI Predicted Paper...
                </h4>
                <p className="text-xs text-slate-500 max-w-sm">
                  Correlating 10-year recurring topic blueprints, marks distribution & official CBSE sample papers.
                </p>
              </div>
            </div>
          ) : !report ? (
            <div className="py-20 text-center space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
                <Flame className="w-7 h-7" />
              </div>
              <h4 className="text-sm font-bold text-slate-700">No Predicted Paper Ready</h4>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Generate a predicted paper in the PYQ Reports Hub to practice high-probability questions.
              </p>
            </div>
          ) : (
            <>
              {/* Paper Meta Card */}
              <PredictedPaperMetaCard report={report} />

              {/* Questions Tab */}
              {activeTab === "questions" && (
                <PredictedPaperQuestionsTab
                  report={report}
                  filteredQuestions={filteredQuestions}
                  selectedSectionFilter={selectedSectionFilter}
                  setSelectedSectionFilter={setSelectedSectionFilter}
                  showAllSolutions={showAllSolutions}
                  onToggleAllSolutions={handleToggleAllSolutions}
                  expandedQuestionIds={expandedQuestionIds}
                  onToggleQuestionExpand={toggleQuestionExpand}
                />
              )}

              {/* Instructions Tab */}
              {activeTab === "instructions" && (
                <PredictedPaperInstructionsTab
                  instructions={report.generalInstructions || []}
                  sectionWiseMarks={report.sectionWiseMarks}
                />
              )}

              {/* Tips & Strategy Tab */}
              {activeTab === "tips" && (
                <PredictedPaperTipsTab
                  highProbabilityChapters={report.highProbabilityChapters || []}
                  examinerTips={report.examinerTips || []}
                />
              )}

              {/* Footer Note */}
              <PredictedPaperFooter
                predictedDifficulty={report.predictedDifficulty}
                onRefreshOrReanalyze={onRefreshOrReanalyze}
              />
            </>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};

export default AIPredictedPaperModal;
