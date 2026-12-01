import React from "react";
import { TrendingUp, ChevronDown, ChevronUp, BarChart3, CheckCircle2 } from "lucide-react";
import { ChapterWeightageBreakdown } from "../../types";
import { TierFilterType } from "./types";

interface PYQChapterHeatmapListProps {
  totalChaptersCount: number;
  filteredChapters: ChapterWeightageBreakdown[];
  selectedTierFilter: TierFilterType;
  setSelectedTierFilter: (filter: TierFilterType) => void;
  expandedChapterId: string | null;
  onToggleExpand: (id: string) => void;
}

export const PYQChapterHeatmapList: React.FC<PYQChapterHeatmapListProps> = ({
  totalChaptersCount,
  filteredChapters,
  selectedTierFilter,
  setSelectedTierFilter,
  expandedChapterId,
  onToggleExpand,
}) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div>
          <h3 className="text-base font-black text-slate-900 tracking-tight">
            Chapter-Wise Marking Heatmap ({filteredChapters.length} Chapters)
          </h3>
          <p className="text-xs text-slate-500">
            Sorted by average marks contribution in 10-year board examination history.
          </p>
        </div>

        <div className="flex items-center gap-1.5 bg-slate-200/70 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => setSelectedTierFilter("all")}
            className={`px-3 py-1 rounded-lg text-xs font-bold font-mono transition-all cursor-pointer ${
              selectedTierFilter === "all" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            All ({totalChaptersCount})
          </button>
          <button
            type="button"
            onClick={() => setSelectedTierFilter("tier1")}
            className={`px-3 py-1 rounded-lg text-xs font-bold font-mono transition-all cursor-pointer ${
              selectedTierFilter === "tier1" ? "bg-rose-500 text-white shadow-xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            🔥 Tier 1 Critical (10+M)
          </button>
          <button
            type="button"
            onClick={() => setSelectedTierFilter("tier2")}
            className={`px-3 py-1 rounded-lg text-xs font-bold font-mono transition-all cursor-pointer ${
              selectedTierFilter === "tier2" ? "bg-amber-500 text-slate-950 shadow-xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            ⚡ Tier 2 (6-9M)
          </button>
          <button
            type="button"
            onClick={() => setSelectedTierFilter("tier3")}
            className={`px-3 py-1 rounded-lg text-xs font-bold font-mono transition-all cursor-pointer ${
              selectedTierFilter === "tier3" ? "bg-slate-700 text-white shadow-xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            📚 Tier 3 (2-5M)
          </button>
        </div>
      </div>

      {/* Chapter Heatmap Cards */}
      <div className="space-y-3">
        {filteredChapters.map((chapter) => {
          const isExpanded = expandedChapterId === chapter.id;
          const isTier1 = chapter.weightageTier === "tier1_critical";
          const isTier2 = chapter.weightageTier === "tier2_important";

          return (
            <div
              key={chapter.id}
              className={`rounded-2xl border transition-all overflow-hidden ${
                isTier1 
                  ? "bg-rose-50/30 border-rose-200 hover:border-rose-300" 
                  : isTier2 
                  ? "bg-amber-50/20 border-amber-200/80 hover:border-amber-300" 
                  : "bg-white border-slate-200/80 hover:border-slate-300"
              }`}
            >
              <div
                onClick={() => onToggleExpand(chapter.id)}
                className="p-4 sm:p-5 flex items-center justify-between gap-4 cursor-pointer select-none"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  {/* Score Box */}
                  <div className={`w-14 h-14 rounded-2xl flex flex-col items-center justify-center shrink-0 font-mono shadow-xs border ${
                    isTier1 
                      ? "bg-gradient-to-br from-rose-500 to-rose-600 text-white border-rose-400" 
                      : isTier2 
                      ? "bg-gradient-to-br from-amber-400 to-amber-500 text-slate-950 border-amber-300 font-bold" 
                      : "bg-slate-100 text-slate-800 border-slate-200"
                  }`}>
                    <span className="text-lg font-black leading-none">{chapter.totalAvgMarks}</span>
                    <span className="text-[9px] uppercase tracking-wider font-extrabold opacity-90 mt-0.5">Marks</span>
                  </div>

                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full font-mono ${
                        isTier1 
                          ? "bg-rose-100 text-rose-800" 
                          : isTier2 
                          ? "bg-amber-100 text-amber-800" 
                          : "bg-slate-100 text-slate-700"
                      }`}>
                        {isTier1 ? "🔥 Critical Priority" : isTier2 ? "⚡ High Yield" : "📚 Foundational"}
                      </span>
                      {chapter.unitName && (
                        <span className="text-[10px] text-slate-500 font-mono">
                          Unit: {chapter.unitName}
                        </span>
                      )}
                      <span className="text-[10px] font-bold text-cyan-800 bg-cyan-100/70 px-2 py-0.5 rounded font-mono">
                        {chapter.marksPercentage}% of Exam
                      </span>
                    </div>
                    <h4 className="text-sm sm:text-base font-black text-slate-900 tracking-tight truncate">
                      {chapter.chapterName}
                    </h4>
                    <p className="text-xs text-slate-600 truncate max-w-xl">
                      {chapter.topScoringSubTopics.join(" • ")}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {/* Trend Indicator */}
                  <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200/80 text-slate-700 text-xs font-mono">
                    <TrendingUp className={`w-3.5 h-3.5 ${
                      chapter.tenYearTrend.trendDirection === "rising" ? "text-emerald-600" : "text-cyan-600"
                    }`} />
                    <span className="capitalize font-bold">{chapter.tenYearTrend.trendDirection} Trend</span>
                  </div>

                  <div className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600">
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </div>
              </div>

              {/* Expanded Chapter Section Details */}
              {isExpanded && (
                <div className="px-4 pb-5 sm:px-6 sm:pb-6 pt-2 border-t border-slate-100 space-y-4 bg-white/70">
                  {/* Sections breakdown pills */}
                  <div className="space-y-1.5">
                    <div className="text-[11px] font-bold text-slate-400 uppercase font-mono tracking-wider">
                      Expected Section Distribution:
                    </div>
                    <div className="flex items-center gap-2 flex-wrap text-xs font-mono">
                      <span className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-800 border border-blue-200/60 font-bold">
                        1M MCQs: {chapter.sectionsBreakdown.sectionA_MCQ} Qs
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-teal-50 text-teal-800 border border-teal-200/60 font-bold">
                        2M VSA: {chapter.sectionsBreakdown.sectionB_VSA} Qs
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200/60 font-bold">
                        3M SA: {chapter.sectionsBreakdown.sectionC_SA} Qs
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-purple-50 text-purple-800 border border-purple-200/60 font-bold">
                        5M LA: {chapter.sectionsBreakdown.sectionD_LA} Qs
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200/60 font-bold">
                        4M Case: {chapter.sectionsBreakdown.sectionE_CaseStudy} Qs
                      </span>
                    </div>
                  </div>

                  {/* 10-Year Trend Commentary */}
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs space-y-1">
                    <div className="font-bold text-slate-900 flex items-center gap-1.5 font-mono">
                      <BarChart3 className="w-3.5 h-3.5 text-cyan-600" />
                      <span>10-Year Historical Trend Analysis & Insights:</span>
                    </div>
                    <p className="text-slate-700 leading-relaxed">
                      {chapter.tenYearTrend.trendCommentary}
                    </p>
                    <div className="flex items-center gap-3 text-[11px] font-mono text-slate-500 pt-1">
                      <span>Avg: {chapter.tenYearTrend.avgHistoricalMarks} Marks</span>
                      <span>•</span>
                      <span>Max in Single Year: {chapter.tenYearTrend.highestEverMarksInSingleYear} Marks</span>
                      <span>•</span>
                      <span>Recommended Revision: {chapter.timeAllocationRecommendedMins} Mins</span>
                    </div>
                  </div>

                  {/* High-Scoring Sub Topics */}
                  <div className="space-y-1.5">
                    <div className="text-[11px] font-bold text-slate-400 uppercase font-mono tracking-wider">
                      Top Repeat Sub-Topics in Past 10 Years:
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {chapter.topScoringSubTopics.map((sub, sIdx) => (
                        <div key={sIdx} className="flex items-start gap-2 text-xs text-slate-800 font-medium bg-slate-50 p-2 rounded-lg border border-slate-100">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{sub}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
