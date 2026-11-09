/**
 * ChalkPredictionPollCard.tsx
 * Mobile-First Interactive Socratic Prediction Poll Card for Phase 1 (Intro).
 * Domain: Student Classroom / Chalkboard
 */

import React from "react";
import { HelpCircle, CheckCircle2, Sparkles, Mic } from "lucide-react";
import { PredictionPollData } from "./predictionPollParser";
import { usePredictionPollState } from "./usePredictionPollState";

interface ChalkPredictionPollCardProps {
  poll: PredictionPollData;
  isLight?: boolean;
}

export const ChalkPredictionPollCard: React.FC<ChalkPredictionPollCardProps> = ({
  poll,
  isLight = false,
}) => {
  const { selectedOption, hasVoted, handleSelectOption } = usePredictionPollState(poll.id);

  const onOptionClick = (opt: { id: string; text: string }) => {
    handleSelectOption(opt.id);
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("socratic_poll_select", {
          detail: { optionId: opt.id, text: opt.text },
        })
      );
    }
  };

  return (
    <div
      className={`my-4 p-4 sm:p-5 rounded-2xl border transition-all duration-300 w-full select-none shadow-lg ${
        isLight
          ? "bg-white border-[#EFF1F5] ring-1 ring-[#796AEF]/15 shadow-slate-100"
          : "bg-[#071914] border-emerald-500/30 ring-1 ring-emerald-500/20 shadow-[0_4px_24px_rgba(0,0,0,0.4)]"
      }`}
    >
      {/* Poll Header Badge */}
      <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-emerald-950/40 dark:border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-amber-400/15 border border-amber-400/35 flex items-center justify-center text-amber-300">
            <HelpCircle className="w-3.5 h-3.5 text-amber-400" />
          </span>
          <span className="text-[11px] sm:text-xs font-mono font-black uppercase tracking-wider text-amber-300">
            🤔 Gut-Check Dilemma
          </span>
        </div>
        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-[#796AEF]/15 text-[#796AEF] border border-[#796AEF]/30 uppercase">
          Phase 1: Golden Hook
        </span>
      </div>

      {/* Question Text */}
      <h4
        className={`text-sm sm:text-base font-sans font-bold leading-relaxed mb-4 text-left ${
          isLight ? "text-slate-900" : "text-white"
        }`}
      >
        {poll.question}
      </h4>

      {/* Interactive Options Stack */}
      <div className="flex flex-col gap-2.5 w-full">
        {poll.options.map((opt, oIdx) => {
          const isSelected = selectedOption === opt.id;
          return (
            <button
              key={`poll-opt-${oIdx}-${opt.id || opt.label || oIdx}`}
              onClick={() => onOptionClick(opt)}
              className={`w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border flex items-center justify-between text-left transition-all duration-200 cursor-pointer active:scale-[0.98] ${
                isSelected
                  ? isLight
                    ? "bg-[#796AEF] border-[#796AEF] text-white shadow-md shadow-[#796AEF]/25"
                    : "bg-[#796AEF] border-[#796AEF] text-white shadow-lg shadow-[#796AEF]/30"
                  : isLight
                    ? "bg-[#F6F7FB] border-[#EFF1F5] hover:border-[#796AEF]/40 text-slate-800 hover:bg-[#EEF2FF]"
                    : "bg-emerald-950/40 border-emerald-900/50 hover:border-emerald-400/40 text-zinc-100 hover:bg-emerald-900/30"
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`w-7 h-7 rounded-lg flex items-center justify-center font-mono font-bold text-xs shrink-0 transition-colors ${
                    isSelected
                      ? "bg-white text-[#796AEF]"
                      : isLight
                        ? "bg-white text-slate-700 border border-[#EFF1F5]"
                        : "bg-black/40 text-amber-300 border border-amber-300/30"
                  }`}
                >
                  {opt.label}
                </span>
                <span className="text-xs sm:text-sm font-medium leading-snug">
                  {opt.text}
                </span>
              </div>

              {isSelected && (
                <CheckCircle2 className="w-4 h-4 text-white shrink-0 ml-2 animate-bounce" />
              )}
            </button>
          );
        })}
      </div>

      {/* Footer / Feedback Banner */}
      <div className="mt-3.5 pt-2 flex items-center justify-between text-[10.5px] sm:text-[11px] font-mono">
        {hasVoted ? (
          <div className="flex items-center gap-1.5 text-emerald-400 font-semibold animate-fade-in">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Choice locked! Listen to Cherry Ma&apos;am explain the secret science...</span>
          </div>
        ) : (
          <div className="flex items-center gap-1.5 text-amber-300/90 font-sans">
            <Sparkles className="w-3 h-3 text-amber-400 shrink-0" />
            <span className="italic">Darr mat beta, jo dil me aaye wo Option bolo ya tap karo!</span>
          </div>
        )}
      </div>
    </div>
  );
};
