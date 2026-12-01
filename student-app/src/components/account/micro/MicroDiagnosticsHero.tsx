/**
 * MicroDiagnosticsHero.tsx
 * Ultra-clean Hero Banner & 4 Executive Summary Metric Cards for Micro-Diagnostics.
 */
import React from "react";
import { Crosshair, AlertTriangle, Layers, Activity, Clock } from "lucide-react";
import { MicroDiagnosticsData } from "./microTypes";

interface MicroDiagnosticsHeroProps {
  subject: string;
  grade: string | number;
  microDiagnosticsData: MicroDiagnosticsData;
}

export const MicroDiagnosticsHero: React.FC<MicroDiagnosticsHeroProps> = ({
  subject,
  grade,
  microDiagnosticsData,
}) => {
  const totalTopics = microDiagnosticsData?.allSubtopics?.length || 0;
  const criticalCount = microDiagnosticsData?.criticalGapsCount || 0;
  const inProgressCount = microDiagnosticsData?.practicingCount || 0;
  const latency = microDiagnosticsData?.overallAvgLatency || 0;

  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-3.5 sm:p-5 text-slate-900 shadow-xs relative overflow-hidden space-y-3.5 text-left">
      {/* 1. Header Bar: Compact, Unboxed Typography */}
      <div className="flex items-center justify-between flex-wrap gap-2 pb-2.5 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-[#796AEF]/10 border border-[#796AEF]/20 text-[#796AEF] flex items-center justify-center shrink-0">
            <Crosshair className="w-4 h-4 text-[#796AEF]" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight font-sans">
              Sub-Topic Diagnostics
            </h3>
            <div className="flex items-center gap-1.5 text-[10.5px] text-slate-400 font-medium">
              <span>{subject || "All Subjects"}</span>
              <span>•</span>
              <span>{grade ? `Class ${grade}` : "Class 10"}</span>
            </div>
          </div>
        </div>

        <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-700 border border-slate-200/70 px-2.5 py-1 rounded-full shadow-2xs">
          {totalTopics} Topics Assessed
        </span>
      </div>

      {/* 2. 4 Summary Metric Chips: 2x2 on Mobile, 4x1 on Desktop */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
        {/* Card 1: Total Topics */}
        <div className="bg-slate-50/80 border border-slate-200/70 rounded-xl p-2.5 sm:p-3 text-left flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider">
              Scope
            </span>
            <Layers className="w-3.5 h-3.5 text-slate-400" />
          </div>
          <div className="my-1">
            <span className="text-xl sm:text-2xl font-black text-slate-900 font-sans tracking-tight">
              {totalTopics}
            </span>
          </div>
          <span className="text-[10px] text-slate-500 font-medium truncate">
            Sub-topics
          </span>
        </div>

        {/* Card 2: Critical Gaps */}
        <div className="bg-rose-50/50 border border-rose-200/70 rounded-xl p-2.5 sm:p-3 text-left flex flex-col justify-between">
          <div className="flex items-center justify-between text-rose-500">
            <span className="text-[10px] font-bold uppercase tracking-wider text-rose-600">
              Critical Gaps
            </span>
            <AlertTriangle className="w-3.5 h-3.5 text-rose-500" />
          </div>
          <div className="my-1">
            <span className="text-xl sm:text-2xl font-black text-rose-600 font-sans tracking-tight">
              {criticalCount}
            </span>
          </div>
          <span className="text-[10px] text-rose-600/90 font-medium truncate">
            &lt;60% · High Priority
          </span>
        </div>

        {/* Card 3: In Progress */}
        <div className="bg-amber-50/50 border border-amber-200/70 rounded-xl p-2.5 sm:p-3 text-left flex flex-col justify-between">
          <div className="flex items-center justify-between text-amber-500">
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700">
              In Progress
            </span>
            <Activity className="w-3.5 h-3.5 text-amber-600" />
          </div>
          <div className="my-1">
            <span className="text-xl sm:text-2xl font-black text-amber-700 font-sans tracking-tight">
              {inProgressCount}
            </span>
          </div>
          <span className="text-[10px] text-amber-700/90 font-medium truncate">
            60–84% · Practicing
          </span>
        </div>

        {/* Card 4: Avg Latency */}
        <div className="bg-[#796AEF]/5 border border-[#796AEF]/20 rounded-xl p-2.5 sm:p-3 text-left flex flex-col justify-between">
          <div className="flex items-center justify-between text-[#796AEF]">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#796AEF]">
              Avg Pacing
            </span>
            <Clock className="w-3.5 h-3.5 text-[#796AEF]" />
          </div>
          <div className="my-1">
            <span className="text-xl sm:text-2xl font-black text-[#796AEF] font-sans tracking-tight">
              {latency}s
            </span>
          </div>
          <span className="text-[10px] text-[#796AEF]/90 font-medium truncate">
            Per Question · Health
          </span>
        </div>
      </div>
    </div>
  );
};
