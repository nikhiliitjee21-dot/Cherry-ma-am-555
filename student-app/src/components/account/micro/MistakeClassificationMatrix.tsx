/**
 * MistakeClassificationMatrix.tsx
 * Ultra-clean 4-Way Mistake Classification Matrix (Conceptual, Calculation, Formula, Speed).
 * Mobile-first touch cards with instant filtering, zero text bloat, and vibrant progress indicators.
 */
import React from "react";
import { Crosshair, X } from "lucide-react";
import { MistakeArchetype, MicroDiagnosticsData } from "./microTypes";

interface MistakeClassificationMatrixProps {
  microDiagnosticsData: MicroDiagnosticsData;
  microMistakeFilter: "all" | MistakeArchetype;
  setMicroMistakeFilter: (filter: "all" | MistakeArchetype) => void;
}

const ARCHETYPES: {
  id: MistakeArchetype;
  label: string;
  icon: string;
  remedy: string;
  activeBorder: string;
  barColor: string;
  badgeBg: string;
  badgeText: string;
}[] = [
  {
    id: "conceptual",
    label: "Conceptual Gap",
    icon: "🎯",
    remedy: "Visual Derivations",
    activeBorder: "border-rose-500 ring-2 ring-rose-400/40 bg-rose-50/50",
    barColor: "bg-rose-500",
    badgeBg: "bg-rose-50 border-rose-200",
    badgeText: "text-rose-700",
  },
  {
    id: "calculation",
    label: "Calculation Slip",
    icon: "🧮",
    remedy: "Step-by-Step Check",
    activeBorder: "border-amber-500 ring-2 ring-amber-400/40 bg-amber-50/50",
    barColor: "bg-amber-500",
    badgeBg: "bg-amber-50 border-amber-200",
    badgeText: "text-amber-700",
  },
  {
    id: "formula",
    label: "Formula Recall",
    icon: "⚡",
    remedy: "KaTeX Flashcards",
    activeBorder: "border-[#796AEF] ring-2 ring-[#796AEF]/40 bg-[#796AEF]/10",
    barColor: "bg-[#796AEF]",
    badgeBg: "bg-[#796AEF]/10 border-[#796AEF]/20",
    badgeText: "text-[#796AEF]",
  },
  {
    id: "speed",
    label: "Speed Trap",
    icon: "⏱️",
    remedy: "45s Pacing Sprints",
    activeBorder: "border-sky-500 ring-2 ring-sky-400/40 bg-sky-50/50",
    barColor: "bg-sky-500",
    badgeBg: "bg-sky-50 border-sky-200",
    badgeText: "text-sky-700",
  },
];

export const MistakeClassificationMatrix: React.FC<MistakeClassificationMatrixProps> = ({
  microDiagnosticsData,
  microMistakeFilter,
  setMicroMistakeFilter,
}) => {
  const toggleMistakeFilter = (archetype: MistakeArchetype) => {
    setMicroMistakeFilter(microMistakeFilter === archetype ? "all" : archetype);
  };

  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-3.5 sm:p-5 shadow-xs space-y-3 text-left">
      {/* Header Bar */}
      <div className="flex items-center justify-between flex-wrap gap-2 pb-2.5 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-[#796AEF]/10 border border-[#796AEF]/20 text-[#796AEF] flex items-center justify-center shrink-0">
            <Crosshair className="w-4 h-4 text-[#796AEF]" />
          </div>
          <div>
            <h4 className="text-xs sm:text-sm font-bold text-slate-900 tracking-tight font-sans">
              Error Classification Matrix
            </h4>
            <p className="text-[10px] sm:text-[10.5px] text-slate-400 font-medium">
              Tap archetype to isolate vulnerable sub-topics
            </p>
          </div>
        </div>

        {microMistakeFilter !== "all" ? (
          <button
            type="button"
            onClick={() => setMicroMistakeFilter("all")}
            className="text-[11px] font-bold text-[#796AEF] bg-[#796AEF]/10 hover:bg-[#796AEF]/20 px-2.5 py-1 rounded-xl border border-[#796AEF]/25 transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs min-h-[34px] active:scale-[0.98]"
          >
            <X className="w-3.5 h-3.5" />
            <span>Clear Filter</span>
          </button>
        ) : (
          <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-600 border border-slate-200/70 px-2 py-0.5 rounded-full">
            4 Archetypes
          </span>
        )}
      </div>

      {/* 4 Sleek Archetype Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
        {ARCHETYPES.map((arch) => {
          const data = microDiagnosticsData?.mistakeDistribution?.[arch.id];
          const isActive = microMistakeFilter === arch.id;

          return (
            <button
              key={arch.id}
              type="button"
              onClick={() => toggleMistakeFilter(arch.id)}
              className={`p-3 rounded-xl border transition-all text-left flex flex-col justify-between min-h-[96px] cursor-pointer active:scale-[0.98] ${
                isActive
                  ? arch.activeBorder
                  : "bg-white hover:bg-slate-50/80 border-slate-200/80 hover:border-slate-300 shadow-2xs"
              }`}
            >
              {/* Top Row: Icon + Label + Percent Badge */}
              <div className="flex items-center justify-between gap-1 w-full">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="text-sm shrink-0">{arch.icon}</span>
                  <span className="text-xs font-bold text-slate-900 tracking-tight truncate">
                    {arch.label}
                  </span>
                </div>
                <span
                  className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-md border shrink-0 ${arch.badgeBg} ${arch.badgeText}`}
                >
                  {data?.percent || 0}%
                </span>
              </div>

              {/* Progress Bar */}
              <div className="my-2 w-full bg-slate-100 h-1.5 rounded-full overflow-hidden border border-slate-200/50">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${arch.barColor}`}
                  style={{ width: `${Math.min(100, Math.max(5, data?.percent || 0))}%` }}
                />
              </div>

              {/* Bottom Row: Remedy + Filter indicator */}
              <div className="flex items-center justify-between text-[10px] font-medium w-full">
                <span className="text-slate-500 font-semibold truncate">
                  {arch.remedy}
                </span>
                {isActive && (
                  <span className="text-[9.5px] font-bold text-[#796AEF] shrink-0 font-mono">
                    ● Filtered
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
