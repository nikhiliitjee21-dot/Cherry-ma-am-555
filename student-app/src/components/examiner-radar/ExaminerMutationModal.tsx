import React, { useEffect } from "react";
import { Sparkles, Info, RefreshCw, Award, CheckCircle2, CircleDashed, RotateCcw } from "lucide-react";
import { ExaminerMutationModalProps } from "./types";
import { ExaminerRadarHeader } from "./ExaminerRadarHeader";
import { ExaminerRadarNavBar } from "./ExaminerRadarNavBar";
import { MutationEvolutionCard } from "./MutationEvolutionCard";
import { TwistPatternCard } from "./TwistPatternCard";
import { NextGenQuestionCard } from "./NextGenQuestionCard";
import { useExaminerRadar } from "./useExaminerRadar";

export const ExaminerMutationModal: React.FC<ExaminerMutationModalProps> = ({
  isOpen,
  onClose,
  report,
  isLoading = false,
  onRefreshOrReanalyze,
  addToast,
}) => {
  const {
    activeTab,
    setActiveTab,
    masteryFilter,
    setMasteryFilter,
    searchQuery,
    setSearchQuery,
    copied,
    masteredIds,
    toggleMastered,
    handleResetMastery,
    masteredCount,
    pendingCount,
    totalNextGenCount,
    masteryPercentage,
    filteredMutations,
    filteredTwists,
    filteredNextGen,
    handleCopyAllRadarNotes,
    handlePrint,
  } = useExaminerRadar(report, addToast);

  // Close on ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn print:p-0 print:bg-white">
      <div className="relative w-full max-w-5xl max-h-[92vh] flex flex-col bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden print:max-h-none print:border-none print:shadow-none print:bg-white print:text-black">
        {/* Header */}
        <ExaminerRadarHeader
          report={report}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          copied={copied}
          onCopyAllRadarNotes={handleCopyAllRadarNotes}
          onPrint={handlePrint}
          onClose={onClose}
        />

        {/* Tab Navbar */}
        <ExaminerRadarNavBar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          mutationsCount={report?.topConceptMutations.length || 0}
          twistsCount={report?.topTwistPatterns.length || 0}
          nextGenCount={report?.nextGenExpectedQuestions.length || 0}
        />

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {/* Executive Insight Banner */}
          {report?.executivePaperSetterInsight && (
            <div className="p-4 rounded-xl bg-gradient-to-r from-amber-950/40 via-slate-900 to-orange-950/30 border border-amber-500/30 flex items-start gap-3.5 shadow-sm print:bg-amber-50 print:border-amber-300">
              <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <div className="text-xs font-bold text-amber-300 uppercase tracking-wider mb-1 flex items-center gap-2 print:text-amber-900">
                  <span>Paper-Setter Psychology & Evolution Insight</span>
                  {report.academicYear && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-200 print:text-amber-800">
                      {report.academicYear}
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-300 leading-relaxed print:text-slate-800">
                  {report.executivePaperSetterInsight}
                </p>
              </div>
              {onRefreshOrReanalyze && (
                <button
                  onClick={onRefreshOrReanalyze}
                  disabled={isLoading}
                  title="Re-analyze 10-Yr Evolution"
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-amber-300 border border-slate-700 transition shrink-0 cursor-pointer disabled:opacity-50 print:hidden"
                >
                  <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
                </button>
              )}
            </div>
          )}

          {/* Loading State */}
          {isLoading && (
            <div className="py-16 text-center">
              <RefreshCw className="w-8 h-8 text-amber-400 animate-spin mx-auto mb-3" />
              <p className="text-sm font-semibold text-slate-300">
                Scanning 10 Years of CBSE Question Mutation Vectors...
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Tracking shifts from Direct Formula (2015) to Case Crossovers (2026+)
              </p>
            </div>
          )}

          {/* Tab 1: Concept Mutations */}
          {!isLoading && activeTab === "mutations" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Showing {filteredMutations.length} Concept Evolution Tracks</span>
                <span className="text-[11px] text-amber-400">
                  Direct Formula → Word Problem → Competency Crossover
                </span>
              </div>

              {filteredMutations.length === 0 ? (
                <div className="text-center py-12 text-slate-400 text-xs">
                  No concept mutations matching "{searchQuery}"
                </div>
              ) : (
                filteredMutations.map((item, index) => (
                  <MutationEvolutionCard key={item.id} item={item} index={index} />
                ))
              )}
            </div>
          )}

          {/* Tab 2: Twist Patterns */}
          {!isLoading && activeTab === "twists" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Top 5 Paper-Setter Twist Blueprints</span>
                <span className="text-[11px] text-orange-400">
                  How Standard NCERT Questions are Modified
                </span>
              </div>

              {filteredTwists.length === 0 ? (
                <div className="text-center py-12 text-slate-400 text-xs">
                  No twist patterns matching "{searchQuery}"
                </div>
              ) : (
                filteredTwists.map((twist) => (
                  <TwistPatternCard key={twist.id} twist={twist} />
                ))
              )}
            </div>
          )}

          {/* Tab 3: Next-Gen Expected Questions */}
          {!isLoading && activeTab === "next_gen" && (
            <div className="space-y-4">
              {/* Mastery Progress Tracker Bar */}
              <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-200 flex items-center gap-1.5">
                      <Award className="w-4 h-4 text-amber-400" />
                      Self-Test Mastery: {masteredCount} of {totalNextGenCount} Questions Solved
                    </span>
                    <span className="font-mono font-bold text-emerald-400">
                      {masteryPercentage}% Complete
                    </span>
                  </div>
                  {/* Progress track */}
                  <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden border border-slate-700/60">
                    <div
                      className="h-full bg-gradient-to-r from-amber-500 to-emerald-400 transition-all duration-500 rounded-full"
                      style={{ width: `${masteryPercentage}%` }}
                    />
                  </div>
                </div>

                {/* Filter chips & Reset */}
                <div className="flex items-center gap-2 flex-wrap shrink-0">
                  <div className="inline-flex rounded-lg bg-slate-900/90 p-0.5 border border-slate-700 text-xs">
                    <button
                      onClick={() => setMasteryFilter("all")}
                      className={`px-2.5 py-1 rounded-md transition cursor-pointer font-medium ${
                        masteryFilter === "all"
                          ? "bg-slate-700 text-slate-100 shadow"
                          : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      All ({totalNextGenCount})
                    </button>
                    <button
                      onClick={() => setMasteryFilter("pending")}
                      className={`px-2.5 py-1 rounded-md transition cursor-pointer font-medium flex items-center gap-1 ${
                        masteryFilter === "pending"
                          ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                          : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      <CircleDashed className="w-3 h-3 text-amber-400" />
                      Pending ({pendingCount})
                    </button>
                    <button
                      onClick={() => setMasteryFilter("mastered")}
                      className={`px-2.5 py-1 rounded-md transition cursor-pointer font-medium flex items-center gap-1 ${
                        masteryFilter === "mastered"
                          ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                          : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      Mastered ({masteredCount})
                    </button>
                  </div>

                  {masteredCount > 0 && (
                    <button
                      onClick={handleResetMastery}
                      title="Reset Mastery Progress"
                      className="p-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-700 text-slate-400 hover:text-rose-400 border border-slate-700 transition cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {filteredNextGen.length === 0 ? (
                <div className="text-center py-12 text-slate-400 text-xs">
                  {masteryFilter === "mastered"
                    ? "No questions marked as mastered yet. Click 'Mark Mastered' on any question card to track your progress!"
                    : masteryFilter === "pending"
                    ? "Great job! All questions have been mastered!"
                    : `No questions matching "${searchQuery}"`}
                </div>
              ) : (
                filteredNextGen.map((question) => (
                  <NextGenQuestionCard
                    key={question.id}
                    question={question}
                    isMastered={masteredIds.includes(question.id)}
                    onToggleMastered={toggleMastered}
                  />
                ))
              )}
            </div>
          )}
        </div>

        {/* Footer info bar */}
        <div className="px-5 py-3 border-t border-slate-700/80 bg-slate-900/90 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400 print:hidden">
          <div className="flex items-center gap-2">
            <Info className="w-3.5 h-3.5 text-amber-400" />
            <span>
              Trained on official CBSE 2015–2025 question papers, sample papers & marking schemes.
            </span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition cursor-pointer text-xs font-semibold"
          >
            Close Radar
          </button>
        </div>
      </div>
    </div>
  );
};
