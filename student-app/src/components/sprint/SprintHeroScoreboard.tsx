/**
 * SprintHeroScoreboard.tsx
 * Ultra-clean Hero banner and high-contrast bento metrics scoreboard for Exam Speed Sprint.
 */
import React from "react";
import { Zap, Clock, Target, TrendingUp, Award } from "lucide-react";
import { SprintStats } from "./sprintTypes";

interface SprintHeroScoreboardProps {
  isEng: boolean;
  totalBoosterMarks: number;
  sprintStats: SprintStats;
}

export const SprintHeroScoreboard: React.FC<SprintHeroScoreboardProps> = ({
  isEng,
  totalBoosterMarks,
  sprintStats,
}) => {
  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 text-slate-900 shadow-xs relative overflow-hidden space-y-4 text-left">
      {/* Top Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-mono font-bold bg-indigo-50 text-[#796AEF] px-2.5 py-0.5 rounded-md border border-indigo-200/70 flex items-center gap-1.5 shadow-2xs">
              <Zap className="w-3.5 h-3.5 text-[#796AEF]" />
              <span>{isEng ? "Speed Sprint & 7-Day Booster" : "स्पीड स्प्रिंट व 7-दिवसीय बूस्टर"}</span>
            </span>

            {sprintStats.isRealTelemetry ? (
              <span className="inline-flex items-center gap-1.5 text-[10.5px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200 shadow-2xs">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                {isEng
                  ? `Live Telemetry • ${sprintStats.totalAnswered} Solved`
                  : `लाइव डेटा • ${sprintStats.totalAnswered} प्रश्न`}
              </span>
            ) : (
              <span className="text-[10.5px] font-mono font-bold text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-md border border-slate-200 shadow-2xs">
                {isEng ? "Standard Pacing" : "मानक पेसिंग"}
              </span>
            )}
          </div>

          <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
            {isEng
              ? "Exam Time-Pacing & Board Score Accelerator"
              : "परीक्षा टाइम-पेसिंग व बोर्ड स्कोर बूस्टर"}
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            {isEng
              ? `Master rapid blackboard shortcuts to bank 25+ mins and gain up to +${totalBoosterMarks} marks.`
              : `तेज़ शॉर्टकट सीखें, 25+ मिनट की बचत करें और +${totalBoosterMarks} तक अतिरिक्त बोर्ड अंक हासिल करें।`}
          </p>
        </div>
      </div>

      {/* 4 Bento Executive Stat Tiles */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {/* Tile 1: Avg Speed */}
        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
              {isEng ? "Avg Latency" : "औसत गति"}
            </span>
            <Clock className="w-3.5 h-3.5 text-slate-400" />
          </div>
          <span className="text-lg sm:text-xl font-bold font-mono text-[#796AEF]">
            {sprintStats.avgSeconds > 0 ? `${sprintStats.avgSeconds}s` : "--"}
          </span>
          <span className="text-[10px] text-slate-500 font-medium">
            {isEng ? "Per Question" : "प्रति प्रश्न"}
          </span>
        </div>

        {/* Tile 2: Accuracy */}
        <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200/80 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-emerald-600 mb-1">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-800">
              {isEng ? "Accuracy" : "सटीकता"}
            </span>
            <Target className="w-3.5 h-3.5 text-emerald-600" />
          </div>
          <span className="text-lg sm:text-xl font-bold font-mono text-emerald-800">
            {sprintStats.totalAnswered > 0 ? `${sprintStats.accuracy}%` : "--"}
          </span>
          <span className="text-[10px] text-emerald-700 font-medium">
            {isEng ? `${sprintStats.totalAnswered} Attempted` : `${sprintStats.totalAnswered} हल किए`}
          </span>
        </div>

        {/* Tile 3: Time Banked */}
        <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200/80 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-amber-600 mb-1">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-800">
              {isEng ? "Time Banked" : "समय बचत"}
            </span>
            <TrendingUp className="w-3.5 h-3.5 text-amber-600" />
          </div>
          <span className="text-lg sm:text-xl font-bold font-mono text-amber-800">
            {sprintStats.timeSavedSeconds > 0
              ? `+${sprintStats.timeSavedSeconds}s`
              : sprintStats.timeSavedSeconds < 0
              ? `${sprintStats.timeSavedSeconds}s`
              : "0s"}
          </span>
          <span className="text-[10px] text-amber-700 font-medium">
            {isEng ? "Saved vs Par" : "मानक से बचत"}
          </span>
        </div>

        {/* Tile 4: Booster Target */}
        <div className="p-3 rounded-xl bg-indigo-50/70 border border-indigo-200/80 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-[#796AEF] mb-1">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-indigo-900">
              {isEng ? "Target Gain" : "लक्ष्य अंक"}
            </span>
            <Award className="w-3.5 h-3.5 text-[#796AEF]" />
          </div>
          <span className="text-lg sm:text-xl font-bold font-mono text-[#796AEF]">
            +{totalBoosterMarks}
          </span>
          <span className="text-[10px] text-indigo-700 font-medium">
            {isEng ? "Board Exam Marks" : "बोर्ड परीक्षा अंक"}
          </span>
        </div>
      </div>
    </div>
  );
};
