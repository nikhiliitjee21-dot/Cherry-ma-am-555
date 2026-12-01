import React from "react";
import { TrendingUp, Award, Zap, Clock } from "lucide-react";
import { ChapterRoiItem } from "../../types";

interface PYQ8020ChapterRoiCardProps {
  ranking?: ChapterRoiItem[];
}

export const PYQ8020ChapterRoiCard: React.FC<PYQ8020ChapterRoiCardProps> = ({ ranking = [] }) => {
  if (!ranking || ranking.length === 0) {
    return (
      <div className="p-6 rounded-2xl bg-slate-800/40 border border-slate-700/60 text-center text-slate-400 text-xs">
        No chapter ROI ranking available for this syllabus.
      </div>
    );
  }

  // Sort by High ROI -> Medium ROI -> Low ROI
  const tierOrder: Record<string, number> = {
    high_roi: 1,
    medium_roi: 2,
    low_roi: 3,
  };

  const sortedRanking = [...ranking].sort((a, b) => {
    const orderA = tierOrder[a.roiTier] || 4;
    const orderB = tierOrder[b.roiTier] || 4;
    if (orderA !== orderB) return orderA - orderB;
    return (b.marksPotential || 0) - (a.marksPotential || 0);
  });

  return (
    <div className="space-y-4 animate-fadeIn">
      {/* Executive Strategy Banner */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-slate-900 to-indigo-950/40 border border-emerald-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-left">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400">
              <TrendingUp className="w-4 h-4" />
            </span>
            <h4 className="text-sm font-bold text-white tracking-wide">
              Chapter-wise Return on Investment (ROI) Priority
            </h4>
          </div>
          <p className="text-xs text-slate-300">
            Study chapters ranked from <strong>Highest Marks / Lowest Effort</strong> first to lock in maximum marks in minimum preparation hours.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 border border-emerald-500/30 text-[11px] font-mono font-bold text-emerald-300">
            {ranking.filter((r) => r.roiTier === "high_roi").length} High-ROI Chapters
          </span>
        </div>
      </div>

      {/* Chapters ROI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {sortedRanking.map((item, idx) => {
          const isHigh = item.roiTier === "high_roi";
          const isMedium = item.roiTier === "medium_roi";

          const cardBorder = isHigh
            ? "border-emerald-500/40 bg-emerald-950/20 hover:border-emerald-400/60"
            : isMedium
            ? "border-amber-500/30 bg-amber-950/15 hover:border-amber-400/50"
            : "border-slate-700/60 bg-slate-800/30 hover:border-slate-600";

          const badgeClass = isHigh
            ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
            : isMedium
            ? "bg-amber-500/20 text-amber-300 border-amber-500/40"
            : "bg-slate-700/50 text-slate-300 border-slate-600";

          return (
            <div
              key={`roi-chap-${idx}`}
              className={`p-4 rounded-2xl border transition-all space-y-2.5 text-left ${cardBorder}`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold text-slate-400">
                      #{idx + 1}
                    </span>
                    <h5 className="text-sm font-bold text-slate-100 leading-snug">
                      {item.chapterName}
                    </h5>
                  </div>
                </div>

                <span
                  className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border shrink-0 ${badgeClass}`}
                >
                  {isHigh ? "🔥 High ROI" : isMedium ? "⚡ Medium ROI" : "⏳ Low ROI"}
                </span>
              </div>

              {/* Marks & Effort Badges */}
              <div className="flex items-center gap-2 flex-wrap text-[11px]">
                <span className="flex items-center gap-1 font-mono font-semibold text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded-md border border-amber-500/20">
                  <Award className="w-3 h-3" />
                  <span>~{item.marksPotential} Marks Potential</span>
                </span>
                <span className="flex items-center gap-1 font-mono text-slate-300 bg-slate-800/60 px-2 py-0.5 rounded-md border border-slate-700">
                  <Clock className="w-3 h-3 text-slate-400" />
                  <span>Effort: <strong>{item.effortLevel}</strong></span>
                </span>
              </div>

              {/* Rationale Note */}
              <p className="text-xs text-slate-300 leading-relaxed font-sans bg-slate-900/60 p-2.5 rounded-xl border border-slate-800/80">
                {item.reasoning}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PYQ8020ChapterRoiCard;
