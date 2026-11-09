/**
 * AgilityHeroHeader.tsx
 * Hero banner and 4 executive stamina & agility metrics.
 */
import React from "react";
import { Gauge } from "lucide-react";
import { StaminaAnalyticsData } from "./agilityTypes";

interface AgilityHeroHeaderProps {
  studentName?: string;
  isEnglish: boolean;
  staminaAnalyticsData: StaminaAnalyticsData;
}

export const AgilityHeroHeader: React.FC<AgilityHeroHeaderProps> = ({
  studentName,
  isEnglish,
  staminaAnalyticsData,
}) => {
  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 text-slate-900 shadow-xs relative overflow-hidden space-y-4 text-left">
      {/* Top Info Header - Unboxed Typographic Hierarchy */}
      <div className="space-y-1">
        <div className="flex items-center gap-2 flex-wrap text-xs text-slate-500 font-medium">
          <span className="flex items-center gap-1.5 font-bold text-[#796AEF]">
            <Gauge className="w-3.5 h-3.5" />
            <span>Speed-Accuracy &amp; Stamina Engine</span>
          </span>
          <span aria-hidden="true">·</span>
          <span>Benchmark: &lt;45s Latency</span>
          <span aria-hidden="true">·</span>
          <span>Cognitive Fatigue Tracker</span>
        </div>
        <h3 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight font-sans">
          {studentName
            ? `${studentName}'s Socratic Agility & Fatigue Curve`
            : "Socratic Agility & Fatigue Curve"}
        </h3>
        <p className="text-xs text-slate-500 font-medium leading-relaxed max-w-2xl">
          Correlates response latency against conceptual precision to eliminate test anxiety, over-calculation, and cognitive fatigue.
        </p>
      </div>

      {/* 4 Summary Metrics - 2x2 Grid on Mobile, 4x1 on Desktop */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2 border-t border-slate-100">
        <div className="bg-slate-50/70 border border-slate-200/70 rounded-xl p-3 text-left">
          <span className="text-[11px] font-medium text-slate-500 block">
            {isEnglish ? "Mental Agility" : "मानसिक गति"}
          </span>
          <div className="flex items-baseline gap-1 my-1">
            <span className="text-2xl font-bold text-slate-900 font-sans tracking-tight">
              {staminaAnalyticsData.agilityScore}
            </span>
            <span className="text-[11px] text-slate-400 font-medium">/ 100</span>
          </div>
          <span className="text-[11px] text-slate-500 font-medium block">
            {isEnglish ? "Solution Speed" : "विचार व हल गति"}
          </span>
        </div>

        <div className="bg-emerald-50/40 border border-emerald-200/60 rounded-xl p-3 text-left">
          <span className="text-[11px] font-medium text-emerald-700 block">
            {isEnglish ? "Flow State (Q1)" : "फ़्लो स्टेट (Q1)"}
          </span>
          <div className="flex items-baseline gap-1 my-1">
            <span className="text-2xl font-bold text-emerald-700 font-sans tracking-tight">
              {staminaAnalyticsData.flowCount}
            </span>
            <span className="text-[11px] text-emerald-500 font-medium">topics</span>
          </div>
          <span className="text-[11px] text-emerald-700 font-medium block">
            {isEnglish ? "&lt;45s &amp; &gt;75% Accuracy" : "&lt;45s व &gt;75% सटीकता"}
          </span>
        </div>

        <div className="bg-sky-50/40 border border-sky-200/60 rounded-xl p-3 text-left">
          <span className="text-[11px] font-medium text-sky-800 block">
            {isEnglish ? "Overthinking (Q2)" : "अति-विचार (Q2)"}
          </span>
          <div className="flex items-baseline gap-1 my-1">
            <span className="text-2xl font-bold text-sky-800 font-sans tracking-tight">
              {staminaAnalyticsData.overthinkCount}
            </span>
            <span className="text-[11px] text-sky-500 font-medium">topics</span>
          </div>
          <span className="text-[11px] text-sky-800 font-medium block">
            {isEnglish ? "Slow but Correct" : "धीमा पर सही हल"}
          </span>
        </div>

        <div className="bg-indigo-50/40 border border-indigo-200/60 rounded-xl p-3 text-left">
          <span className="text-[11px] font-medium text-[#796AEF] block">
            {isEnglish ? "Projected Score" : "अनुमानित स्कोर"}
          </span>
          <div className="flex items-baseline gap-1 my-1">
            <span className="text-2xl font-bold text-[#796AEF] font-sans tracking-tight">
              {staminaAnalyticsData.projectedRawScore}%
            </span>
          </div>
          <span className="text-[11px] text-[#796AEF] font-medium block">
            {isEnglish
              ? `±${staminaAnalyticsData.confidenceMargin}% Exam Margin`
              : `±${staminaAnalyticsData.confidenceMargin}% परीक्षा दायरा`}
          </span>
        </div>
      </div>
    </div>
  );
};
