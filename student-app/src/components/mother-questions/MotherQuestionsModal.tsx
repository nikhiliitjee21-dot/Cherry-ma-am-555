import React from "react";
import { createPortal } from "react-dom";
import { Dna, Sparkles } from "lucide-react";
import { MotherQuestionsModalProps } from "./types";
import { useMotherQuestions } from "./useMotherQuestions";
import { MotherQuestionsHeader } from "./MotherQuestionsHeader";
import { MotherQuestionsChapterNav } from "./MotherQuestionsChapterNav";
import { MotherQuestionCard } from "./MotherQuestionCard";

export const MotherQuestionsModal: React.FC<MotherQuestionsModalProps> = ({
  isOpen,
  onClose,
  report,
  isLoading,
  onRefreshOrReanalyze,
  addToast,
}) => {
  const {
    searchQuery,
    setSearchQuery,
    selectedChapter,
    setSelectedChapter,
    copied,
    masteredIds,
    toggleMastered,
    allQuestions,
    chapters,
    filteredQuestions,
    masteredCount,
    handlePrint,
    handleCopyAllBlueprints,
  } = useMotherQuestions(report, addToast);

  if (!isOpen) return null;

  const content = (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/80 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-6xl bg-[#090d16] text-slate-100 rounded-2xl md:rounded-3xl border border-slate-700/80 shadow-2xl overflow-hidden flex flex-col max-h-[94vh] my-auto">
        {/* Top Header */}
        <MotherQuestionsHeader
          report={report}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          copied={copied}
          onCopyAllBlueprints={handleCopyAllBlueprints}
          onPrint={handlePrint}
          onClose={onClose}
        />

        {/* Modal Scrollable Body */}
        <div className="p-4 sm:p-6 md:p-8 overflow-y-auto space-y-6 print:p-0 print:bg-white print:text-black">
          {isLoading ? (
            <div className="py-24 flex flex-col items-center justify-center text-center space-y-4">
              <div className="relative w-14 h-14">
                <div className="absolute inset-0 rounded-full border-4 border-purple-400/20 border-t-purple-400 animate-spin" />
                <Dna className="w-6 h-6 text-purple-400 absolute inset-0 m-auto animate-pulse" />
              </div>
              <div className="space-y-1">
                <h4 className="text-base font-bold text-slate-200">
                  Synthesizing Master Blueprint Problems...
                </h4>
                <p className="text-xs text-slate-400 max-w-md">
                  Combining multi-concept theorems, formulas & examiner twists into Mother Questions.
                </p>
              </div>
            </div>
          ) : !report ? (
            <div className="py-16 text-center space-y-3">
              <Dna className="w-12 h-12 text-slate-500 mx-auto" />
              <h4 className="text-sm font-bold text-slate-300">No Mother Questions Available</h4>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Generate master blueprints using the 10-Year PYQ database for your selected subject.
              </p>
            </div>
          ) : (
            <>
              {/* Executive Pedagogical Rationale Banner */}
              <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-purple-500/15 via-indigo-500/10 to-purple-500/5 border border-purple-500/30 flex items-start sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-400 shrink-0">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-purple-200">
                      Why Master Blueprints Work (80/20 Math Strategy)
                    </h4>
                    <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                      {report.pedagogicalRationale}
                    </p>
                  </div>
                </div>
                {onRefreshOrReanalyze && (
                  <button
                    onClick={onRefreshOrReanalyze}
                    className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-bold transition-colors cursor-pointer text-[11px] shrink-0 self-start sm:self-center shadow-sm"
                  >
                    Re-Analyze PYQs
                  </button>
                )}
              </div>

              {/* Chapter Navigation & Progress Bar */}
              <MotherQuestionsChapterNav
                chapters={chapters}
                selectedChapter={selectedChapter}
                onSelectChapter={setSelectedChapter}
                totalCount={allQuestions.length}
                filteredCount={filteredQuestions.length}
                masteredCount={masteredCount}
              />

              {/* Mother Questions Cards List */}
              {filteredQuestions.length === 0 ? (
                <div className="py-12 text-center text-slate-400 bg-slate-900/40 rounded-2xl border border-slate-800">
                  <p className="text-sm font-medium">No master questions match your search.</p>
                  <p className="text-xs text-slate-500 mt-1">Try switching chapters or clear the search input.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {filteredQuestions.map((question) => (
                    <MotherQuestionCard
                      key={question.id}
                      question={question}
                      isMastered={masteredIds.has(question.id)}
                      onToggleMastered={toggleMastered}
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );

  return typeof document !== "undefined" ? createPortal(content, document.body) : content;
};

export default MotherQuestionsModal;
