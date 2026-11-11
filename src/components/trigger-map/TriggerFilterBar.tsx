import React from "react";
import { Filter, CheckCircle2, LayoutGrid, Zap } from "lucide-react";
import { TriggerViewMode } from "./types";

interface TriggerFilterBarProps {
  categories: string[];
  activeCategory: string;
  onSelectCategory: (cat: string) => void;
  chapters: string[];
  selectedChapter: string;
  onSelectChapter: (ch: string) => void;
  totalCount: number;
  filteredCount: number;
  masteredCount: number;
  viewMode: TriggerViewMode;
  onViewModeChange: (mode: TriggerViewMode) => void;
}

export const TriggerFilterBar: React.FC<TriggerFilterBarProps> = ({
  categories,
  activeCategory,
  onSelectCategory,
  chapters,
  selectedChapter,
  onSelectChapter,
  totalCount,
  filteredCount,
  masteredCount,
  viewMode,
  onViewModeChange,
}) => {
  const percentMastered = totalCount > 0 ? Math.round((masteredCount / totalCount) * 100) : 0;

  return (
    <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
      {/* Category Pills & Chapter Dropdown */}
      <div className="flex flex-wrap items-center gap-2">
        {/* View Mode Toggle */}
        <div className="flex items-center bg-slate-800/90 rounded-lg p-0.5 border border-slate-700/80 mr-2">
          <button
            onClick={() => onViewModeChange("table")}
            className={`px-2.5 py-1 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
              viewMode === "table"
                ? "bg-amber-500 text-slate-950 shadow-sm"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>4-Col Table</span>
          </button>
          <button
            onClick={() => onViewModeChange("drill")}
            className={`px-2.5 py-1 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
              viewMode === "drill"
                ? "bg-amber-500 text-slate-950 shadow-sm"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Flash Drill</span>
          </button>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-slate-400 mr-1 font-medium">
          <Filter className="w-3.5 h-3.5 text-amber-400" />
          <span>Filter:</span>
        </div>

        {/* All Pill */}
        <button
          onClick={() => onSelectCategory("all")}
          className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
            activeCategory === "all"
              ? "bg-amber-500 text-slate-950 shadow-sm"
              : "bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700/60"
          }`}
        >
          All Domains ({totalCount})
        </button>

        {/* Category Pills */}
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onSelectCategory(cat)}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
              activeCategory === cat
                ? "bg-amber-500/20 text-amber-300 border border-amber-500/50"
                : "bg-slate-800/80 hover:bg-slate-700 text-slate-400 border border-slate-700/50"
            }`}
          >
            {cat}
          </button>
        ))}

        {/* Chapter Select Dropdown */}
        {chapters.length > 0 && (
          <select
            value={selectedChapter}
            onChange={(e) => onSelectChapter(e.target.value)}
            className="px-2.5 py-1 rounded-lg bg-slate-800 text-xs text-slate-200 border border-slate-700 focus:outline-none focus:border-amber-400 cursor-pointer ml-1"
          >
            <option value="all">All Chapters</option>
            {chapters.map((ch) => (
              <option key={ch} value={ch}>
                {ch}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* Mastery Progress Indicator */}
      <div className="flex items-center gap-3 shrink-0 self-end md:self-auto">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{masteredCount}/{totalCount} Memorized</span>
        </div>
        <div className="w-24 h-2 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
          <div
            className="h-full bg-emerald-500 transition-all duration-300 rounded-full"
            style={{ width: `${percentMastered}%` }}
          />
        </div>
        <span className="text-[11px] font-bold text-slate-400">{percentMastered}%</span>
      </div>
    </div>
  );
};
