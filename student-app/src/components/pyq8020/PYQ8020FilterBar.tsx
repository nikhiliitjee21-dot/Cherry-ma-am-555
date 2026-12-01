import React from "react";
import { Flame, TrendingUp, RefreshCw, BarChart2, AlertTriangle, CheckSquare } from "lucide-react";
import { PYQ8020FilterType, PYQ8020MainTab } from "./types";

interface PYQ8020FilterBarProps {
  mainTab: PYQ8020MainTab;
  setMainTab: (tab: PYQ8020MainTab) => void;
  activeFilter: PYQ8020FilterType;
  setActiveFilter: (filter: PYQ8020FilterType) => void;
  allTopicsCount: number;
  guaranteedCount: number;
  highCount: number;
  moderateCount: number;
  roiCount?: number;
  skipCount?: number;
  checklistCount?: number;
  onRefreshOrReanalyze?: () => void;
}

export const PYQ8020FilterBar: React.FC<PYQ8020FilterBarProps> = ({
  mainTab,
  setMainTab,
  activeFilter,
  setActiveFilter,
  allTopicsCount,
  guaranteedCount,
  highCount,
  moderateCount,
  roiCount = 0,
  skipCount = 0,
  checklistCount = 0,
  onRefreshOrReanalyze,
}) => {
  return (
    <div className="space-y-3 pb-2 border-b border-slate-800">
      {/* 1. Main Navigation Tabs */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-1.5 p-1 bg-slate-900/90 rounded-2xl border border-slate-700/80 overflow-x-auto max-w-full">
          {/* Tab 1: Golden 20% Topics */}
          <button
            type="button"
            onClick={() => setMainTab("topics")}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              mainTab === "topics"
                ? "bg-amber-500 text-slate-950 shadow-md"
                : "text-slate-300 hover:text-white hover:bg-slate-800/60"
            }`}
          >
            <Flame className="w-3.5 h-3.5" />
            <span>Golden 20% Topics ({allTopicsCount})</span>
          </button>

          {/* Tab 2: Chapter ROI Ranking */}
          <button
            type="button"
            onClick={() => setMainTab("roi_ranking")}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              mainTab === "roi_ranking"
                ? "bg-emerald-500 text-slate-950 shadow-md"
                : "text-slate-300 hover:text-white hover:bg-slate-800/60"
            }`}
          >
            <BarChart2 className="w-3.5 h-3.5" />
            <span>Chapter ROI Ranking {roiCount > 0 ? `(${roiCount})` : ""}</span>
          </button>

          {/* Tab 3: Skip or Do Later List */}
          <button
            type="button"
            onClick={() => setMainTab("skip_list")}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              mainTab === "skip_list"
                ? "bg-rose-500 text-white shadow-md"
                : "text-slate-300 hover:text-white hover:bg-slate-800/60"
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Skip / Do Later {skipCount > 0 ? `(${skipCount})` : ""}</span>
          </button>

          {/* Tab 4: Actionable Checklist */}
          <button
            type="button"
            onClick={() => setMainTab("checklist")}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              mainTab === "checklist"
                ? "bg-indigo-500 text-white shadow-md"
                : "text-slate-300 hover:text-white hover:bg-slate-800/60"
            }`}
          >
            <CheckSquare className="w-3.5 h-3.5" />
            <span>Actionable Blueprint {checklistCount > 0 ? `(${checklistCount})` : ""}</span>
          </button>
        </div>

        {onRefreshOrReanalyze && (
          <button
            type="button"
            onClick={onRefreshOrReanalyze}
            className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white px-3 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-800 transition-all border border-slate-700/60 cursor-pointer shrink-0"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Re-Analyze</span>
          </button>
        )}
      </div>

      {/* 2. Sub-Filter Pills (Active only when on 'topics' tab) */}
      {mainTab === "topics" && (
        <div className="flex items-center gap-1.5 p-1 bg-slate-800/60 rounded-xl border border-slate-700/40 w-fit">
          <button
            type="button"
            onClick={() => setActiveFilter("all")}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
              activeFilter === "all"
                ? "bg-slate-700 text-white shadow-xs"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            All Sub-Topics ({allTopicsCount})
          </button>

          <button
            type="button"
            onClick={() => setActiveFilter("guaranteed")}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
              activeFilter === "guaranteed"
                ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                : "text-slate-400 hover:text-amber-300"
            }`}
          >
            <Flame className="w-3 h-3 text-amber-400" />
            <span>🔥 Guaranteed ({guaranteedCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveFilter("high")}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
              activeFilter === "high"
                ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                : "text-slate-400 hover:text-emerald-300"
            }`}
          >
            <TrendingUp className="w-3 h-3 text-emerald-400" />
            <span>⚡ High Yield ({highCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveFilter("moderate")}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
              activeFilter === "moderate"
                ? "bg-sky-500/20 text-sky-300 border border-sky-500/40"
                : "text-slate-400 hover:text-sky-300"
            }`}
          >
            <span>📚 Moderate ({moderateCount})</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default PYQ8020FilterBar;
