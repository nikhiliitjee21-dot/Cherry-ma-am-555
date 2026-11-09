/**
 * MicroDiagnosticsHero.tsx
 * Hero banner and 4 executive summary metrics for Granular Micro-Diagnostics.
 */
import React from "react";
import { Crosshair } from "lucide-react";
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
  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 text-slate-900 shadow-xs relative overflow-hidden space-y-4 text-left">
      {/* Top Info Header - Unboxed Typographic Hierarchy */}
      <div className="space-y-1">
        <div className="flex items-center gap-2 flex-wrap text-xs text-slate-500 font-medium">
          <span className="flex items-center gap-1.5 font-bold text-[#796AEF]">
            <Crosshair className="w-3.5 h-3.5" />
            <span>Micro Diagnostics</span>
          </span>
          <span aria-hidden="true">·</span>
          <span>{subject || "Science"}</span>
          <span aria-hidden="true">·</span>
          <span>{grade || "Class 10"}</span>
        </div>
        <h3 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight font-sans">
          Sub-Topic Mastery &amp; Error Matrix
        </h3>
        <p className="text-xs text-slate-500 font-medium leading-relaxed max-w-2xl">
          Granular diagnostic of conceptual gaps, arithmetic precision, formula retention, and pacing health.
        </p>
      </div>

      {/* 4 Summary Metrics - Clean 2x2 on Mobile, 4x1 on Desktop */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2 border-t border-slate-100">
        <div className="bg-slate-50/70 border border-slate-200/70 rounded-xl p-3 text-left">
          <span className="text-[11px] font-medium text-slate-500 block">
            Curriculum Scope
          </span>
          <div className="flex items-baseline gap-1 my-1">
            <span className="text-2xl font-bold text-slate-900 font-sans tracking-tight">
              {microDiagnosticsData.allSubtopics.length}
            </span>
            <span className="text-[11px] text-slate-400 font-medium">topics</span>
          </div>
          <span className="text-[11px] text-slate-500 font-medium block">
            Assessed Sub-topics
          </span>
        </div>

        <div className="bg-rose-50/40 border border-rose-200/60 rounded-xl p-3 text-left">
          <span className="text-[11px] font-medium text-rose-600 block">
            Critical Gaps
          </span>
          <div className="flex items-baseline gap-1 my-1">
            <span className="text-2xl font-bold text-rose-600 font-sans tracking-tight">
              {microDiagnosticsData.criticalGapsCount}
            </span>
            <span className="text-[11px] text-rose-400 font-medium">&lt;60% score</span>
          </div>
          <span className="text-[11px] text-rose-600 font-medium block">
            High Priority Fix
          </span>
        </div>

        <div className="bg-amber-50/40 border border-amber-200/60 rounded-xl p-3 text-left">
          <span className="text-[11px] font-medium text-amber-700 block">
            In Progress
          </span>
          <div className="flex items-baseline gap-1 my-1">
            <span className="text-2xl font-bold text-amber-700 font-sans tracking-tight">
              {microDiagnosticsData.practicingCount}
            </span>
            <span className="text-[11px] text-amber-500 font-medium">60–84%</span>
          </div>
          <span className="text-[11px] text-amber-700 font-medium block">
            Approaching Mastery
          </span>
        </div>

        <div className="bg-emerald-50/40 border border-emerald-200/60 rounded-xl p-3 text-left">
          <span className="text-[11px] font-medium text-emerald-700 block">
            Avg Latency
          </span>
          <div className="flex items-baseline gap-1 my-1">
            <span className="text-2xl font-bold text-emerald-700 font-sans tracking-tight">
              {microDiagnosticsData.overallAvgLatency}s
            </span>
            <span className="text-[11px] text-emerald-500 font-medium">/ question</span>
          </div>
          <span className="text-[11px] text-emerald-700 font-medium block">
            Pacing Health
          </span>
        </div>
      </div>
    </div>
  );
};
