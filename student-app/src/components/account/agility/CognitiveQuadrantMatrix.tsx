/**
 * CognitiveQuadrantMatrix.tsx
 * Ultra-clean 4-Quadrant Speed vs Accuracy Matrix (Flow State, Overthinking, Impulsive Rushing, Cognitive Roadblock).
 * Mobile-first 2x2 grid with instant tap filtering and zero text bloat.
 */
import React from "react";
import { Gauge, X, Sparkles } from "lucide-react";
import { AgilityQuadrant, StaminaAnalyticsData } from "./agilityTypes";

interface CognitiveQuadrantMatrixProps {
  isEnglish: boolean;
  staminaAnalyticsData: StaminaAnalyticsData;
  staminaQuadrantFilter: "all" | AgilityQuadrant;
  setStaminaQuadrantFilter: (filter: "all" | AgilityQuadrant) => void;
}

const QUADRANTS: {
  id: AgilityQuadrant;
  num: string;
  title: string;
  criteria: string;
  solution: string;
  borderClasses: string;
  activeRing: string;
  badgeBg: string;
  badgeText: string;
  barColor: string;
}[] = [
  {
    id: "flow",
    num: "Q1",
    title: "Flow State",
    criteria: "<45s · High Accuracy (>75%)",
    solution: "Weekly spaced revision",
    borderClasses: "border-emerald-200/80 hover:border-emerald-300",
    activeRing: "ring-2 ring-emerald-400/40 border-emerald-500 bg-emerald-50/50",
    badgeBg: "bg-emerald-50 border-emerald-200",
    badgeText: "text-emerald-800",
    barColor: "bg-emerald-500",
  },
  {
    id: "overthink",
    num: "Q2",
    title: "Overthinking",
    criteria: ">45s · High Accuracy (>75%)",
    solution: "Direct formula shortcuts",
    borderClasses: "border-sky-200/80 hover:border-sky-300",
    activeRing: "ring-2 ring-sky-400/40 border-sky-500 bg-sky-50/50",
    badgeBg: "bg-sky-50 border-sky-200",
    badgeText: "text-sky-800",
    barColor: "bg-sky-500",
  },
  {
    id: "rushing",
    num: "Q3",
    title: "Impulsive Rushing",
    criteria: "<45s · Low Accuracy (<75%)",
    solution: "5-second pause & re-check rule",
    borderClasses: "border-amber-200/80 hover:border-amber-300",
    activeRing: "ring-2 ring-amber-400/40 border-amber-500 bg-amber-50/50",
    badgeBg: "bg-amber-50 border-amber-200",
    badgeText: "text-amber-800",
    barColor: "bg-amber-500",
  },
  {
    id: "roadblock",
    num: "Q4",
    title: "Cognitive Roadblock",
    criteria: ">45s · Low Accuracy (<75%)",
    solution: "Rebuild core theory on blackboard",
    borderClasses: "border-rose-200/80 hover:border-rose-300",
    activeRing: "ring-2 ring-rose-400/40 border-rose-500 bg-rose-50/50",
    badgeBg: "bg-rose-50 border-rose-200",
    badgeText: "text-rose-800",
    barColor: "bg-rose-500",
  },
];

export const CognitiveQuadrantMatrix: React.FC<CognitiveQuadrantMatrixProps> = ({
  staminaAnalyticsData,
  staminaQuadrantFilter,
  setStaminaQuadrantFilter,
}) => {
  const toggleFilter = (q: AgilityQuadrant) => {
    setStaminaQuadrantFilter(staminaQuadrantFilter === q ? "all" : q);
  };

  const getCount = (id: AgilityQuadrant) => {
    switch (id) {
      case "flow":
        return staminaAnalyticsData?.flowCount || 0;
      case "overthink":
        return staminaAnalyticsData?.overthinkCount || 0;
      case "rushing":
        return staminaAnalyticsData?.rushingCount || 0;
      case "roadblock":
        return staminaAnalyticsData?.roadblockCount || 0;
      default:
        return 0;
    }
  };

  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-3.5 sm:p-5 shadow-xs space-y-3 text-left">
      {/* 1. Header Bar */}
      <div className="flex items-center justify-between flex-wrap gap-2 pb-2.5 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-[#796AEF]/10 border border-[#796AEF]/20 text-[#796AEF] flex items-center justify-center shrink-0">
            <Gauge className="w-4 h-4 text-[#796AEF]" />
          </div>
          <div>
            <h4 className="text-xs sm:text-sm font-bold text-slate-900 tracking-tight font-sans">
              Speed vs Accuracy Matrix
            </h4>
            <p className="text-[10px] sm:text-[10.5px] text-slate-400 font-medium">
              Tap quadrant to isolate topics by pacing profile
            </p>
          </div>
        </div>

        {staminaQuadrantFilter !== "all" ? (
          <button
            type="button"
            onClick={() => setStaminaQuadrantFilter("all")}
            className="text-[11px] font-bold text-[#796AEF] bg-[#796AEF]/10 hover:bg-[#796AEF]/20 px-2.5 py-1 rounded-xl border border-[#796AEF]/25 transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs min-h-[34px] active:scale-[0.98]"
          >
            <X className="w-3.5 h-3.5" />
            <span>Clear Filter</span>
          </button>
        ) : (
          <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full border border-slate-200/70">
            Target: &lt;45s / Q
          </span>
        )}
      </div>

      {/* 2. Responsive 2x2 Grid Layout (Mobile & Desktop) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
        {QUADRANTS.map((quad) => {
          const count = getCount(quad.id);
          const isActive = staminaQuadrantFilter === quad.id;

          return (
            <button
              key={quad.id}
              type="button"
              onClick={() => toggleFilter(quad.id)}
              className={`p-3 sm:p-3.5 rounded-xl border transition-all text-left flex flex-col justify-between min-h-[104px] cursor-pointer active:scale-[0.99] ${
                isActive
                  ? quad.activeRing
                  : `bg-white hover:bg-slate-50/80 ${quad.borderClasses} shadow-xs`
              }`}
            >
              {/* Top Row: Q-badge + Title + Topic Count */}
              <div className="flex items-center justify-between gap-1 w-full">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`w-5 h-5 rounded-md text-[10px] font-mono font-black flex items-center justify-center shrink-0 border ${quad.badgeBg} ${quad.badgeText}`}
                  >
                    {quad.num}
                  </span>
                  <span className="text-xs font-bold text-slate-900 tracking-tight truncate">
                    {quad.title}
                  </span>
                </div>

                <span
                  className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border shrink-0 ${quad.badgeBg} ${quad.badgeText}`}
                >
                  {count} Topics
                </span>
              </div>

              {/* Middle Row: Criteria Tag */}
              <div className="my-1.5">
                <span className="text-[10px] font-mono text-slate-500 bg-slate-50 px-2 py-0.5 rounded-md border border-slate-200/60 inline-block">
                  {quad.criteria}
                </span>
              </div>

              {/* Bottom Row: Solution + Filter state */}
              <div className="flex items-center justify-between text-[10px] font-medium w-full border-t border-slate-100 pt-1.5">
                <span className="text-slate-500 font-medium truncate flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-[#796AEF] shrink-0" />
                  <span>{quad.solution}</span>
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
