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

  // Auto-scroll active day into view within the container ONLY (isolated, zero ancestor scroll leak)
  useEffect(() => {
    const frameId = requestAnimationFrame(() => {
      if (activeBtnRef.current && containerRef.current) {
        const container = containerRef.current;
        const button = activeBtnRef.current;
        const containerRect = container.getBoundingClientRect();
        const buttonRect = button.getBoundingClientRect();
        const relativeLeft = buttonRect.left - containerRect.left + container.scrollLeft;
        const targetScroll = relativeLeft - container.clientWidth / 2 + button.clientWidth / 2;
        container.scrollLeft = Math.max(0, targetScroll);
      }
    });
    return () => cancelAnimationFrame(frameId);
  }, [activeDayIndex]);

  return (
    <div className="relative w-full max-w-full overflow-hidden bg-white border border-slate-200/90 rounded-3xl p-2 sm:p-2.5 shadow-2xs">
      {/* Left Edge Fade Mask for scroll affordance on mobile */}
      <div className="pointer-events-none absolute left-2 top-2 bottom-2 w-4 bg-gradient-to-r from-white via-white/80 to-transparent z-10 sm:hidden rounded-l-2xl" />

      <div
        ref={containerRef}
        role="tablist"
        aria-label={isEnglish ? "7-Day Study Selector" : "7-दिवसीय अध्ययन चयन"}
        className="w-full max-w-full min-w-0 flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 pt-0.5 px-0.5 scrollbar-none overscroll-x-contain touch-pan-x"
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        {days.map((d, idx) => {
          const isActive = activeDayIndex === idx;
          const isToday = todayIndex === idx;
          const totalTasks = d.tasks.length;
          const completedCount = d.tasks.filter((t) => completedTasks[t.id]).length;
          const allTasksDone = totalTasks > 0 && completedCount === totalTasks;
          const someTasksDone = !allTasksDone && completedCount > 0;

          return (
            <button
              key={d.day}
              ref={isActive ? activeBtnRef : null}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectDay(idx)}
              className={`min-h-[54px] min-w-[68px] sm:min-w-[80px] px-2 py-1.5 rounded-xl sm:rounded-2xl transition-all cursor-pointer flex flex-col items-center justify-between shrink-0 border relative select-none active:scale-95 ${
                isActive
                  ? "bg-[#796AEF] text-white border-[#796AEF] shadow-sm font-extrabold ring-2 ring-[#796AEF]/25"
                  : "bg-slate-50/90 hover:bg-slate-100 text-slate-700 border-slate-200/80 shadow-2xs"
              }`}
            >
              {/* Top Row: Icon & Day Abbreviation */}
              <div className="flex items-center gap-1 w-full justify-center">
                <span className="text-xs leading-none shrink-0">{d.icon}</span>
                <span className="font-sans font-bold tracking-tight text-[11px] sm:text-xs">
                  {isEnglish ? d.day.slice(0, 3) : d.day.slice(0, 4)}
                </span>
              </div>

              {/* Bottom Row: Today indicator, completion checkmark, or progress ratio */}
              <div className="flex items-center justify-center gap-1 mt-0.5 w-full">
                {isToday && (
                  <span
                    className={`text-[8px] uppercase px-1.5 py-0.2 rounded-md font-black tracking-tight ${
                      isActive
                        ? "bg-white/25 text-white"
                        : "bg-[#796AEF]/15 text-[#796AEF]"
                    }`}
                  >
                    {isEnglish ? "Today" : "आज"}
                  </span>
                )}
                {allTasksDone && (
                  <span
                    className={`w-3.5 h-3.5 rounded-full flex items-center justify-center shrink-0 ${
                      isActive ? "bg-white text-[#796AEF]" : "bg-[#796AEF] text-white"
                    }`}
                    title={isEnglish ? "All completed" : "पूर्ण"}
                  >
                    <Check className="w-2.5 h-2.5 stroke-[3.5]" />
                  </span>
                )}
                {!allTasksDone && someTasksDone && (
                  <span
                    className={`text-[9px] font-mono font-bold px-1 rounded-sm ${
                      isActive ? "text-white/80" : "text-[#796AEF] bg-[#796AEF]/10 border border-[#796AEF]/20"
                    }`}
                  >
                    {completedCount}/{totalTasks}
                  </span>
                )}
                {!allTasksDone && !someTasksDone && !isToday && (
                  <span
                    className={`w-1 h-1 rounded-full ${
                      isActive ? "bg-white/50" : "bg-slate-300"
                    }`}
                  />
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Right Edge Fade Mask for scroll affordance on mobile */}
      <div className="pointer-events-none absolute right-2 top-2 bottom-2 w-4 bg-gradient-to-l from-white via-white/80 to-transparent z-10 sm:hidden rounded-r-2xl" />
    </div>
  );
};
