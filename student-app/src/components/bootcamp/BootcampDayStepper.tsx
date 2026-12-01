/**
 * BootcampDayStepper.tsx
 * 100% Ultra-Clean, Slim Low-Vertical-Height 5-Day Roadmap Card for EDURACT Bootcamp.
 * Minimalist, compact, and high-impact with zero wasted screen space.
 */
import React from "react";
import { CheckCircle2, Lock, Target } from "lucide-react";
import { BootcampDayPlan } from "../../types/bootcampTypes";

interface BootcampDayStepperProps {
  days: BootcampDayPlan[];
  selectedDay: number;
  unlockedDays: number[];
  completedDays: number[];
  onSelectDay: (day: number) => void;
  className?: string;
}

export const BootcampDayStepper: React.FC<BootcampDayStepperProps> = ({
  days,
  selectedDay,
  unlockedDays,
  completedDays,
  onSelectDay,
  className = "",
}) => {
  return (
    <div
      className={`bg-white border border-slate-200/80 rounded-2xl sm:rounded-3xl p-2.5 sm:p-3 text-left shadow-2xs space-y-2 select-none transition-all ${className}`}
    >
      {/* 1. Single-Line Compact Header (No redundant subtext, pure clarity) */}
      <div className="flex items-center justify-between px-0.5">
        <div className="flex items-center gap-1.5">
          <Target className="w-3.5 h-3.5 text-[#796AEF] shrink-0" />
          <h3 className="text-xs sm:text-[13px] font-black text-slate-900 tracking-tight leading-none">
            5-Day Roadmap
          </h3>
          <span className="text-[10px] font-bold text-slate-400 leading-none">
            · 84M Target
          </span>
        </div>
        <span className="text-[10px] font-black text-[#796AEF] bg-violet-50/90 border border-violet-200/70 px-2 py-0.5 rounded-full leading-none">
          Day {selectedDay} of 5
        </span>
      </div>

      {/* 2. Compact 5-Column Micro-Cards Grid (Height ~46px) */}
      <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
        {days.map((d) => {
          const isSelected = selectedDay === d.day;
          const isCompleted = completedDays.includes(d.day);
          const isUnlocked = unlockedDays.includes(d.day);

          return (
            <button
              key={d.day}
              type="button"
              disabled={!isUnlocked}
              onClick={() => {
                if (isUnlocked) {
                  onSelectDay(d.day);
                }
              }}
              title={
                !isUnlocked
                  ? `Day ${d.day} is locked`
                  : `Day ${d.day}: ${d.title} (${d.targetMarks} Marks)`
              }
              className={`h-[46px] sm:h-[50px] py-1 px-1 rounded-xl sm:rounded-2xl flex flex-col items-center justify-center transition-all duration-200 relative border overflow-hidden select-none outline-none ${
                isSelected
                  ? "bg-[#796AEF] border-[#796AEF] text-white shadow-xs shadow-[#796AEF]/30 scale-[1.02] z-10 cursor-pointer"
                  : isCompleted
                  ? "bg-emerald-50/90 border-emerald-200/80 text-emerald-900 hover:bg-emerald-100/60 cursor-pointer"
                  : isUnlocked
                  ? "bg-white border-slate-200/90 text-slate-800 hover:border-[#796AEF]/50 shadow-2xs cursor-pointer active:scale-95"
                  : "bg-slate-50/70 border-slate-200/60 text-slate-400 cursor-not-allowed"
              }`}
            >
              {/* Day Label */}
              <span
                className={`text-[8.5px] sm:text-[9px] font-extrabold uppercase tracking-wider leading-none ${
                  isSelected
                    ? "text-amber-300"
                    : isCompleted
                    ? "text-emerald-700"
                    : isUnlocked
                    ? "text-slate-500"
                    : "text-slate-400"
                }`}
              >
                Day {d.day}
              </span>

              {/* Marks Value */}
              <span
                className={`text-xs sm:text-[13px] font-black leading-none mt-0.5 ${
                  isSelected
                    ? "text-white"
                    : isCompleted
                    ? "text-emerald-950"
                    : isUnlocked
                    ? "text-slate-900"
                    : "text-slate-400"
                }`}
              >
                {d.targetMarks}M
              </span>

              {/* Micro Status Indicator Dot / Icon */}
              <div className="mt-0.5 flex items-center justify-center h-2.5">
                {isCompleted ? (
                  <CheckCircle2 className="w-3 h-3 text-emerald-600 fill-emerald-100" />
                ) : isUnlocked ? (
                  isSelected ? (
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-300 animate-pulse shadow-xs shadow-amber-300/50" />
                  ) : (
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  )
                ) : (
                  <Lock className="w-2.5 h-2.5 text-slate-300" />
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default BootcampDayStepper;
