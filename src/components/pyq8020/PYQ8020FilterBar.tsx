import React from "react";
import { Flame, TrendingUp, RefreshCw } from "lucide-react";
import { PYQ8020FilterType } from "./types";

interface PYQ8020FilterBarProps {
  activeFilter: PYQ8020FilterType;
  setActiveFilter: (filter: PYQ8020FilterType) => void;
  allTopicsCount: number;
  guaranteedCount: number;
  highCount: number;
  moderateCount: number;
  onRefreshOrReanalyze?: () => void;
}

export const PYQ8020FilterBar: React.FC<PYQ8020FilterBarProps> = ({
  activeFilter,
  setActiveFilter,
  allTopicsCount,
  guaranteedCount,
  highCount,
  moderateCount,
  onRefreshOrReanalyze,
}) => {
  return (
    <div className="flex items-center justify-between gap-2 flex-wrap pb-1 border-b border-slate-800">
      <div className="flex items-center gap-1.5 p-1 bg-slate-800/80 rounded-xl border border-slate-700/60">
        <button
          onClick={() => setActiveFilter("all")}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
            activeFilter === "all"
              ? "bg-slate-700 text-white shadow-sm"
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          All Topics ({allTopicsCount})
        </button>
        <button
          onClick={() => setActiveFilter("guaranteed")}
          className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
            activeFilter === "guaranteed"
              ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
              : "text-slate-400 hover:text-amber-300"
          }`}
        >
          <Flame className="w-3.5 h-3.5 text-amber-400" />
          <span>🔥 Guaranteed ({guaranteedCount})</span>
        </button>
        <button
          onClick={() => setActiveFilter("high")}
          className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
            activeFilter === "high"
              ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
              : "text-slate-400 hover:text-emerald-300"
          }`}
        >
          <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
          <span>⚡ High Yield ({highCount})</span>
        </button>
        <button
          onClick={() => setActiveFilter("moderate")}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
            activeFilter === "moderate"
              ? "bg-sky-500/20 text-sky-300 border border-sky-500/40"
              : "text-slate-400 hover:text-sky-300"
          }`}
        >
          <span>📚 Moderate ({moderateCount})</span>
        </button>
      </div>

      {onRefreshOrReanalyze && (
        <button
          onClick={onRefreshOrReanalyze}
          className="flex items-center gap-1 text-xs text-slate-400 hover:text-white px-2.5 py-1.5 rounded-lg bg-slate-800/60 hover:bg-slate-800 transition-all border border-slate-700/50 cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Re-Analyze</span>
        </button>
      )}
    </div>
  );
};
