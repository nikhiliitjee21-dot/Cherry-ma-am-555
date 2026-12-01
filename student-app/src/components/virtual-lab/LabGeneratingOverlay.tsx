import React from "react";
import { Sparkles, Wand2 } from "lucide-react";

interface LabGeneratingOverlayProps {
  isGeneratingSim: boolean;
  isAISimMode: boolean;
  hasActiveSim: boolean;
  generatingTopic?: string;
  onSelectInspiration?: (topic: string) => void;
}

export const LabGeneratingOverlay: React.FC<LabGeneratingOverlayProps> = ({
  isGeneratingSim,
  isAISimMode,
  hasActiveSim,
  generatingTopic = "",
  onSelectInspiration,
}) => {
  if (isGeneratingSim) {
    return (
      <div className="p-6 text-center space-y-2.5 z-10 max-w-sm">
        <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 border border-[#796AEF] text-[#796AEF] flex items-center justify-center mx-auto shadow-md">
          <Sparkles className="w-6 h-6 text-[#796AEF] animate-spin" />
        </div>
        <div className="space-y-1">
          <h3 className="text-sm font-bold text-white tracking-wide">
            Generating 2D Virtual Lab...
          </h3>
          {generatingTopic && (
            <p className="text-xs font-bold text-[#796AEF] bg-indigo-950/80 border border-indigo-500/40 px-3 py-1 rounded-xl inline-block shadow-xs">
              {generatingTopic}
            </p>
          )}
          <p className="text-[11px] text-slate-400 leading-relaxed font-normal">
            AI is configuring physics formulas, live parameters, and interactive canvas vectors...
          </p>
        </div>
      </div>
    );
  }

  if (isAISimMode && !hasActiveSim) {
    return (
      <div className="p-6 text-center space-y-3 z-10 max-w-sm">
        <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 border border-indigo-500/40 text-[#796AEF] flex items-center justify-center mx-auto shadow-xs">
          <Wand2 className="w-6 h-6 animate-pulse" />
        </div>
        <div className="space-y-1">
          <h3 className="text-sm font-bold text-white tracking-wide">
            AI Science Simulator (जादुई)
          </h3>
          <p className="text-[11px] text-slate-400 leading-relaxed font-normal">
            Type any science topic above or click an inspiration chip to generate an interactive real-time simulation.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2 pt-1">
          {["Bernoulli's Principle", "Photoelectric Effect", "DNA Replication", "Carnot Heat Engine"].map((top) => (
            <button
              key={top}
              type="button"
              onClick={() => onSelectInspiration?.(top)}
              className="px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 hover:text-white hover:border-[#796AEF] text-[10.5px] font-medium truncate text-left transition-all active:scale-95"
            >
              {top}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return null;
};
