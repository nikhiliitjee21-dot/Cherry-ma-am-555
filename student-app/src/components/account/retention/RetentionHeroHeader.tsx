/**
 * RetentionHeroHeader.tsx
 * Ultra-clean Spaced Repetition Hero Header & 4 Executive Retention Stat Chips.
 */
import React from "react";
import { Brain, Activity, AlertTriangle, Clock, CheckCircle2 } from "lucide-react";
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
  const avgRetention = retentionEngineData?.avgRetention || 0;
  const criticalCount = retentionEngineData?.criticalCount || 0;
  const warningCount = retentionEngineData?.warningCount || 0;
  const stableCount = retentionEngineData?.stableCount || 0;
  const isReal = retentionEngineData?.isRealTelemetry;
  const trackedQuestions = retentionEngineData?.trackedQuestionsCount || 0;

  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-3.5 sm:p-5 text-slate-900 shadow-xs relative overflow-hidden space-y-3.5 text-left">
      {/* 1. Header Bar: Compact Typography & Real-time Status */}
      <div className="flex items-center justify-between flex-wrap gap-2 pb-2.5 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-[#796AEF]/10 border border-[#796AEF]/20 text-[#796AEF] flex items-center justify-center shrink-0">
            <Brain className="w-4 h-4 text-[#796AEF]" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight font-sans">
              {studentName
                ? `${studentName}'s Retention Radar`
                : "Memory Decay & Retention Radar"}
            </h3>
            <div className="flex items-center gap-1.5 text-[10.5px] text-slate-400 font-medium">
              <span>Spaced Repetition</span>
              <span>•</span>
              <span>5-Interval Schedule</span>
            </div>
          </div>
        </div>

        {isReal ? (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/80 shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <Activity className="w-3 h-3 text-emerald-600" />
            <span>{trackedQuestions} Questions Tracked</span>
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-slate-100 text-slate-600 border border-slate-200 shadow-2xs">
            Curriculum Baseline
          </span>
        )}
      </div>

      {/* 2. 4 Summary Metric Chips: 2x2 Grid on Mobile, 4x1 on Desktop */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
        {/* Card 1: Avg Retention */}
        <div className="bg-[#796AEF]/5 border border-[#796AEF]/20 rounded-xl p-2.5 sm:p-3 text-left flex flex-col justify-between">
          <div className="flex items-center justify-between text-[#796AEF]">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#796AEF]">
              Avg Retention
            </span>
            <Brain className="w-3.5 h-3.5 text-[#796AEF]" />
          </div>
          <div className="my-1">
            <span className="text-xl sm:text-2xl font-black text-[#796AEF] font-sans tracking-tight">
              {avgRetention}%
            </span>
          </div>
          <span className="text-[10px] text-slate-500 font-medium truncate">
            All Topics Average
          </span>
        </div>

        {/* Card 2: Due Today */}
        <div className="bg-rose-50/50 border border-rose-200/70 rounded-xl p-2.5 sm:p-3 text-left flex flex-col justify-between">
          <div className="flex items-center justify-between text-rose-500">
            <span className="text-[10px] font-bold uppercase tracking-wider text-rose-600">
              Due Today
            </span>
            <AlertTriangle className="w-3.5 h-3.5 text-rose-500" />
          </div>
          <div className="my-1">
            <span className="text-xl sm:text-2xl font-black text-rose-600 font-sans tracking-tight">
              {criticalCount}
            </span>
          </div>
          <span className="text-[10px] text-rose-600/90 font-medium truncate">
            &lt;50% Decay Risk
          </span>
        </div>

        {/* Card 3: Review Soon */}
        <div className="bg-amber-50/50 border border-amber-200/70 rounded-xl p-2.5 sm:p-3 text-left flex flex-col justify-between">
          <div className="flex items-center justify-between text-amber-500">
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700">
              Review Soon
            </span>
            <Clock className="w-3.5 h-3.5 text-amber-600" />
          </div>
          <div className="my-1">
            <span className="text-xl sm:text-2xl font-black text-amber-700 font-sans tracking-tight">
              {warningCount}
            </span>
          </div>
          <span className="text-[10px] text-amber-700/90 font-medium truncate">
            50–72% Retention
          </span>
        </div>

        {/* Card 4: Optimal Grip */}
        <div className="bg-emerald-50/50 border border-emerald-200/70 rounded-xl p-2.5 sm:p-3 text-left flex flex-col justify-between">
          <div className="flex items-center justify-between text-emerald-600">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
              Safe Memory
            </span>
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
          </div>
          <div className="my-1">
            <span className="text-xl sm:text-2xl font-black text-emerald-700 font-sans tracking-tight">
              {stableCount}
            </span>
          </div>
          <span className="text-[10px] text-emerald-700/90 font-medium truncate">
            73%+ Optimal Grip
          </span>
        </div>
      </div>
    </div>
  );
};
