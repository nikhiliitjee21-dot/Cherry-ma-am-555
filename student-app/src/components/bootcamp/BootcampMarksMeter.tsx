/**
 * BootcampMarksMeter.tsx
 * 100% Ultra-Clean, Minimal-Text Live Marks Progress Meter.
 * Pure visual gauge with Apple/Linear-grade precision milestones.
 */
import React from "react";
import { Target } from "lucide-react";

interface BootcampMarksMeterProps {
  totalLockedMarks: number;
  totalTargetMarks?: number;
}

export const BootcampMarksMeter: React.FC<BootcampMarksMeterProps> = ({
  totalLockedMarks,
  totalTargetMarks = 80,
}) => {
  const percentage = Math.min(100, Math.round((totalLockedMarks / totalTargetMarks) * 100));
  const isPassing = totalLockedMarks >= 27;
  const isFirstDiv = totalLockedMarks >= 50;
  const isMission70 = totalLockedMarks >= 70;

  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl sm:rounded-3xl p-3.5 sm:p-4 text-left shadow-2xs space-y-3 select-none">
      {/* 1. Sleek Header: Title + Ratio + Percentage Pill */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-xl bg-violet-50 border border-violet-200/60 text-[#796AEF] flex items-center justify-center shrink-0">
            <Target className="w-3.5 h-3.5 text-[#796AEF]" />
          </div>
          <div>
            <h3 className="text-xs sm:text-sm font-black text-slate-900 tracking-tight leading-none">
              Live Marks Meter
            </h3>
            <span className="text-[10px] font-bold text-slate-400 block mt-0.5">
              {isMission70
                ? "Mission 70+ Secured! 🏆"
                : `${Math.max(0, 70 - totalLockedMarks)} Marks to 70+ Goal`}
            </span>
          </div>
        </div>

        {/* Live Score Pill */}
        <div className="flex items-center gap-1.5">
          <span className="text-sm sm:text-base font-black text-slate-900 leading-none">
            {totalLockedMarks}
            <span className="text-xs font-bold text-slate-400">/{totalTargetMarks}M</span>
          </span>
          <span className="px-1.5 py-0.5 rounded-md bg-emerald-50 border border-emerald-200/60 text-emerald-700 text-[10px] font-black">
            {percentage}%
          </span>
        </div>
      </div>

      {/* 2. Visual Progress Track & CBSE Milestone Tick Notches */}
      <div className="space-y-1.5">
        <div className="w-full h-2.5 sm:h-3 rounded-full bg-slate-100 p-0.5 border border-slate-200/60 overflow-hidden relative">
          {/* Milestone Benchmark Vertical Lines */}
          <div className="absolute inset-0 pointer-events-none flex items-center z-10">
            {/* 27M Pass Benchmark (33.75%) */}
            <div className="absolute left-[33.75%] top-0 bottom-0 w-[1px] bg-slate-300/80" />
            {/* 50M 1st Div Benchmark (62.5%) */}
            <div className="absolute left-[62.5%] top-0 bottom-0 w-[1px] bg-slate-300/80" />
            {/* 70M Target Benchmark (87.5%) */}
            <div className="absolute left-[87.5%] top-0 bottom-0 w-[1.5px] bg-amber-400" />
          </div>

          <div
            className={`h-full rounded-full transition-all duration-700 relative ${
              isMission70
                ? "bg-gradient-to-r from-[#796AEF] via-emerald-500 to-amber-400"
                : "bg-gradient-to-r from-[#796AEF] via-indigo-500 to-emerald-500"
            }`}
            style={{ width: `${Math.max(2, percentage)}%` }}
          >
            {percentage > 0 && (
              <span className="absolute right-0 top-0 bottom-0 w-1.5 bg-white/80 rounded-full" />
            )}
          </div>
        </div>

        {/* Milestone Labels */}
        <div className="flex items-center justify-between text-[9px] sm:text-[9.5px] font-black text-slate-400 px-0.5">
          <span className={isPassing ? "text-emerald-600" : ""}>
            27M <span className="text-[8px] font-semibold opacity-70">Pass</span>
          </span>
          <span className={isFirstDiv ? "text-emerald-600" : ""}>
            50M <span className="text-[8px] font-semibold opacity-70">1st</span>
          </span>
          <span className={isMission70 ? "text-amber-600 bg-amber-50 px-1 rounded" : "text-amber-600"}>
            ★ 70M Goal
          </span>
          <span className={totalLockedMarks >= 80 ? "text-emerald-600" : ""}>
            80M Max
          </span>
        </div>
      </div>
    </div>
  );
};

export default BootcampMarksMeter;
