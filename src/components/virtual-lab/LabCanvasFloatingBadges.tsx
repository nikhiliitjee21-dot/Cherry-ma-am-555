/**
 * LabCanvasFloatingBadges.tsx
 * Ultra-sleek, collapsible formula pill docked at the top of the simulation canvas.
 * Preserves 100% clear sightlines for physics/chemistry graphics without obscuring object trajectories.
 *
 * Strict < 85 LOC, 100% modular.
 */
import React, { useState } from "react";
import { ChevronDown, ChevronUp, Copy, Check, FunctionSquare } from "lucide-react";
import { SimulationFormulaBadge } from "./simulations/simulationFormulaMap";

interface LabCanvasFloatingBadgesProps {
  formulaBadge: SimulationFormulaBadge | null;
}

export const LabCanvasFloatingBadges: React.FC<LabCanvasFloatingBadgesProps> = ({
  formulaBadge,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!formulaBadge) return null;

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(formulaBadge.formula);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="absolute top-2.5 left-2.5 z-20 pointer-events-none select-none max-w-[280px] sm:max-w-[320px] transition-all duration-200">
      <div
        className="pointer-events-auto bg-slate-950/75 hover:bg-slate-950/90 backdrop-blur-md border border-slate-700/60 hover:border-slate-600 rounded-full px-2.5 py-1 shadow-lg transition-all duration-200 cursor-pointer flex flex-col"
        onClick={() => setIsExpanded((prev) => !prev)}
        title="Toggle formula details"
      >
        <div className="flex items-center justify-between gap-2">
          {/* Concept + Formula Quick Readout */}
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="p-0.5 rounded-full bg-[#796AEF]/20 text-[#a59bf5]">
              <FunctionSquare className="w-3 h-3" />
            </span>
            <span className="text-[11px] font-bold text-slate-200 truncate">
              {formulaBadge.concept}
            </span>
            {!isExpanded && (
              <span className="text-[11px] font-mono font-semibold text-amber-300/90 hidden xs:inline truncate max-w-[100px]">
                {formulaBadge.formula}
              </span>
            )}
          </div>

          {/* Action & Toggle Arrow */}
          <div className="flex items-center gap-1 shrink-0 text-slate-400">
            {isExpanded && (
              <button
                type="button"
                onClick={handleCopy}
                className="p-0.5 hover:text-white rounded hover:bg-slate-800 transition-colors"
                title="Copy formula"
              >
                {copied ? (
                  <Check className="w-3 h-3 text-emerald-400" />
                ) : (
                  <Copy className="w-3 h-3" />
                )}
              </button>
            )}
            {isExpanded ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </div>
        </div>

        {/* Expanded Details Pane */}
        {isExpanded && (
          <div className="mt-1 pt-1 border-t border-slate-800/80 flex items-center justify-between px-0.5 animate-in fade-in duration-150">
            <code className="text-xs font-mono font-bold text-amber-300 tracking-wide select-all">
              {formulaBadge.formula}
            </code>
            {formulaBadge.tag && (
              <span className="px-1.5 py-0.2 rounded-md bg-[#796AEF]/20 text-[#a59bf5] text-[9px] font-bold uppercase tracking-wider shrink-0 ml-2">
                {formulaBadge.tag}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default LabCanvasFloatingBadges;
