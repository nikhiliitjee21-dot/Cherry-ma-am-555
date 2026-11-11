/**
 * PlannerDaySelector.tsx
 * Horizontal touch-friendly day picker with tactile >= 44px tap targets and status badges.
 * Strict Mobile-First Touch Ergonomics (< 120 LOC).
 */
import React from "react";
import { Check } from "lucide-react";
import { PlannerDay } from "../macro/plannerData";

interface PlannerDaySelectorProps {
  days: PlannerDay[];
  activeDayIndex: number;
  todayIndex: number;
  completedTasks: Record<string, boolean>;
  onSelectDay: (index: number) => void;
  isEnglish?: boolean;
}

export const PlannerDaySelector: React.FC<PlannerDaySelectorProps> = ({
  days,
  activeDayIndex,
  todayIndex,
  completedTasks,
  onSelectDay,
  isEnglish = false,
}) => {
  return (
    <div className="relative">
      <div className="flex items-center gap-2 overflow-x-auto pb-2 pt-1 px-0.5 scrollbar-thin scroll-smooth snap-x">
        {days.map((d, idx) => {
          const isActive = activeDayIndex === idx;
          const isToday = todayIndex === idx;
          const allTasksDone =
            d.tasks.length > 0 && d.tasks.every((t) => completedTasks[t.id]);
          const someTasksDone =
            !allTasksDone && d.tasks.some((t) => completedTasks[t.id]);

          return (
            <button
              key={d.day}
              type="button"
              onClick={() => onSelectDay(idx)}
              className={`min-h-[46px] min-w-[72px] px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex flex-col items-center justify-center gap-0.5 shrink-0 border relative snap-start active:scale-95 ${
                isActive
                  ? "bg-[#067A5B] text-white border-[#067A5B] shadow-sm font-extrabold ring-2 ring-emerald-200"
                  : "bg-white hover:bg-slate-50 text-slate-700 border-slate-200/90 shadow-2xs"
              }`}
            >
              {/* Top Micro Header: Icon & Day Abbreviation */}
              <div className="flex items-center gap-1.5">
                <span className="text-sm leading-none">{d.icon}</span>
                <span className="font-sans font-bold tracking-tight">
                  {isEnglish ? d.day.slice(0, 3) : d.day.slice(0, 4)}
                </span>
              </div>

              {/* Bottom Status Dot or Today Tag */}
              <div className="flex items-center gap-1 mt-0.5">
                {isToday && (
                  <span
                    className={`text-[9px] uppercase px-1 rounded-sm font-extrabold ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-emerald-50 text-emerald-700 border border-emerald-200/60"
                    }`}
                  >
                    {isEnglish ? "Today" : "आज"}
                  </span>
                )}
                {allTasksDone && (
                  <span
                    className={`w-3.5 h-3.5 rounded-full flex items-center justify-center ${
                      isActive ? "bg-white text-[#067A5B]" : "bg-emerald-500 text-white"
                    }`}
                  >
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </span>
                )}
                {!allTasksDone && someTasksDone && (
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                )}
              </div>
            </button>
          );
        })}
      </div>
      {/* Subtle Right Edge Fade Mask for scroll affordance on mobile */}
      <div className="pointer-events-none absolute right-0 top-0 bottom-2 w-6 bg-gradient-to-l from-white/90 to-transparent sm:hidden" />
    </div>
  );
};
