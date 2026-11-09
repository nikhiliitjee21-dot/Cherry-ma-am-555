import React from "react";
import { CheckCircle2 } from "lucide-react";
import { PYQ8020AnalysisReport } from "../../types";

interface PYQ8020ExecutiveBannerProps {
  report: PYQ8020AnalysisReport;
  guaranteedCount: number;
  masteredCount: number;
  allTopicsCount: number;
  progressPercent: number;
}

export const PYQ8020ExecutiveBanner: React.FC<PYQ8020ExecutiveBannerProps> = ({
  report,
  guaranteedCount,
  masteredCount,
  allTopicsCount,
  progressPercent,
}) => {
  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-slate-800/90 via-slate-800/50 to-slate-900/90 border border-slate-700/80 relative overflow-hidden shadow-xl">
      <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10">
        <div className="space-y-1.5 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
              Report Ready • {report.subject} ({report.grade})
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {report.summaryExecutiveNote}
          </p>
        </div>

        {/* 3 Metric Pills */}
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap md:flex-nowrap w-full md:w-auto">
          <div className="flex-1 md:flex-none px-3.5 py-2.5 rounded-xl bg-amber-500/15 border border-amber-500/30 text-center">
            <div className="text-lg sm:text-xl font-extrabold text-amber-300">
              {report.estimatedScoreCoveragePercentage}%
            </div>
            <div className="text-[10px] font-medium text-amber-200/80 uppercase">
              Paper Covered
            </div>
          </div>

          <div className="flex-1 md:flex-none px-3.5 py-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-center">
            <div className="text-lg sm:text-xl font-extrabold text-emerald-300">
              {guaranteedCount}
            </div>
            <div className="text-[10px] font-medium text-emerald-200/80 uppercase">
              100% Guaranteed
            </div>
          </div>

          <div className="flex-1 md:flex-none px-3.5 py-2.5 rounded-xl bg-sky-500/15 border border-sky-500/30 text-center">
            <div className="text-lg sm:text-xl font-extrabold text-sky-300">
              {progressPercent}%
            </div>
            <div className="text-[10px] font-medium text-sky-200/80 uppercase">
              Your Mastery
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-4 pt-4 border-t border-slate-700/60 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Mastered <strong className="text-white">{masteredCount}</strong> of <strong className="text-white">{allTopicsCount}</strong> Guaranteed Topics</span>
        </div>
        <div className="flex-1 max-w-xs h-2 rounded-full bg-slate-700 overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
    </div>
  );
};
