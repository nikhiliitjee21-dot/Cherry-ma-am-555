import React from "react";
import { createPortal } from "react-dom";
import { Zap, Sparkles } from "lucide-react";
import { TriggerToActionModalProps } from "./types";
import { useTriggerToAction } from "./useTriggerToAction";
import { TriggerToActionHeader } from "./TriggerToActionHeader";
import { TriggerFilterBar } from "./TriggerFilterBar";
import { TriggerToActionTable } from "./TriggerToActionTable";
import { TriggerFlashDrill } from "./TriggerFlashDrill";

export const TriggerToActionModal: React.FC<TriggerToActionModalProps> = ({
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
    activeCategory,
    setActiveCategory,
    selectedChapter,
    setSelectedChapter,
    copied,
    masteredIds,
    toggleMastered,
    allTriggers,
    categories,
    chapters,
    filteredTriggers,
    masteredCount,
    handlePrint,
    handleCopyCheatSheet,
    viewMode,
    setViewMode,
  } = useTriggerToAction(report, addToast);

  if (!isOpen) return null;

  const content = (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/80 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-6xl bg-[#0b1120] text-slate-100 rounded-2xl md:rounded-3xl border border-slate-700/80 shadow-2xl overflow-hidden flex flex-col max-h-[94vh] my-auto">
        {/* Top Header */}
        <TriggerToActionHeader
          report={report}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          copied={copied}
          onCopyCheatSheet={handleCopyCheatSheet}
          onPrint={handlePrint}
          onClose={onClose}
        />

        {/* Modal Scrollable Body */}
        <div className="p-4 sm:p-6 md:p-8 overflow-y-auto space-y-5 print:p-0 print:bg-white print:text-black">
          {isLoading ? (
            <div className="py-24 flex flex-col items-center justify-center text-center space-y-4">
              <div className="relative w-14 h-14">
                <div className="absolute inset-0 rounded-full border-4 border-amber-400/20 border-t-amber-400 animate-spin" />
                <Zap className="w-6 h-6 text-amber-400 absolute inset-0 m-auto animate-pulse" />
              </div>
              <div className="space-y-1">
                <h4 className="text-base font-bold text-slate-200">
                  Synthesizing Trigger-to-Action Cheat Codes...
                </h4>
                <p className="text-xs text-slate-400 max-w-md">
                  Mapping recurring exam trigger phrases to mandatory first lines, diagrams & formulas.
                </p>
              </div>
            </div>
          ) : !report ? (
            <div className="py-16 text-center space-y-3">
              <Zap className="w-12 h-12 text-slate-500 mx-auto" />
              <h4 className="text-sm font-bold text-slate-300">No Trigger Map Available</h4>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Trigger map will be generated using the 10-Year PYQ database for your selected subject.
              </p>
            </div>
          ) : (
            <>
              {/* Executive Mnemonic Advice Banner */}
              <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-500/15 via-orange-500/10 to-amber-500/5 border border-amber-500/30 flex items-start sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-amber-200">
                      Master Exam Hall Opening Strategy
                    </h4>
                    <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                      {report.executiveMnemonicAdvice}
                    </p>
                  </div>
                </div>
                {onRefreshOrReanalyze && (
                  <button
                    onClick={onRefreshOrReanalyze}
                    className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold transition-colors cursor-pointer text-[11px] shrink-0 self-start sm:self-center"
                  >
                    Re-Analyze PYQs
                  </button>
                )}
              </div>

              {/* Filters & Mastery Progress Bar */}
              <TriggerFilterBar
                categories={categories}
                activeCategory={activeCategory}
                onSelectCategory={setActiveCategory}
                chapters={chapters}
                selectedChapter={selectedChapter}
                onSelectChapter={setSelectedChapter}
                totalCount={allTriggers.length}
                filteredCount={filteredTriggers.length}
                masteredCount={masteredCount}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
              />

              {/* View Content: 4-Column Table OR Flash-Recall Drill */}
              {viewMode === "drill" ? (
                <TriggerFlashDrill
                  triggers={filteredTriggers}
                  masteredIds={masteredIds}
                  onToggleMastered={toggleMastered}
                />
              ) : (
                <TriggerToActionTable
                  triggers={filteredTriggers}
                  masteredIds={masteredIds}
                  onToggleMastered={toggleMastered}
                />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );

  return typeof document !== "undefined" ? createPortal(content, document.body) : content;
};

export default TriggerToActionModal;
