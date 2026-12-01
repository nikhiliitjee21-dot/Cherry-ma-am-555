/**
 * PYQWeightageHeatmapModal.tsx
 * Student Practice & Exam Arena Feature Domain
 */
import React from "react";
import { createPortal } from "react-dom";
import { BarChart3 } from "lucide-react";
import { PYQWeightageHeatmapModalProps } from "../../../components/pyqHeatmap/types";
import { usePYQWeightageHeatmap } from "../../../components/pyqHeatmap/usePYQWeightageHeatmap";
import { PYQHeatmapHeader } from "../../../components/pyqHeatmap/PYQHeatmapHeader";
import { PYQHeatmapExecutiveSummary } from "../../../components/pyqHeatmap/PYQHeatmapExecutiveSummary";
import { PYQSectionWiseBlueprint } from "../../../components/pyqHeatmap/PYQSectionWiseBlueprint";
import { PYQChapterHeatmapList } from "../../../components/pyqHeatmap/PYQChapterHeatmapList";
import { PYQExamDayTimeStrategy } from "../../../components/pyqHeatmap/PYQExamDayTimeStrategy";

export type { PYQWeightageHeatmapModalProps };

export const PYQWeightageHeatmapModal: React.FC<PYQWeightageHeatmapModalProps> = ({
  isOpen,
  onClose,
  report,
  isLoading,
  onRefreshOrReanalyze,
  studentName = "Student",
  addToast,
}) => {
  const {
    selectedTierFilter,
    setSelectedTierFilter,
    expandedChapterId,
    toggleExpandChapter,
    copied,
    selectedUnitFilter,
    setSelectedUnitFilter,
    handlePrint,
    handleCopySummary,
    filteredChapters,
  } = usePYQWeightageHeatmap(report, studentName, addToast);

  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-2 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn overflow-y-auto">
      <div 
        className="relative w-full max-w-5xl bg-white rounded-[32px] shadow-2xl border border-slate-200/80 flex flex-col max-h-[92vh] overflow-hidden my-auto text-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <PYQHeatmapHeader
          report={report}
          isLoading={isLoading}
          onRefreshOrReanalyze={onRefreshOrReanalyze}
          copied={copied}
          onCopySummary={handleCopySummary}
          onPrint={handlePrint}
          onClose={onClose}
        />

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-6 bg-slate-50/50">
          {isLoading ? (
            <div className="py-20 flex flex-col items-center justify-center gap-4 text-center">
              <div className="w-16 h-16 rounded-3xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center animate-pulse">
                <BarChart3 className="w-8 h-8 text-cyan-600 animate-spin" />
              </div>
              <div className="space-y-1">
                <h4 className="text-base font-black text-slate-800 tracking-tight">
                  Aggregating 10-Year Marks Weightage Heatmap...
                </h4>
                <p className="text-xs text-slate-500 max-w-sm">
                  Calculating marks per chapter, high-scoring units & exam day pacing strategy.
                </p>
              </div>
            </div>
          ) : !report ? (
            <div className="py-20 text-center space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
                <BarChart3 className="w-7 h-7" />
              </div>
              <h4 className="text-sm font-bold text-slate-700">No Weightage Heatmap Ready</h4>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Analyze a chapter or question paper in PYQ Reports Hub to visualize official weightage distribution.
              </p>
            </div>
          ) : (
            <>
              {/* Executive Summary Card */}
              <PYQHeatmapExecutiveSummary report={report} />

              {/* Official Section Blueprint */}
              {report.officialBlueprint && (
                <PYQSectionWiseBlueprint blueprint={report.officialBlueprint} />
              )}

              {/* Chapter Heatmap List */}
              <PYQChapterHeatmapList
                filteredChapters={filteredChapters}
                selectedTierFilter={selectedTierFilter}
                setSelectedTierFilter={setSelectedTierFilter}
                selectedUnitFilter={selectedUnitFilter}
                setSelectedUnitFilter={setSelectedUnitFilter}
                expandedChapterId={expandedChapterId}
                onToggleExpandChapter={toggleExpandChapter}
                allChapters={report.chapters || []}
              />

              {/* Time Management Strategy */}
              {report.timeManagementStrategy && (
                <PYQExamDayTimeStrategy strategy={report.timeManagementStrategy} />
              )}
            </>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};

export default PYQWeightageHeatmapModal;
