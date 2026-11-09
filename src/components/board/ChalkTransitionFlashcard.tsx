/**
 * ChalkTransitionFlashcard.tsx
 * Punchy summary flashcard for Phase 5 Transition.
 * Prompts a final "Check your learning" recall question with celebratory XP feedback
 * and an encouraging transition animation before leaping to the next chunk.
 *
 * Strict < 180 LOC, 100% modular architecture.
 */

import React, { useState } from "react";
import { Sparkles, ArrowRight, CheckCircle2, Mic, Award, Zap } from "lucide-react";

export interface ChalkTransitionFlashcardProps {
  chunkIndex: number;
  totalChunks: number;
  topicTitle: string;
  topicContent: string;
  onContinueNext?: () => void;
  isLightBg?: boolean;
  accentColor?: string;
}

export const ChalkTransitionFlashcard: React.FC<ChalkTransitionFlashcardProps> = ({
  chunkIndex,
  totalChunks,
  topicTitle,
  topicContent,
  onContinueNext,
  isLightBg = false,
  accentColor = "#FCD34D",
}) => {
  const [isContinuing, setIsContinuing] = useState(false);

  // Extract core law or formula if present in topicContent for the punchy flashcard
  const formulaMatch = topicContent.match(/\$\$([\s\S]*?)\$\$/);
  const coreFormula = formulaMatch ? formulaMatch[1].trim() : null;

  // Extract first substantive definition or title
  const cleanSummary = topicTitle.replace(/^#+\s*/, "").replace(/[*_]/g, "").trim();

  const handleContinue = () => {
    setIsContinuing(true);
    if (onContinueNext) {
      setTimeout(() => {
        onContinueNext();
      }, 350);
    }
  };

  const hasNext = chunkIndex + 1 < totalChunks;

  return (
    <div
      className={`relative w-full rounded-2xl p-4 sm:p-5 my-4 transition-all duration-500 select-text overflow-hidden border-2 ${
        isLightBg
          ? "bg-amber-50/95 border-amber-300 text-slate-800 shadow-lg shadow-amber-500/10"
          : "bg-[#0C201A] border-amber-400/60 text-zinc-100 shadow-2xl shadow-emerald-950/80"
      } ${isContinuing ? "scale-95 opacity-80" : "scale-100 opacity-100 animate-in fade-in zoom-in-95"}`}
      style={{
        boxShadow: isLightBg
          ? "0 10px 25px -5px rgba(245, 158, 11, 0.15)"
          : "0 12px 35px -5px rgba(0, 0, 0, 0.7), 0 0 20px rgba(252, 211, 77, 0.15)",
      }}
    >
      {/* Background Chalk Glow Accent */}
      <div
        className="absolute -top-12 -right-12 w-32 h-32 rounded-full blur-2xl pointer-events-none opacity-25"
        style={{ backgroundColor: accentColor }}
      />

      {/* Header: Flashcard Badge & XP Streak */}
      <div className="flex items-center justify-between gap-2 border-b border-amber-400/20 pb-3 mb-3.5">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-black uppercase tracking-wider bg-amber-500/20 border border-amber-400/50 text-amber-300">
            <Zap className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span>Check Your Learning</span>
          </span>
          <span className="text-[11px] font-mono text-zinc-400">
            Chunk {chunkIndex + 1} of {totalChunks}
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-amber-400 bg-amber-400/10 px-2.5 py-0.5 rounded-full border border-amber-400/30">
          <Award className="w-3.5 h-3.5" />
          <span>+50 XP</span>
        </div>
      </div>

      {/* Flashcard Body */}
      <div className="space-y-3">
        <div>
          <h4 className="text-sm font-sans font-extrabold text-amber-300 tracking-wide uppercase mb-1">
            🎯 Key Takeaway: {cleanSummary}
          </h4>
          <p className="text-xs sm:text-[13px] leading-relaxed text-zinc-300">
            Shabash beta! Aapne is section ke core concepts master kar liye hain.
          </p>
        </div>

        {coreFormula && (
          <div className="px-3.5 py-2 rounded-xl bg-black/40 border border-amber-400/30 text-amber-200 font-mono text-xs overflow-x-auto text-center">
            <span className="text-[10px] text-zinc-400 uppercase tracking-widest block mb-0.5">Core Equation</span>
            <code className="text-amber-300 font-bold">${coreFormula}$</code>
          </div>
        )}

        {/* The Final Check Question */}
        <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-400/30 flex items-start gap-2.5">
          <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <p className="text-xs sm:text-[13px] font-semibold text-amber-100">
              ⚡ Final Quick Check: Is section ka main logic ya formula ek line me mic se bolo!
            </p>
            <p className="text-[11px] text-amber-300/80 font-mono">
              Cherry Ma&apos;am is actively listening to validate your recall.
            </p>
          </div>
        </div>
      </div>

      {/* Footer Actions: Mic Guidance & Next Chunk Leap */}
      <div className="mt-4 pt-3 border-t border-amber-400/20 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <Mic className="w-3.5 h-3.5" />
          <span>Speak via Mic to answer</span>
        </div>

        {hasNext && onContinueNext && (
          <button
            type="button"
            onClick={handleContinue}
            disabled={isContinuing}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-sans font-bold bg-[#796AEF] hover:bg-[#6857e4] active:scale-95 text-white shadow-md shadow-[#796AEF]/30 transition-all cursor-pointer min-h-[44px]"
          >
            <span>{isContinuing ? "Advancing..." : "Next Section"}</span>
            <ArrowRight className={`w-3.5 h-3.5 ${isContinuing ? "translate-x-1" : ""}`} />
          </button>
        )}

        {!hasNext && (
          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-400">
            <CheckCircle2 className="w-4 h-4" />
            <span>Chapter Complete! 🎓</span>
          </span>
        )}
      </div>
    </div>
  );
};
