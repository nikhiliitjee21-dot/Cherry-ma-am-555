/**
 * VisualGenerateButton.tsx
 * Thumb-friendly on-demand trigger button for AI 3D scientific diagram generation.
 * Mobile-first touch ergonomics (min-h-[44px]), Brand Indigo (#796AEF) accents, < 100 LOC.
 */
import React from "react";
import { Sparkles, Loader2, RefreshCw, CheckCircle2 } from "lucide-react";

export interface VisualGenerateButtonProps {
  hasVisual: boolean;
  isGenerating: boolean;
  onGenerate: () => void;
  className?: string;
  compact?: boolean;
}

export const VisualGenerateButton: React.FC<VisualGenerateButtonProps> = ({
  hasVisual,
  isGenerating,
  onGenerate,
  className = "",
  compact = false,
}) => {
  return (
    <button
      type="button"
      onClick={onGenerate}
      disabled={isGenerating}
      className={`group relative inline-flex items-center justify-center gap-2 rounded-xl font-semibold text-xs sm:text-sm transition-all duration-200 cursor-pointer select-none active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed shadow-sm ${
        compact ? "min-h-[38px] px-3 py-1.5" : "min-h-[44px] px-4 py-2.5"
      } ${
        hasVisual
          ? "bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-500/40 text-emerald-300"
          : "bg-[#796AEF] hover:bg-[#6857e4] text-white shadow-indigo-500/20"
      } ${className}`}
      title={
        hasVisual
          ? "3D Model generated. Click to re-render fresh visual"
          : "Generate photorealistic 3D scientific diagram with Gemini AI"
      }
    >
      {isGenerating ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin text-amber-300 shrink-0" />
          <span className="font-medium tracking-wide">Rendering 3D Model...</span>
        </>
      ) : hasVisual ? (
        <>
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="tracking-wide">3D Model Active</span>
          <RefreshCw className="w-3.5 h-3.5 text-emerald-400/70 group-hover:rotate-180 transition-transform duration-300 shrink-0 ml-0.5" />
        </>
      ) : (
        <>
          <Sparkles className="w-4 h-4 text-amber-300 animate-pulse shrink-0" />
          <span className="tracking-wide">Generate 3D Visual</span>
        </>
      )}
    </button>
  );
};
