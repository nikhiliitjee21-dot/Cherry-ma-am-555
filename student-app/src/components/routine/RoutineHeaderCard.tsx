import React from "react";
import { motion } from "motion/react";
import { Calendar, Clock, Sliders, CheckCircle2, Flame } from "lucide-react";
import { RoutineProfile } from "./types";

export interface RoutineHeaderCardProps {
  profile: RoutineProfile;
  completedSlots: number;
  totalSlots: number;
  totalFocusMins: number;
  completedPomodoros: number;
  isPomodoroActive: boolean;
  showCustomizer: boolean;
  onTogglePomodoro: () => void;
  onToggleCustomizer: () => void;
}

export const RoutineHeaderCard: React.FC<RoutineHeaderCardProps> = ({
  profile,
  completedSlots,
  totalSlots,
  totalFocusMins,
  completedPomodoros,
  isPomodoroActive,
  onTogglePomodoro,
  onToggleCustomizer,
}) => {
  const progressPercent = totalSlots > 0 ? Math.round((completedSlots / totalSlots) * 100) : 0;

  return (
    <div className="bg-white border border-slate-200/90 rounded-3xl p-4 sm:p-6 shadow-xs space-y-3.5 text-left">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-indigo-50 border border-indigo-200 text-[#796AEF] flex items-center justify-center text-sm shadow-2xs">
              <Calendar className="w-4 h-4" />
            </span>
            <div>
              <h4 className="text-sm sm:text-base font-black text-slate-900 flex items-center gap-1.5">
                <span>Smart Adaptive 24-Hour Routine</span>
                <span className="text-[10px] font-mono font-black uppercase px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                  {profile.replace("_", " ")}
                </span>
              </h4>
              <p className="text-xs text-slate-500 font-sans">
                Dynamic circadian rhythm scheduling for peak academic recall & zero exam burnout.
              </p>
            </div>
          </div>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onTogglePomodoro}
            className={`text-xs font-bold px-3.5 py-2 rounded-2xl transition-all cursor-pointer flex items-center gap-1.5 shadow-xs active:scale-95 border ${
              isPomodoroActive
                ? "bg-[#796AEF] text-white border-indigo-700 shadow-indigo-200"
                : "bg-indigo-50 hover:bg-indigo-100 text-[#796AEF] border-indigo-200"
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>{isPomodoroActive ? "Close Focus Timer" : "Open Pomodoro ⏱️"}</span>
          </button>

          <button
            type="button"
            onClick={onToggleCustomizer}
            className="bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 text-xs font-bold px-3 py-2 rounded-2xl transition-all cursor-pointer flex items-center gap-1 shadow-2xs active:scale-95"
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>Customize</span>
          </button>
        </div>
      </div>

      {/* Daily Completion Progress Bar */}
      <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-2.5 items-center">
        <div className="sm:col-span-2 space-y-1.5">
          <div className="flex items-center justify-between text-[12px] font-bold text-slate-600">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Today's Completion: {completedSlots} of {totalSlots} Slots ({progressPercent}%)</span>
            </span>
            <span className="text-indigo-600 font-mono">
              {totalFocusMins > 0 ? `${Math.floor(totalFocusMins / 60)}h ${totalFocusMins % 60}m Logged` : "0m Logged"}
            </span>
          </div>
          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-[#796AEF] to-emerald-500 rounded-full"
            />
          </div>
        </div>

        {/* Pomodoro Streak Counter */}
        <div className="flex items-center justify-between sm:justify-end gap-2 bg-amber-50/80 border border-amber-200 px-3 py-1.5 rounded-2xl text-[11.5px] sm:text-[12px] font-bold text-amber-900">
          <span className="flex items-center gap-1">
            <Flame className="w-4 h-4 text-amber-500" />
            <span>Pomodoro Cycles:</span>
          </span>
          <span className="font-mono bg-white px-2 py-0.5 rounded-lg border border-amber-200 text-amber-800 font-black">
            {completedPomodoros} / 4
          </span>
        </div>
      </div>
    </div>
  );
};
