/**
 * PrerequisiteHeroHeader.tsx
 * Hero banner presenting multi-year root tracing and global foundation metrics.
 */
import React from "react";
import { GitFork } from "lucide-react";

interface PrerequisiteHeroHeaderProps {
  isEng: boolean;
  totalBrokenLinks: number;
  totalShakyBridges: number;
  totalSolidRoots: number;
  isRealTelemetry?: boolean;
  totalQuestionsTested?: number;
}

export const PrerequisiteHeroHeader: React.FC<PrerequisiteHeroHeaderProps> = ({
  isEng,
  totalBrokenLinks,
  totalShakyBridges,
  totalSolidRoots,
  isRealTelemetry,
  totalQuestionsTested,
}) => {
  const totalNodes = totalBrokenLinks + totalShakyBridges + totalSolidRoots;
  const healthPercent = totalNodes > 0 ? Math.round((totalSolidRoots / totalNodes) * 100) : 100;

  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 text-slate-900 shadow-xs relative overflow-hidden space-y-4 text-left">
      {/* Top Header */}
      <div className="space-y-1">
        <div className="flex items-center gap-2 flex-wrap text-xs text-slate-500 font-medium">
          <span className="flex items-center gap-1.5 font-bold text-[#796AEF]">
            <GitFork className="w-3.5 h-3.5" />
            <span>Prerequisite Graph</span>
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-semibold text-slate-700">Root Cause Tracing</span>
          <span aria-hidden="true">·</span>
          <span>Classes 9–12</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight font-sans">
              {isEng ? "Foundational Gaps & Prerequisite Tree" : "बुनियादी समझ व फाउंडेशन गैप्स"}
            </h3>
            <p className="text-xs text-slate-500 font-medium leading-relaxed max-w-2xl mt-0.5">
              {isEng
                ? "Identify upstream knowledge gaps from previous classes that block advanced topics."
                : "पिछली कक्षाओं के बुनियादी गैप्स पहचानें ताकि कठिन विषय आसान बन सकें।"}
            </p>
          </div>

          {isRealTelemetry ? (
            <span className="inline-flex items-center gap-1.5 text-[10.5px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200/90 shadow-2xs shrink-0 self-start sm:self-auto">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              {isEng
                ? `Live • ${totalQuestionsTested || 0} Tested`
                : `लाइव • ${totalQuestionsTested || 0} जाँचे गए`}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-[10.5px] font-mono font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg border border-slate-200 shadow-2xs shrink-0 self-start sm:self-auto">
              {isEng ? "📊 Blueprint Standard" : "📊 मानक ब्लूप्रिंट"}
            </span>
          )}
        </div>
      </div>

      {/* Foundation Health Progress */}
      <div className="space-y-1.5 bg-slate-50/80 p-3 rounded-xl border border-slate-200/70">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="text-slate-600 font-bold">
            {isEng ? "Foundation Health Score" : "फाउंडेशन स्वास्थ्य स्कोर"}
          </span>
          <span className="font-bold text-[#796AEF]">{healthPercent}%</span>
        </div>
        <div className="w-full bg-slate-200/80 h-2 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              healthPercent >= 75 ? "bg-emerald-500" : healthPercent >= 50 ? "bg-amber-500" : "bg-rose-500"
            }`}
            style={{ width: `${healthPercent}%` }}
          />
        </div>
      </div>

      {/* Global Graph Metrics - 3-col Grid */}
      <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
        <div className="bg-rose-50/40 border border-rose-200/60 rounded-xl p-3 text-left space-y-1">
          <span className="text-[11px] font-semibold text-rose-600 block">
            {isEng ? "Broken Roots" : "टूटी कड़ियाँ"}
          </span>
          <span className="text-2xl font-bold text-rose-700 font-mono tracking-tight block">
            {totalBrokenLinks}
          </span>
          <span className="text-[10.5px] text-rose-600 font-medium block truncate">
            {isEng ? "Critical Gaps" : "अहम रुकावट"}
          </span>
        </div>

        <div className="bg-amber-50/40 border border-amber-200/60 rounded-xl p-3 text-left space-y-1">
          <span className="text-[11px] font-semibold text-amber-700 block">
            {isEng ? "Shaky Bridges" : "कमजोर पुल"}
          </span>
          <span className="text-2xl font-bold text-amber-800 font-mono tracking-tight block">
            {totalShakyBridges}
          </span>
          <span className="text-[10.5px] text-amber-700 font-medium block truncate">
            {isEng ? "Needs Practice" : "अभ्यास जरूरी"}
          </span>
        </div>

        <div className="bg-emerald-50/40 border border-emerald-200/60 rounded-xl p-3 text-left space-y-1">
          <span className="text-[11px] font-semibold text-emerald-700 block">
            {isEng ? "Solid Roots" : "मजबूत नींव"}
          </span>
          <span className="text-2xl font-bold text-emerald-800 font-mono tracking-tight block">
            {totalSolidRoots}
          </span>
          <span className="text-[10.5px] text-emerald-700 font-medium block truncate">
            {isEng ? "Mastered" : "मजबूत"}
          </span>
        </div>
      </div>
    </div>
  );
};
