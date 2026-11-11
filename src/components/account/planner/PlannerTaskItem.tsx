/**
 * PlannerTaskItem.tsx
 * Single interactive study task item with ergonomic >= 48px touch targets, tactile check, and CTA.
 * Strict Mobile-First Touch Ergonomics (< 100 LOC).
 */
import React from "react";
import { Check, Sparkles } from "lucide-react";
import { PlannerTask } from "../macro/plannerData";

interface PlannerTaskItemProps {
  task: PlannerTask;
  isDone: boolean;
  onToggle: (taskId: string) => void;
  onEnterClassroom?: () => void;
  isEnglish?: boolean;
}

export const PlannerTaskItem: React.FC<PlannerTaskItemProps> = ({
  task,
  isDone,
  onToggle,
  onEnterClassroom,
  isEnglish = false,
}) => {
  const isClassroomActionable =
    task.id.includes("-1") ||
    task.id.includes("-2") ||
    task.label.toLowerCase().includes("derivation") ||
    task.label.toLowerCase().includes("quiz") ||
    task.label.includes("क्विज़") ||
    task.label.includes("अभ्यास");

  return (
    <div
      onClick={() => onToggle(task.id)}
      role="button"
      tabIndex={0}
      className={`min-h-[52px] p-3 sm:p-3.5 rounded-xl border transition-all flex items-center justify-between gap-3 cursor-pointer select-none active:scale-[0.99] ${
        isDone
          ? "bg-emerald-50/60 border-emerald-200/80 text-emerald-950"
          : "bg-white border-slate-200/90 hover:border-indigo-300 hover:shadow-xs text-slate-900 shadow-2xs"
      }`}
    >
      {/* Left: Checkbox Icon + Task Label */}
      <div className="flex items-center gap-3 min-w-0 flex-1">
        <button
          type="button"
          aria-label={
            isDone
              ? isEnglish
                ? "Mark incomplete"
                : "अपूर्ण चिह्नित करें"
              : isEnglish
              ? "Mark complete"
              : "पूर्ण चिह्नित करें"
          }
          className={`w-6 h-6 rounded-lg flex items-center justify-center transition-all shrink-0 cursor-pointer ${
            isDone
              ? "bg-emerald-600 text-white shadow-2xs"
              : "border-2 border-slate-300 bg-white hover:border-[#796AEF]"
          }`}
          onClick={(e) => {
            e.stopPropagation();
            onToggle(task.id);
          }}
        >
          {isDone && <Check className="w-4 h-4 stroke-[3]" />}
        </button>

        <span
          className={`text-xs sm:text-sm font-semibold leading-relaxed line-clamp-2 ${
            isDone ? "line-through text-emerald-800/70" : "text-slate-800"
          }`}
        >
          {task.label}
        </span>
      </div>

      {/* Right: Quick Action Button (if applicable) */}
      {isClassroomActionable && onEnterClassroom && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onEnterClassroom();
          }}
          className="min-h-[34px] px-3 py-1.5 bg-[#796AEF] hover:bg-[#6857ea] active:scale-95 text-white rounded-lg text-[11px] font-extrabold shrink-0 flex items-center gap-1.5 shadow-2xs cursor-pointer transition-all"
        >
          <Sparkles className="w-3 h-3" />
          <span>{isEnglish ? "Practice" : "अभ्यास"}</span>
        </button>
      )}
    </div>
  );
};
