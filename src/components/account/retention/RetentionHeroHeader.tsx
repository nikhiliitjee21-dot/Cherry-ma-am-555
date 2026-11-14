/**
 * RetentionHeroHeader.tsx
 * Spaced Repetition engine hero banner with Leitner algorithm indicators and 4 summary metrics.
 */
import React from "react";
import { Brain, Activity } from "lucide-react";
import { RetentionEngineData } from "./retentionTypes";

interface RetentionHeroHeaderProps {
  studentName?: string;
  isEnglish: boolean;
  retentionEngineData: RetentionEngineData;
}

export const RetentionHeroHeader: React.FC<RetentionHeroHeaderProps> = ({
  studentName,
  isEnglish,
  retentionEngineData,
}) => {
  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 text-slate-900 shadow-xs relative overflow-hidden space-y-4 text-left">
      {/* Top Info Header - Unboxed Typographic Hierarchy */}
      <div className="space-y-1">
        <div className="flex items-center justify-between gap-2 flex-wrap text-xs text-slate-500 font-medium">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="flex items-center gap-1.5 font-bold text-[#796AEF]">
              <Brain className="w-3.5 h-3.5" />
              <span>Spaced Repetition Engine</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>Ebbinghaus Curve R = e^(-t/S)</span>
            <span aria-hidden="true">·</span>
            <span>5-Interval Schedule</span>
          </div>

          {retentionEngineData.isRealTelemetry ? (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/80 shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <Activity className="w-3 h-3 text-emerald-600" />
              <span>
                {isEnglish
                  ? `Live Telemetry • ${retentionEngineData.trackedQuestionsCount || 0} Questions Tracked`
                  : `लाइव टेलीमेट्री • ${retentionEngineData.trackedQuestionsCount || 0} प्रश्न ट्रैक किए गए`}
              </span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10.5px] font-medium bg-slate-100 text-slate-600 border border-slate-200">
              <span>{isEnglish ? "Curriculum Baseline Mode" : "पाठ्यक्रम बेसलाइन मोड"}</span>
            </span>
          )}
        </div>

        <h3 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight font-sans">
          {studentName
            ? `${studentName}'s Memory Decay & Revision Radar`
            : "Memory Decay & Spaced Revision Radar"}
        </h3>
        <p className="text-xs text-slate-500 font-medium leading-relaxed max-w-2xl">
          {isEnglish
            ? "Scientifically schedules chalkboard flashcard reviews at Day 1, 3, 7, 14, and 30 intervals to reset memory decay back to 100%."
            : "विस्मृति को 100% पर रीसेट करने के लिए 1, 3, 7, 14, और 30 दिन के अंतराल पर वैज्ञानिक रूप से ब्लैकबोर्ड फ्लैशकार्ड रिवीज़न निर्धारित करता है।"}
        </p>
      </div>

      {/* 4 Summary Metrics - 2x2 Grid on Mobile, 4x1 on Desktop */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2 border-t border-slate-100">
        <div className="bg-slate-50/70 border border-slate-200/70 rounded-xl p-3 text-left">
          <span className="text-[11px] font-medium text-slate-500 block">
            {isEnglish ? "Avg Retention" : "औसत याददाश्त"}
          </span>
          <div className="flex items-baseline gap-1 my-1">
            <span className="text-2xl font-bold text-slate-900 font-sans tracking-tight">
              {retentionEngineData.avgRetention}%
            </span>
          </div>
          <span className="text-[11px] text-slate-500 font-medium block">
            {isEnglish ? "Across All Topics" : "समग्र विषयों की स्थिति"}
          </span>
        </div>

        <div className="bg-rose-50/40 border border-rose-200/60 rounded-xl p-3 text-left">
          <span className="text-[11px] font-medium text-rose-600 block">
            {isEnglish ? "Due for Revision" : "आज रिवीज़न ज़रूरी"}
          </span>
          <div className="flex items-baseline gap-1 my-1">
            <span className="text-2xl font-bold text-rose-600 font-sans tracking-tight">
              {retentionEngineData.criticalCount}
            </span>
            <span className="text-[11px] text-rose-400 font-medium">due</span>
          </div>
          <span className="text-[11px] text-rose-600 font-medium block">
            {isEnglish ? "<50% Decay Risk" : "<50% भूलने का जोखिम"}
          </span>
        </div>

        <div className="bg-amber-50/40 border border-amber-200/60 rounded-xl p-3 text-left">
          <span className="text-[11px] font-medium text-amber-700 block">
            {isEnglish ? "Review Soon" : "जल्द दोहराएं"}
          </span>
          <div className="flex items-baseline gap-1 my-1">
            <span className="text-2xl font-bold text-amber-700 font-sans tracking-tight">
              {retentionEngineData.warningCount}
            </span>
            <span className="text-[11px] text-amber-500 font-medium">cards</span>
          </div>
          <span className="text-[11px] text-amber-700 font-medium block">
            {isEnglish ? "50–72% Retention" : "50–72% मध्यम स्तर"}
          </span>
        </div>

        <div className="bg-emerald-50/40 border border-emerald-200/60 rounded-xl p-3 text-left">
          <span className="text-[11px] font-medium text-emerald-700 block">
            {isEnglish ? "Optimal Grip" : "पक्की याददाश्त"}
          </span>
          <div className="flex items-baseline gap-1 my-1">
            <span className="text-2xl font-bold text-emerald-700 font-sans tracking-tight">
              {retentionEngineData.stableCount}
            </span>
            <span className="text-[11px] text-emerald-500 font-medium">topics</span>
          </div>
          <span className="text-[11px] text-emerald-700 font-medium block">
            {isEnglish ? "73%+ Safe Memory" : "73%+ दीर्घकालिक सुरक्षित"}
          </span>
        </div>
      </div>
    </div>
  );
};
