import React from "react";
import { Check, Sparkles, MessageSquare, Headphones, Zap } from "lucide-react";
import { PlannerTask } from "../macro/plannerData";

interface PlannerTaskItemProps {
  task: PlannerTask;
  isDone: boolean;
  onToggle: (taskId: string) => void;
  onEnterClassroom?: () => void;
  onDiscussWithCherry?: (topic: any) => void;
  onOpenKiaraVoice?: () => void;
  onOpenSpeedSprint?: () => void;
  subject?: string;
  isEnglish?: boolean;
}

export const PlannerTaskItem: React.FC<PlannerTaskItemProps> = ({
  task,
  isDone,
  onToggle,
  onEnterClassroom,
  onDiscussWithCherry,
  onOpenKiaraVoice,
  onOpenSpeedSprint,
  subject = "Mathematics",
  isEnglish = false,
}) => {
  const isCherryAction =
    task.id === "thu-2" ||
    task.label.toLowerCase().includes("cherry") ||
    task.label.includes("चेरी");

  const isKiaraAction =
    task.id === "sun-2" ||
    task.label.toLowerCase().includes("kiara") ||
    task.label.includes("कियारा");

  const isSprintAction =
    task.id === "fri-1" ||
    task.label.toLowerCase().includes("speed sprint") ||
    task.label.includes("स्पीड स्प्रिंट");

  const isClassroomActionable =
    !isCherryAction &&
    !isKiaraAction &&
    !isSprintAction &&
    (task.id.includes("-1") ||
      task.id.includes("-2") ||
      task.label.toLowerCase().includes("derivation") ||
      task.label.toLowerCase().includes("quiz") ||
      task.label.includes("क्विज़") ||
      task.label.includes("अभ्यास"));

  return (
    <div
      onClick={() => onToggle(task.id)}
      role="button"
      tabIndex={0}
      className={`min-h-[54px] p-3 sm:p-3.5 rounded-2xl border transition-all flex items-center justify-between gap-2.5 sm:gap-3 cursor-pointer select-none active:scale-[0.985] ${
        isDone
          ? "bg-emerald-50/70 border-emerald-200/90 text-emerald-950 shadow-2xs"
          : "bg-white border-slate-200/90 hover:border-emerald-300 hover:shadow-xs text-slate-900 shadow-2xs"
      }`}
    >
      {/* Left: Checkbox Icon + Task Label */}
      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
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
          className={`w-7 h-7 rounded-xl flex items-center justify-center transition-all shrink-0 cursor-pointer active:scale-90 ${
            isDone
              ? "bg-[#067A5B] text-white shadow-2xs"
              : "border-2 border-slate-300 bg-white hover:border-[#067A5B]"
          }`}
          onClick={(e) => {
            e.stopPropagation();
            onToggle(task.id);
          }}
        >
          {isDone && <Check className="w-4 h-4 stroke-[3.5] animate-in zoom-in-75 duration-200" />}
        </button>

        <span
          className={`text-xs sm:text-sm font-semibold leading-snug line-clamp-2 ${
            isDone ? "line-through text-emerald-800/70" : "text-slate-800"
          }`}
        >
          {task.label}
        </span>
      </div>

      {/* Right: Specialized Action Buttons with Mobile-First Touch Ergonomics */}
      {/* 1. Cherry AI Doubt Solver Action */}
      {isCherryAction && onDiscussWithCherry && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            const cleanLabel = task.label.replace(/^Review |^Practice |^Take |^Run through |^Solve /i, "");
            onDiscussWithCherry({
              topic: `${subject}: ${cleanLabel}`,
              subject: subject,
              question: `Cherry Ma'am, please explain "${cleanLabel}" on the chalkboard for my scheduled daily study goal.`,
              hint: `Scheduled study goal: ${task.label}`,
            });
          }}
          className={`min-h-[38px] px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-bold shrink-0 flex items-center gap-1.5 shadow-2xs cursor-pointer transition-all active:scale-90 ${
            isDone
              ? "bg-rose-50/80 hover:bg-rose-100 text-rose-700 border border-rose-200/90"
              : "bg-rose-600 hover:bg-rose-700 text-white shadow-xs"
          }`}
          title={isEnglish ? "Ask Cherry Ma'am" : "चेरी मैम से पूछें"}
        >
          <MessageSquare className="w-3.5 h-3.5 shrink-0" />
          <span>
            {isDone
              ? isEnglish
                ? "Re-ask"
                : "पुनः पूछें"
              : isEnglish
              ? "Ask Cherry"
              : "चेरी मैम"}
          </span>
        </button>
      )}

      {/* 2. Kiara AI Counselor Action */}
      {isKiaraAction && onOpenKiaraVoice && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpenKiaraVoice();
          }}
          className={`min-h-[38px] px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-bold shrink-0 flex items-center gap-1.5 shadow-2xs cursor-pointer transition-all active:scale-90 ${
            isDone
              ? "bg-emerald-50/80 hover:bg-emerald-100 text-emerald-800 border border-emerald-200/90"
              : "bg-[#067A5B] hover:bg-[#05654b] text-white shadow-xs"
          }`}
          title={isEnglish ? "Consult Kiara AI" : "कियारा AI काउंसलर"}
        >
          <Headphones className="w-3.5 h-3.5 shrink-0" />
          <span>
            {isDone
              ? isEnglish
                ? "Review"
                : "समीक्षा"
              : isEnglish
              ? "Kiara AI"
              : "कियारा AI"}
          </span>
        </button>
      )}

      {/* 3. Speed Sprint Simulator Action */}
      {isSprintAction && onOpenSpeedSprint && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpenSpeedSprint();
          }}
          className={`min-h-[38px] px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-bold shrink-0 flex items-center gap-1.5 shadow-2xs cursor-pointer transition-all active:scale-90 ${
            isDone
              ? "bg-amber-50/80 hover:bg-amber-100 text-amber-800 border border-amber-200/90"
              : "bg-amber-600 hover:bg-amber-700 text-white shadow-xs"
          }`}
          title={isEnglish ? "Launch Speed Sprint" : "स्पीड स्प्रिंट खोलें"}
        >
          <Zap className="w-3.5 h-3.5 shrink-0" />
          <span>
            {isDone
              ? isEnglish
                ? "Sprint Again"
                : "पुनः स्प्रिंट"
              : isEnglish
              ? "Sprint"
              : "स्प्रिंट"}
          </span>
        </button>
      )}

      {/* 4. Classroom Practice Action */}
      {isClassroomActionable && onEnterClassroom && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onEnterClassroom();
          }}
          className={`min-h-[38px] px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-bold shrink-0 flex items-center gap-1.5 shadow-2xs cursor-pointer transition-all active:scale-90 ${
            isDone
              ? "bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200/90"
              : "bg-[#796AEF] hover:bg-[#6857ea] text-white shadow-xs"
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 shrink-0" />
          <span>
            {isDone
              ? isEnglish
                ? "Practice Again"
                : "पुनः अभ्यास"
              : isEnglish
              ? "Practice"
              : "अभ्यास"}
          </span>
        </button>
      )}
    </div>
  );
};
