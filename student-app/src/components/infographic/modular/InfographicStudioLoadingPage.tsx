import React from "react";
import { createPortal } from "react-dom";
import { X, Sparkles, RefreshCw, AlertCircle } from "lucide-react";
import { DistillationStep } from "../../../hooks/useVisualCheatSheet";
import { ChapterSourceItem } from "../../../types";

export interface InfographicStudioLoadingPageProps {
  topic: string;
  subject?: string;
  grade?: string;
  distillationStep?: DistillationStep;
  error?: string | null;
  sources?: ChapterSourceItem[];
  onClose: () => void;
  onRegenerate?: () => void;
}

const STEP_LABELS: Record<DistillationStep, { label: string; percent: number }> = {
  idle: { label: "Preparing study material...", percent: 15 },
  analyzing: { label: "Analyzing core concepts...", percent: 35 },
  latex_synthesis: { label: "Formulating key equations & rules...", percent: 65 },
  traps_mnemonics: { label: "Organizing exam traps & tips...", percent: 85 },
  finalizing: { label: "Assembling visual cheat sheet...", percent: 95 },
};

export const InfographicStudioLoadingPage: React.FC<InfographicStudioLoadingPageProps> = ({
  topic,
  subject,
  grade,
  distillationStep = "analyzing",
  error = null,
  sources = [],
  onClose,
  onRegenerate,
}) => {
  const currentStep = STEP_LABELS[distillationStep] || STEP_LABELS.analyzing;
  const cleanTitle = topic || "Concept Cheat Sheet";

  const content = (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[999999] w-screen h-[100dvh] flex flex-col items-center justify-center bg-[#0A1B16] text-slate-100 font-sans select-none overflow-hidden p-4 sm:p-6 animate-fade-in"
    >
      {/* Top Close Button (Thumb-Friendly, Minimalist) */}
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20">
        <button
          type="button"
          onClick={onClose}
          className="min-h-[44px] min-w-[44px] p-2.5 rounded-full bg-white/5 hover:bg-white/10 active:scale-95 text-slate-400 hover:text-white transition-all flex items-center justify-center border border-white/10 cursor-pointer"
          title="Cancel and close"
          aria-label="Cancel and close"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Focused Container (Clean, Mobile-First Native Canvas) */}
      <div className="w-full max-w-sm mx-auto flex flex-col items-center text-center space-y-6">
        {error ? (
          /* Ultra-Clean Error State */
          <div className="w-full bg-[#0C201A] border border-rose-500/30 rounded-3xl p-6 sm:p-7 shadow-2xl space-y-5 animate-fade-in">
            <div className="w-14 h-14 rounded-2xl bg-rose-950/60 text-rose-400 border border-rose-800/60 flex items-center justify-center mx-auto">
              <AlertCircle className="w-7 h-7" />
            </div>
            <div className="space-y-1.5">
              <h2 className="text-base font-bold text-white">
                Unable to Generate Cheat Sheet
              </h2>
              <p className="text-xs text-slate-300 leading-relaxed max-w-xs mx-auto">
                {error}
              </p>
            </div>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all cursor-pointer"
              >
                Close
              </button>
              {onRegenerate && (
                <button
                  type="button"
                  onClick={onRegenerate}
                  className="min-h-[44px] px-5 py-2 text-xs font-bold text-white bg-[#796AEF] hover:bg-[#6857ea] active:scale-95 rounded-xl transition-all cursor-pointer flex items-center gap-2 shadow-lg"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Try Again</span>
                </button>
              )}
            </div>
          </div>
        ) : (
          /* Ultra-Clean Generating State */
          <>
            {/* Glowing Brand Pulse Icon */}
            <div className="relative flex items-center justify-center">
              <div className="w-20 h-20 rounded-3xl bg-[#796AEF]/15 border border-[#796AEF]/30 flex items-center justify-center text-[#796AEF] shadow-2xl relative">
                <div className="absolute inset-0 rounded-3xl bg-[#796AEF]/10 blur-xl animate-pulse" />
                <Sparkles className="w-9 h-9 text-[#796AEF] animate-spin-slow relative z-10" />
              </div>
            </div>

            {/* Topic & Primary Action Label */}
            <div className="space-y-1.5 px-2">
              <h1 className="text-lg sm:text-xl font-extrabold text-white tracking-tight line-clamp-2">
                {cleanTitle}
              </h1>
              <p className="text-xs text-emerald-400 font-medium flex items-center justify-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Creating your Visual Cheat Sheet</span>
              </p>
              {(subject || grade || (sources && sources.length > 0)) && (
                <p className="text-[11px] text-slate-400 pt-0.5">
                  {[
                    subject,
                    grade,
                    sources.length > 0 ? `${sources.length} ${sources.length === 1 ? "source" : "sources"}` : null,
                  ]
                    .filter(Boolean)
                    .join(" • ")}
                </p>
              )}
            </div>

            {/* Sleek Minimal Progress Bar */}
            <div className="w-full space-y-2 pt-2">
              <div className="w-full bg-white/10 rounded-full h-1.5 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-[#796AEF] to-emerald-400 h-1.5 rounded-full transition-all duration-700 ease-out"
                  style={{ width: `${currentStep.percent}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-400 font-medium px-0.5">
                <span className="text-slate-300">{currentStep.label}</span>
                <span className="font-mono text-emerald-400 font-bold">{currentStep.percent}%</span>
              </div>
            </div>

            {/* Cancel Button */}
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-4 py-2 text-xs text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              Cancel
            </button>
          </>
        )}
      </div>
    </div>
  );

  return typeof document !== "undefined"
    ? createPortal(content, document.body)
    : content;
};
