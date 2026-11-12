/**
 * PlannerDaySelector.tsx
 * Horizontal touch-friendly day picker with tactile >= 44px tap targets and status badges.
 * Strict Mobile-First Touch Ergonomics (< 120 LOC).
 */
import React, { useRef, useEffect } from "react";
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
  const containerRef = useRef<HTMLDivElement>(null);
  const activeBtnRef = useRef<HTMLButtonElement>(null);

  // Auto-scroll active day into center view smoothly on mobile
  useEffect(() => {
    if (activeBtnRef.current) {
      activeBtnRef.current.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [activeDayIndex]);

  return (
    <div className="relative">
      {/* Subtle Left Edge Fade Mask for scroll affordance on mobile */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-2 w-5 bg-gradient-to-r from-white via-white/80 to-transparent z-10 sm:hidden" />

      <div
        ref={containerRef}
        className="flex items-center gap-2 overflow-x-auto pb-2 pt-1 px-3 sm:px-1 scrollbar-none scroll-smooth snap-x snap-mandatory scroll-p-3"
      >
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
              ref={isActive ? activeBtnRef : null}
              type="button"
              onClick={() => onSelectDay(idx)}
              className={`min-h-[48px] min-w-[74px] px-3.5 py-2 rounded-2xl text-xs font-bold transition-all cursor-pointer flex flex-col items-center justify-center gap-0.5 shrink-0 border relative snap-center select-none active:scale-90 ${
                isActive
                  ? "bg-[#067A5B] text-white border-[#067A5B] shadow-sm font-extrabold ring-2 ring-emerald-200/90"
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
                    className={`text-[9px] uppercase px-1.5 py-0.2 rounded-md font-extrabold ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-emerald-50 text-emerald-800 border border-emerald-200/70"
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
      <div className="pointer-events-none absolute right-0 top-0 bottom-2 w-6 bg-gradient-to-l from-white via-white/80 to-transparent z-10 sm:hidden" />
    </div>
  );
};
