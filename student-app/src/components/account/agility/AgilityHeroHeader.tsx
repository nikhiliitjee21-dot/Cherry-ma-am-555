/**
 * AgilityHeroHeader.tsx
 * Ultra-clean Cognitive Agility & Fatigue Hero Banner with 4 Executive Metrics.
 */
import React from "react";
import { Gauge, Zap, Flame, Clock, Target, Activity } from "lucide-react";
import { StaminaAnalyticsData } from "./agilityTypes";

interface AgilityHeroHeaderProps {
  studentName?: string;
  isEnglish: boolean;
  staminaAnalyticsData: StaminaAnalyticsData;
}

export const AgilityHeroHeader: React.FC<AgilityHeroHeaderProps> = ({
  studentName,
  staminaAnalyticsData,
}) => {
  const agilityScore = staminaAnalyticsData?.agilityScore || 0;
  const flowCount = staminaAnalyticsData?.flowCount || 0;
  const overthinkCount = staminaAnalyticsData?.overthinkCount || 0;
  const projectedScore = staminaAnalyticsData?.projectedRawScore || 0;
  const margin = staminaAnalyticsData?.confidenceMargin || 5;
  const isReal = staminaAnalyticsData?.isRealTelemetry;
  const questionsCount = staminaAnalyticsData?.totalQuestionsAnalyzed || 0;

  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-3.5 sm:p-5 text-slate-900 shadow-xs relative overflow-hidden space-y-3.5 text-left">
      {/* 1. Header Bar: Compact Typography & Real-time Status */}
      <div className="flex items-center justify-between flex-wrap gap-2 pb-2.5 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-[#796AEF]/10 border border-[#796AEF]/20 text-[#796AEF] flex items-center justify-center shrink-0">
            <Gauge className="w-4 h-4 text-[#796AEF]" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight font-sans">
              {studentName
                ? `${studentName}'s Agility & Fatigue Curve`
                : "Cognitive Agility & Fatigue Curve"}
            </h3>
            <div className="flex items-center gap-1.5 text-[10.5px] text-slate-400 font-medium">
              <span>Speed-Accuracy Balance</span>
              <span>•</span>
              <span>Benchmark: &lt;45s/Q</span>
            </div>
          </div>
        </div>

        {isReal ? (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/80 shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <Activity className="w-3 h-3 text-emerald-600" />
            <span>Live Telemetry • {questionsCount} Questions</span>
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-slate-100 text-slate-600 border border-slate-200 shadow-2xs">
            Benchmark Calibration
          </span>
        )}
      </div>

      {/* 2. 4 Summary Metric Chips: 2x2 Grid on Mobile, 4x1 on Desktop */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
        {/* Card 1: Mental Agility */}
        <div className="bg-[#796AEF]/5 border border-[#796AEF]/20 rounded-xl p-2.5 sm:p-3 text-left flex flex-col justify-between">
          <div className="flex items-center justify-between text-[#796AEF]">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#796AEF]">
              Mental Agility
            </span>
            <Zap className="w-3.5 h-3.5 text-[#796AEF]" />
          </div>
          <div className="flex items-baseline gap-1 my-1">
            <span className="text-xl sm:text-2xl font-black text-[#796AEF] font-sans tracking-tight">
              {agilityScore}
            </span>
            <span className="text-[10px] text-slate-400 font-medium">/ 100</span>
          </div>
          <span className="text-[10px] text-slate-500 font-medium truncate">
            Solution Speed
          </span>
        </div>

        {/* Card 2: Flow State (Q1) */}
        <div className="bg-emerald-50/50 border border-emerald-200/70 rounded-xl p-2.5 sm:p-3 text-left flex flex-col justify-between">
          <div className="flex items-center justify-between text-emerald-600">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
              Flow State (Q1)
            </span>
            <Flame className="w-3.5 h-3.5 text-emerald-600" />
          </div>
          <div className="flex items-baseline gap-1 my-1">
            <span className="text-xl sm:text-2xl font-black text-emerald-700 font-sans tracking-tight">
              {flowCount}
            </span>
            <span className="text-[10px] text-emerald-600/80 font-medium">topics</span>
          </div>
          <span className="text-[10px] text-emerald-700/90 font-medium truncate">
            &lt;45s &amp; &gt;75% Accuracy
          </span>
        </div>

        {/* Card 3: Overthinking (Q2) */}
        <div className="bg-sky-50/50 border border-sky-200/70 rounded-xl p-2.5 sm:p-3 text-left flex flex-col justify-between">
          <div className="flex items-center justify-between text-sky-600">
            <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700">
              Overthinking (Q2)
            </span>
            <Clock className="w-3.5 h-3.5 text-sky-600" />
          </div>
          <div className="flex items-baseline gap-1 my-1">
            <span className="text-xl sm:text-2xl font-black text-sky-700 font-sans tracking-tight">
              {overthinkCount}
            </span>
            <span className="text-[10px] text-sky-600/80 font-medium">topics</span>
          </div>
          <span className="text-[10px] text-sky-700/90 font-medium truncate">
            Accurate but Pacing Lag
          </span>
        </div>

        {/* Card 4: Projected Score */}
        <div className="bg-slate-50/80 border border-slate-200/70 rounded-xl p-2.5 sm:p-3 text-left flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-700">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-800">
              Projected Score
            </span>
            <Target className="w-3.5 h-3.5 text-slate-600" />
          </div>
          <div className="flex items-baseline gap-1 my-1">
            <span className="text-xl sm:text-2xl font-black text-slate-900 font-sans tracking-tight">
              {projectedScore}%
            </span>
          </div>
          <span className="text-[10px] text-slate-500 font-medium truncate">
            ±{margin}% Exam Margin
          </span>
        </div>
      </div>
    </div>
  );
};
