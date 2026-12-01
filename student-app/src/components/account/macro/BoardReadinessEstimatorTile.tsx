/**
 * BoardReadinessEstimatorTile.tsx
 * Ultra-clean Board Standing Projection, Predicted Grade Band & Report Card Launcher.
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
  const confidenceMultiplier = typeof dashboardStats?.confidenceScore === "number"
    ? 0.85 + (dashboardStats.confidenceScore / 100) * 0.15
    : 1.0;

  const rawWeightedScore = (
    (dashboardStats?.conceptClarity || 0) * 0.25 +
    (dashboardStats?.theoreticalCore || 0) * 0.2 +
    (dashboardStats?.calculationPrecision || 0) * 0.25 +
    (dashboardStats?.formulaRecall || 0) * 0.15 +
    (dashboardStats?.socraticStamina || 0) * 0.15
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
      ? { band: "A1 (91–100%)", label: "Distinction", color: "text-[#796AEF] bg-[#796AEF]/10 border-[#796AEF]/20" }
      : examReadinessScore >= 80
        ? { band: "A2 (81–90%)", label: "Outstanding", color: "text-emerald-700 bg-emerald-50 border-emerald-200" }
        : examReadinessScore >= 70
          ? { band: "B1 (71–80%)", label: "Solid Merit", color: "text-blue-700 bg-blue-50 border-blue-200" }
          : examReadinessScore >= 60
            ? { band: "B2 (61–70%)", label: "Good Progress", color: "text-amber-700 bg-amber-50 border-amber-200" }
            : { band: "C1 (51–60%)", label: "Needs Revision", color: "text-rose-700 bg-rose-50 border-rose-200" };

  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 shadow-xs space-y-4 text-left">
      {/* 1. Header Bar: Curriculum & Telemetry Meta */}
      <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-[#796AEF]/10 border border-[#796AEF]/20 text-[#796AEF] flex items-center justify-center shrink-0">
            <Award className="w-4 h-4 text-[#796AEF]" />
          </div>
          <div>
            <h4 className="text-xs sm:text-sm font-bold text-slate-900 tracking-tight font-sans">
              Board Standing Projection
            </h4>
            <div className="flex items-center gap-1.5 text-[10.5px] text-slate-400 font-medium">
              <span>{grade ? `Class ${grade}` : "Class 10"}</span>
              <span>•</span>
              <span>{board || "CBSE"}</span>
            </div>
          </div>
        </div>

        {dashboardStats?.isRealTelemetry ? (
          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200/80 shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Live Telemetry • {dashboardStats.totalQuestionsAnalyzed || 0} Questions
          </span>
        ) : (
          <span className="text-[10px] font-mono font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-full border border-slate-200 shadow-2xs">
            📊 Benchmark Calibration
          </span>
        )}
      </div>

      {/* 2. Three Metric Cards: Predicted Grade, Nationwide Cohort & Confidence */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Predicted Grade Band */}
        <div className="bg-slate-50/80 border border-slate-200/70 p-3 rounded-xl flex sm:flex-col justify-between items-center sm:items-start gap-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Predicted Band
          </span>
          <div className="text-right sm:text-left">
            <div className="text-sm sm:text-base font-black text-slate-900 font-sans tracking-tight">
              {gradeBand.band}
            </div>
            <span className={`inline-block text-[10px] font-bold px-1.5 py-0.5 rounded border mt-0.5 ${gradeBand.color}`}>
              {gradeBand.label}
            </span>
          </div>
        </div>

        {/* Cohort Standing */}
        <div className="bg-slate-50/80 border border-slate-200/70 p-3 rounded-xl flex sm:flex-col justify-between items-center sm:items-start gap-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Cohort Percentile
          </span>
          <div className="text-right sm:text-left">
            <div className="text-sm sm:text-base font-black text-emerald-700 font-sans tracking-tight">
              Top {projectedPercentile}%
            </div>
            <span className="text-[10px] text-slate-500 font-medium block mt-0.5">
              Nationwide ranking
            </span>
          </div>
        </div>

        {/* Confidence Calibration */}
        <div className="bg-slate-50/80 border border-slate-200/70 p-3 rounded-xl flex sm:flex-col justify-between items-center sm:items-start gap-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Confidence Index
          </span>
          <div className="text-right sm:text-left">
            <div className="text-sm sm:text-base font-black text-[#796AEF] font-sans tracking-tight">
              {typeof dashboardStats?.confidenceScore === "number" ? `${dashboardStats.confidenceScore}%` : "85%"}
            </div>
            <span className="text-[10px] text-slate-500 font-medium block mt-0.5">
              Telemetry fidelity
            </span>
          </div>
        </div>
      </div>

      {/* 3. Action Hub */}
      <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
        <p className="text-[11px] text-slate-400 font-medium hidden md:block">
          Official report card generation & AI counselor strategy call available.
        </p>

        <div className="flex flex-col sm:flex-row items-stretch gap-2 shrink-0 w-full sm:w-auto">
          {onOpenReportCard && (
            <button
              type="button"
              onClick={onOpenReportCard}
              className="min-h-[44px] px-4 py-2.5 bg-[#796AEF] hover:bg-[#6857DE] active:scale-[0.98] text-white rounded-xl text-xs font-bold font-sans transition-all flex items-center justify-center gap-2 cursor-pointer shadow-2xs"
            >
              <FileText className="w-4 h-4" />
              <span>Generate Report Card 🎓</span>
            </button>
          )}
          {onOpenKiaraVoice && (
            <button
              type="button"
              onClick={onOpenKiaraVoice}
              className="min-h-[44px] px-4 py-2.5 bg-white hover:bg-slate-50 active:scale-[0.98] text-slate-700 hover:text-slate-900 rounded-xl text-xs font-semibold font-sans transition-all flex items-center justify-center gap-2 cursor-pointer border border-slate-200/80 shadow-2xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Kiara Strategy Call 🎙️</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
