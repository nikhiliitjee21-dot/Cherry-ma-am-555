/**
 * StrengthsAndGrowthTiles.tsx
 * Ultra-clean Conceptual Strengths & Priority Growth Focus Areas.
 */
import React from "react";
import { CheckCircle2, Target, Sparkles, Zap } from "lucide-react";

interface StrengthsAndGrowthTilesProps {
  dashboardStats: any;
}

export const StrengthsAndGrowthTiles: React.FC<StrengthsAndGrowthTilesProps> = ({
  dashboardStats
}) => {
  const strengths = dashboardStats?.strengths || [];
  const growths = dashboardStats?.growths || [];

  return (
    <>
      {/* TILE 4: Conceptual Strengths (Mastery Highlights) */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col justify-between space-y-3.5 text-left">
        <div className="space-y-3">
          {/* Header */}
          <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-emerald-50 border border-emerald-200/70 text-emerald-600 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-slate-900 tracking-tight font-sans">
                  Verified Strengths
                </h4>
                <p className="text-[10px] sm:text-[10.5px] text-slate-400 font-medium">
                  High-accuracy conceptual topics
                </p>
              </div>
            </div>
            <span className="text-[10px] font-mono font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/70 px-2 py-0.5 rounded-full shadow-2xs">
              {strengths.length} Mastered
            </span>
          </div>

          {/* Clean Vertical Topic List */}
          {strengths.length === 0 ? (
            <div className="py-6 text-center text-xs text-slate-400 font-medium">
              Complete classroom quizzes to verify your mastery topics.
            </div>
          ) : (
            <div className="space-y-2">
              {strengths.slice(0, 4).map((str: any, idx: number) => (
                <div
                  key={idx}
                  className="bg-slate-50/80 border border-slate-200/70 p-2.5 rounded-xl flex items-center justify-between gap-2.5 hover:border-emerald-300 transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-5 h-5 rounded-md bg-emerald-100/70 text-emerald-700 text-[11px] font-black flex items-center justify-center shrink-0">
                      ✓
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-800 truncate">
                        {str.concept}
                      </p>
                      <span className="text-[9.5px] font-bold text-emerald-700 uppercase tracking-wider block truncate">
                        {str.category}
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-100/60 px-1.5 py-0.5 rounded shrink-0">
                    100%
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Crisp Footer Note */}
        <div className="text-[10.5px] text-emerald-800 font-semibold bg-emerald-50/70 px-3 py-2 rounded-xl border border-emerald-200/60 flex items-center gap-1.5 justify-center">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
          <span>Ready for board-level mock tests</span>
        </div>
      </div>

      {/* TILE 5: Priority Growth Areas */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col justify-between space-y-3.5 text-left">
        <div className="space-y-3">
          {/* Header */}
          <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-amber-50 border border-amber-200/70 text-amber-600 flex items-center justify-center shrink-0">
                <Target className="w-4 h-4 text-amber-600" />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-slate-900 tracking-tight font-sans">
                  Mastery Focus Areas
                </h4>
                <p className="text-[10px] sm:text-[10.5px] text-slate-400 font-medium">
                  High-yield revision targets
                </p>
              </div>
            </div>
            <span className="text-[10px] font-mono font-bold bg-amber-50 text-amber-800 border border-amber-200/70 px-2 py-0.5 rounded-full shadow-2xs">
              {growths.length} Action Items
            </span>
          </div>

          {/* Clean Vertical Topic List with 1-Line Explanation */}
          {growths.length === 0 ? (
            <div className="py-6 text-center text-xs text-slate-400 font-medium">
              No critical weak spots detected. Keep practicing consistently!
            </div>
          ) : (
            <div className="space-y-2">
              {growths.slice(0, 3).map((g: any, idx: number) => (
                <div
                  key={idx}
                  className="bg-slate-50/80 border border-slate-200/70 p-2.5 rounded-xl space-y-1.5 hover:border-amber-300 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-5 h-5 rounded-md bg-amber-100/80 text-amber-800 text-[11px] font-black flex items-center justify-center shrink-0">
                        !
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-800 truncate">
                          {g.concept}
                        </p>
                        <span className="text-[9.5px] font-bold text-amber-700 uppercase tracking-wider block truncate">
                          {g.category}
                        </span>
                      </div>
                    </div>
                    <span className="text-[9.5px] font-bold text-amber-800 bg-amber-100/70 px-1.5 py-0.5 rounded shrink-0">
                      Priority
                    </span>
                  </div>
                  {g.explanation && (
                    <p className="text-[11px] text-slate-600 font-medium bg-white p-2 rounded-lg border border-slate-200/60 leading-snug line-clamp-2">
                      {g.explanation}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Crisp Footer Note */}
        <div className="text-[10.5px] text-amber-900 font-semibold bg-amber-50/70 px-3 py-2 rounded-xl border border-amber-200/60 flex items-center gap-1.5 justify-center">
          <Zap className="w-3.5 h-3.5 text-amber-600 shrink-0" />
          <span>Reviewing these adds quick score gains</span>
        </div>
      </div>
    </>
  );
};
