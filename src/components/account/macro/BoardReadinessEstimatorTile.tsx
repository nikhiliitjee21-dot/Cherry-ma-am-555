/**
 * BoardReadinessEstimatorTile.tsx
 * Target Board Exam Readiness Index, Predicted Grade Band & Action Triggers.
 */
import React from "react";
import { FileText, Sparkles, Award } from "lucide-react";

export interface BoardReadinessEstimatorTileProps {
  dashboardStats: any;
  grade: string | number;
  board?: string;
  onOpenReportCard?: () => void;
  onOpenKiaraVoice?: () => void;
}

export const BoardReadinessEstimatorTile: React.FC<BoardReadinessEstimatorTileProps> = ({
  dashboardStats,
  grade,
  board = "CBSE",
  onOpenReportCard,
  onOpenKiaraVoice,
}) => {
  // Confidence meter adjustment factor (if guess rate is high, calibrate readiness margin)
  const confidenceMultiplier = typeof dashboardStats.confidenceScore === "number"
    ? 0.85 + (dashboardStats.confidenceScore / 100) * 0.15
    : 1.0;

  const rawWeightedScore = (
    dashboardStats.conceptClarity * 0.25 +
    dashboardStats.theoreticalCore * 0.2 +
    dashboardStats.calculationPrecision * 0.25 +
    dashboardStats.formulaRecall * 0.15 +
    dashboardStats.socraticStamina * 0.15
  );

  const examReadinessScore = Math.min(
    100,
    Math.max(
      10,
      Math.round(rawWeightedScore * confidenceMultiplier),
    ),
  );

  const projectedPercentile = Math.min(
    99.4,
    Math.max(50.0, 75 + (examReadinessScore - 50) * 0.45),
  ).toFixed(1);

  const gradeBand =
    examReadinessScore >= 90
      ? "A1 (91–100%) · Distinction"
      : examReadinessScore >= 80
        ? "A2 (81–90%) · Outstanding"
        : examReadinessScore >= 70
          ? "B1 (71–80%) · Solid Merit"
          : examReadinessScore >= 60
            ? "B2 (61–70%) · Good Progress"
            : "C1 (51–60%) · Needs Reinforcement";

  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 text-slate-800 shadow-xs relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-5 text-left">
      <div className="space-y-2.5 max-w-xl z-10 w-full">
        {/* Unboxed Metadata Header - Zero Pill Rule */}
        <div className="flex items-center gap-2 flex-wrap text-xs text-slate-500 font-medium">
          <span className="flex items-center gap-1.5 font-bold text-[#796AEF]">
            <Award className="w-3.5 h-3.5" />
            <span>Board Readiness Index</span>
          </span>
          <span aria-hidden="true">·</span>
          <span>Curriculum: {grade || "Class 10"}</span>
          <span aria-hidden="true">·</span>
          <span>{board || "CBSE"}</span>
          {dashboardStats.isRealTelemetry ? (
            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200 shadow-2xs ml-auto sm:ml-0">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Live Telemetry • {dashboardStats.totalQuestionsAnalyzed || 0} Questions
            </span>
          ) : (
            <span className="text-[10px] font-mono text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200 shadow-2xs ml-auto sm:ml-0">
              📊 Benchmark Estimate
            </span>
          )}
        </div>

        <div className="flex items-baseline gap-2">
          <h3 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight font-sans">
            Target Board Exam Readiness
          </h3>
          <span className="text-base font-bold text-[#796AEF] font-sans">
            {examReadinessScore}%
          </span>
          {typeof dashboardStats.confidenceScore === "number" && (
            <span className="text-[11px] font-mono font-semibold text-slate-500">
              ({dashboardStats.confidenceScore}% Confidence Index)
            </span>
          )}
        </div>

        <p className="text-xs text-slate-600 font-medium leading-relaxed">
          Predicted Band: <strong className="text-slate-900 font-semibold">{gradeBand}</strong> · Estimated Percentile: <strong className="text-emerald-700 font-semibold">Top {projectedPercentile}%</strong> nationwide.
        </p>

        {/* Minimalist Progress Meter */}
        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden border border-slate-200/60">
          <div
            className="h-full bg-[#796AEF] rounded-full transition-all duration-500"
            style={{ width: `${examReadinessScore}%` }}
          />
        </div>
      </div>

      {/* Action Buttons with 44px min-touch hitboxes */}
      <div className="flex flex-col sm:flex-row md:flex-col gap-2 shrink-0 z-10 w-full md:w-auto">
        {onOpenReportCard && (
          <button
            type="button"
            onClick={onOpenReportCard}
            className="min-h-[44px] px-4 py-2.5 bg-[#796AEF] hover:bg-[#6858e0] active:scale-[0.98] text-white rounded-xl text-xs font-bold font-sans transition-all flex items-center justify-center gap-2 cursor-pointer shadow-2xs"
          >
            <FileText className="w-4 h-4" />
            <span>Generate Report Card 🎓</span>
          </button>
        )}
        {onOpenKiaraVoice && (
          <button
            type="button"
            onClick={onOpenKiaraVoice}
            className="min-h-[44px] px-4 py-2.5 bg-slate-50 hover:bg-slate-100 active:scale-[0.98] text-slate-700 hover:text-slate-900 rounded-xl text-xs font-semibold font-sans transition-all flex items-center justify-center gap-2 cursor-pointer border border-slate-200/80 shadow-2xs"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Kiara Strategy Call 🎙️</span>
          </button>
        )}
      </div>
    </div>
  );
};
