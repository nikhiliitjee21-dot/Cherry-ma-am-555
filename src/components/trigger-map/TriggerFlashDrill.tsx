import React, { useState } from "react";
import { Zap, Eye, CheckCircle2, ChevronLeft, ChevronRight, RotateCcw, AlertTriangle, Compass } from "lucide-react";
import { TriggerToActionItem } from "../../types/triggerToActionTypes";

interface TriggerFlashDrillProps {
  triggers: TriggerToActionItem[];
  masteredIds: Set<string>;
  onToggleMastered: (id: string) => void;
}

export const TriggerFlashDrill: React.FC<TriggerFlashDrillProps> = ({
  triggers,
  masteredIds,
  onToggleMastered,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isRevealed, setIsRevealed] = useState(false);

  if (triggers.length === 0) {
    return (
      <div className="py-16 text-center text-slate-400 bg-slate-900/40 rounded-2xl border border-slate-800">
        <p className="text-sm font-medium">No triggers available to drill.</p>
        <p className="text-xs text-slate-500 mt-1">Adjust your search or category filter to start drilling.</p>
      </div>
    );
  }

  const safeIndex = Math.min(currentIndex, triggers.length - 1);
  const current = triggers[safeIndex];
  const isMastered = masteredIds.has(current.id);

  const handleNext = () => {
    setIsRevealed(false);
    setCurrentIndex((prev) => (prev + 1) % triggers.length);
  };

  const handlePrev = () => {
    setIsRevealed(false);
    setCurrentIndex((prev) => (prev - 1 + triggers.length) % triggers.length);
  };

  const handleMasteredAndNext = () => {
    if (!isMastered) {
      onToggleMastered(current.id);
    }
    handleNext();
  };

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      {/* Top Counter & Progress */}
      <div className="flex items-center justify-between text-xs text-slate-400 px-1">
        <span className="font-bold text-amber-400">
          Card {safeIndex + 1} of {triggers.length}
        </span>
        <span className="text-[11px] bg-slate-800 px-2 py-0.5 rounded-full border border-slate-700">
          {current.chapterName} • {current.category}
        </span>
      </div>

      {/* Main Flashcard Container */}
      <div className="bg-slate-900/90 border-2 border-slate-700/80 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden transition-all">
        {/* Glow Accent */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

        {/* Front of Card: The Exam Trigger */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5" />
              Exam Hall Trigger Word
            </span>
            {current.marksTypical && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                {current.marksTypical}
              </span>
            )}
          </div>

          <div className="py-2">
            <h3 className="text-xl sm:text-2xl font-black text-amber-200 tracking-wide leading-snug">
              "{current.triggerPhrase}"
            </h3>
            <p className="text-xs text-slate-400 mt-2">
              Question me ye trigger condition dekh kar aapki sheet par sabse pehli line kya hogi?
            </p>
          </div>

          {/* Reveal Button or Revealed Content */}
          {!isRevealed ? (
            <button
              onClick={() => setIsRevealed(true)}
              className="w-full py-4 mt-4 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer active:scale-98"
            >
              <Eye className="w-4 h-4" />
              <span>Reveal Cheat Code (First Step & Formula)</span>
            </button>
          ) : (
            <div className="pt-4 border-t border-slate-800 space-y-4 animate-fadeIn">
              {/* Immediate First Step */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                  🎯 Immediate First Step:
                </span>
                <p className="text-xs sm:text-sm text-slate-100 font-medium leading-relaxed bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                  {current.immediateFirstStep}
                </p>
              </div>

              {/* Diagram Guide */}
              {current.diagramSketchGuide && (
                <div className="flex items-start gap-2 text-xs text-cyan-300 bg-cyan-950/30 border border-cyan-800/40 p-2.5 rounded-xl">
                  <Compass className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span><strong>Diagram Guide:</strong> {current.diagramSketchGuide}</span>
                </div>
              )}

              {/* Core Formula */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                  ⚡ Core Formula / Theorem:
                </span>
                <div className="p-3 rounded-xl bg-slate-950 font-mono text-xs sm:text-sm text-amber-300 border border-amber-500/20">
                  {current.coreFormulaOrTheorem}
                </div>
              </div>

              {/* Trap Warning */}
              {current.commonExaminerTrap && (
                <div className="flex items-start gap-2 text-xs text-rose-300 bg-rose-950/30 border border-rose-900/40 p-2.5 rounded-xl">
                  <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span><strong>Examiner Trap:</strong> {current.commonExaminerTrap}</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Action Controls */}
      <div className="flex items-center justify-between gap-3 pt-2">
        <button
          onClick={handlePrev}
          className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer border border-slate-700"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous</span>
        </button>

        {isRevealed && (
          <button
            onClick={handleMasteredAndNext}
            className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-2 shadow-md transition-colors cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Got it Right (Memorized)</span>
          </button>
        )}

        <button
          onClick={handleNext}
          className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer border border-slate-700"
        >
          <span>Next</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
