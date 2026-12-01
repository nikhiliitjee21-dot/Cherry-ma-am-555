/**
 * PYQ8020ReportModal.tsx
 * Student Practice & Exam Arena Feature Domain
 */
import React from "react";
import { createPortal } from "react-dom";
import { Target, Award, FileText } from "lucide-react";
import { PYQ8020ReportModalProps } from "../../../components/pyq8020/types";
import { usePYQ8020Report } from "../../../components/pyq8020/usePYQ8020Report";
import { PYQ8020Header } from "../../../components/pyq8020/PYQ8020Header";
import { PYQ8020ExecutiveBanner } from "../../../components/pyq8020/PYQ8020ExecutiveBanner";
import { PYQ8020FilterBar } from "../../../components/pyq8020/PYQ8020FilterBar";
import { PYQ8020TopicCard } from "../../../components/pyq8020/PYQ8020TopicCard";
import { PYQ8020ExaminerTrapsCard } from "../../../components/pyq8020/PYQ8020ExaminerTrapsCard";
import { PYQ8020ChapterRoiCard } from "../../../components/pyq8020/PYQ8020ChapterRoiCard";
import { PYQ8020SkipListCard } from "../../../components/pyq8020/PYQ8020SkipListCard";
import { PYQ8020ActionableChecklist } from "../../../components/pyq8020/PYQ8020ActionableChecklist";

export type { PYQ8020ReportModalProps };

export const PYQ8020ReportModal: React.FC<PYQ8020ReportModalProps> = ({
  isOpen,
  onClose,
  report,
  isLoading,
  onRefreshOrReanalyze,
  studentName = "Student",
  addToast,
}) => {
  const {
    mainTab,
    setMainTab,
    activeFilter,
    setActiveFilter,
    expandedTopicId,
    toggleExpand,
    masteredTopicIds,
    toggleMastered,
    actionableMasteredIds,
    toggleActionableMastered,
    copied,
    handlePrint,
    handleCopySummary,
    allTopics,
    filteredTopics,
    guaranteedCount,
    highCount,
    moderateCount,
    masteredCount,
    progressPercent,
  } = usePYQ8020Report(report, addToast);

  if (!isOpen) return null;

  const modalContent = (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/75 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-5xl bg-[#0f172a] text-slate-100 rounded-2xl md:rounded-3xl border border-slate-700/80 shadow-2xl overflow-hidden flex flex-col max-h-[92vh] my-auto">
        {/* Top Header Bar */}
        <PYQ8020Header
          report={report}
          copied={copied}
          onCopySummary={handleCopySummary}
          onPrint={handlePrint}
          onClose={onClose}
        />

        {/* Modal Scrollable Body */}
        <div className="p-4 sm:p-6 md:p-8 overflow-y-auto space-y-6 print:p-0 print:bg-white print:text-black">
          {isLoading ? (
            <div className="py-20 flex flex-col items-center justify-center text-center space-y-4">
              <div className="relative w-16 h-16">
                <div className="absolute inset-0 rounded-full border-4 border-amber-400/20 border-t-amber-400 animate-spin" />
                <Target className="w-8 h-8 text-amber-400 absolute inset-0 m-auto animate-pulse" />
              </div>
              <div className="space-y-1">
                <h4 className="text-base font-bold text-slate-200">Analyzing Past 10-Year Question Frequency...</h4>
                <p className="text-xs text-slate-400 max-w-md">
                  Filtering repeating concepts, weightage blueprints & marks return on investment.
                </p>
              </div>
            </div>
          ) : !report ? (
            <div className="py-16 text-center space-y-3">
              <FileText className="w-12 h-12 text-slate-500 mx-auto" />
              <h4 className="text-sm font-bold text-slate-300">No 80/20 Report Generated Yet</h4>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Upload or analyze a 10-Year PYQ paper in the PYQ Reports Hub to discover the high-yield 20% syllabus that drives 80% of board marks.
              </p>
            </div>
          ) : (
            <>
              {/* 1. Executive Summary & Pareto Banner */}
              <PYQ8020ExecutiveBanner
                report={report}
                guaranteedCount={guaranteedCount}
                highCount={highCount}
                masteredCount={masteredCount}
                progressPercent={progressPercent}
              />

              {/* 2. Interactive Navigation Bar with 4 Core Views */}
              <PYQ8020FilterBar
                mainTab={mainTab}
                setMainTab={setMainTab}
                activeFilter={activeFilter}
                setActiveFilter={setActiveFilter}
                allTopicsCount={allTopics.length}
                guaranteedCount={guaranteedCount}
                highCount={highCount}
                moderateCount={moderateCount}
                roiCount={report.chapterRoiRanking?.length || 0}
                skipCount={report.skipOrDoLaterList?.length || 0}
                checklistCount={report.actionableQuestionChecklist?.length || 0}
                onRefreshOrReanalyze={onRefreshOrReanalyze}
              />

              {/* 3. Conditional Content Based on Selected Tab */}
              {mainTab === "topics" && (
                <>
                  <div className="space-y-3.5">
                    {filteredTopics.map((topic, index) => (
                      <PYQ8020TopicCard
                        key={topic.id || `topic-${index}`}
                        topic={topic}
                        isExpanded={expandedTopicId === topic.id}
                        isMastered={masteredTopicIds.has(topic.id)}
                        onToggleExpand={() => toggleExpand(topic.id)}
                        onToggleMastered={(e) => toggleMastered(topic.id, e)}
                      />
                    ))}
                  </div>

                  {/* Common Examiner Traps Section */}
                  <PYQ8020ExaminerTrapsCard traps={report.examinerTraps} />
                </>
              )}

              {mainTab === "roi_ranking" && (
                <PYQ8020ChapterRoiCard ranking={report.chapterRoiRanking} />
              )}

              {mainTab === "skip_list" && (
                <PYQ8020SkipListCard skipList={report.skipOrDoLaterList} />
              )}

              {mainTab === "checklist" && (
                <PYQ8020ActionableChecklist
                  checklist={report.actionableQuestionChecklist}
                  masteredIds={actionableMasteredIds}
                  onToggleMastered={toggleActionableMastered}
                />
              )}

              {/* 5. Bottom Action Note */}
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-between text-xs text-amber-200">
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>
                    Master all <strong>{allTopics.length}</strong> high-yield topics to lock in up to <strong>{report.predictedScorePotential || "80-90%"}</strong> marks in the final exam!
                  </span>
                </div>
                {onRefreshOrReanalyze && (
                  <button
                    onClick={onRefreshOrReanalyze}
                    className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold transition-colors cursor-pointer text-[11px] shrink-0"
                  >
                    Re-Analyze PYQs
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );

  return typeof document !== "undefined"
    ? createPortal(modalContent, document.body)
    : modalContent;
};

export default PYQ8020ReportModal;
