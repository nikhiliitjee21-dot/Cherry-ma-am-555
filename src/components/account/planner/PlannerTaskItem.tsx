import React from "react";
import { Check, Sparkles, MessageSquare, Headphones, Zap } from "lucide-react";
import { PlannerTask } from "../macro/plannerData";
import { dispatchStudyPlanLaunchQuiz } from "../../../services/events/studyPlanQuizEventBus";

interface PlannerTaskItemProps {
  task: PlannerTask;
  isDone: boolean;
  isPassedInQuiz?: boolean;
  trapTag?: string;
  onToggle: (taskId: string) => void;
  onEnterClassroom?: () => void;
  onDiscussWithCherry?: (topic: any) => void;
  onOpenKiaraVoice?: () => void;
  onOpenSpeedSprint?: () => void;
  onLaunchQuiz?: (topic: string) => void;
  subject?: string;
  isEnglish?: boolean;
}

export const PlannerTaskItem: React.FC<PlannerTaskItemProps> = ({
  task,
  isDone,
  isPassedInQuiz = false,
  trapTag,
  onToggle,
  onEnterClassroom,
  onDiscussWithCherry,
  onOpenKiaraVoice,
  onOpenSpeedSprint,
  onLaunchQuiz,
  subject = "Mathematics",
  isEnglish = false,
}) => {
  const activeTrap = trapTag || task.trapTag;
  const hasPassedInQuiz = isPassedInQuiz || !!task.completedViaQuiz;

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

  const isQuizAction =
    !isCherryAction &&
    !isKiaraAction &&
    !isSprintAction &&
    (task.label.toLowerCase().includes("quiz") ||
      task.label.toLowerCase().includes("test") ||
      task.label.includes("क्विज़") ||
      task.label.includes("परीक्षा") ||
      task.id.includes("quiz"));

  const isClassroomActionable =
    !isCherryAction &&
    !isKiaraAction &&
    !isSprintAction &&
    !isQuizAction &&
    (task.id.includes("-1") ||
      task.id.includes("-2") ||
      task.label.toLowerCase().includes("derivation") ||
      task.label.includes("अभ्यास"));

  return (
    <div
      onClick={() => onToggle(task.id)}
      role="button"
      tabIndex={0}
      className={`min-h-[54px] p-2.5 sm:p-3.5 rounded-2xl border transition-all flex flex-col xs:flex-row xs:items-center justify-between gap-2.5 sm:gap-3 cursor-pointer select-none active:scale-[0.99] ${
        isDone
          ? "bg-emerald-50/50 border-emerald-200/90 text-emerald-950 shadow-2xs"
          : "bg-white border-slate-200/90 hover:border-emerald-300 hover:shadow-xs text-slate-900 shadow-2xs"
      }`}
    >
      {/* Left: Ergonomic Checkbox + Task Label & Badges */}
      <div className="flex items-start xs:items-center gap-2 sm:gap-2.5 min-w-0 flex-1">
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
          className="min-w-[42px] min-h-[42px] -ml-1 rounded-xl flex items-center justify-center shrink-0 cursor-pointer active:scale-90"
          onClick={(e) => {
            e.stopPropagation();
            onToggle(task.id);
          }}
        >
          <div
            className={`w-6 h-6 rounded-lg flex items-center justify-center transition-all ${
              isDone
                ? "bg-[#067A5B] text-white shadow-2xs"
                : "border-2 border-slate-300 bg-white hover:border-[#067A5B]"
            }`}
          >
            {isDone && <Check className="w-3.5 h-3.5 stroke-[3.5] animate-in zoom-in-75 duration-150" />}
          </div>
        </button>

        <div className="min-w-0 space-y-1 flex-1 pt-0.5 xs:pt-0">
          <span
            className={`text-xs sm:text-[13px] font-semibold leading-relaxed block break-words ${
              isDone ? "line-through text-emerald-900/65" : "text-slate-800"
            }`}
          >
            {task.label}
          </span>

          {/* Badges Container: Neatly stacked below label on mobile */}
          {(isDone && hasPassedInQuiz || activeTrap) && (
            <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
              {/* Auto-completed in Quiz Badge */}
              {isDone && hasPassedInQuiz && (
                <span className="text-[9px] font-mono font-black uppercase px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200/90 flex items-center gap-1 shadow-2xs shrink-0">
                  <Sparkles className="w-2.5 h-2.5 text-emerald-600" />
                  <span>{isEnglish ? "Passed in Quiz (+35 XP)" : "क्विज़ में पास (+35 XP)"}</span>
                </span>
              )}

              {/* Targeted Misconception / Trap Chip */}
              {activeTrap && (
                <span className="text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 rounded bg-amber-50 text-amber-900 border border-amber-200/90 flex items-center gap-1 shrink-0">
                  <span>⚠️ Trap:</span>
                  <span className="font-extrabold text-amber-950">{activeTrap.replace(/_/g, " ")}</span>
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Right: Specialized Action Buttons with Mobile-First Touch Ergonomics */}
      <div className="flex items-center justify-end gap-1.5 sm:gap-2 shrink-0 self-end xs:self-center pl-9 xs:pl-0">
        {/* Quick Quiz 1-tap trigger for non-quiz tasks */}
        {!isQuizAction && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              const cleanTopic = task.label
                .replace(/^Take |^Practice |^Solve |^Complete |^Review |^Read |^Understand /i, "")
                .trim();
              if (onLaunchQuiz) {
                onLaunchQuiz(cleanTopic);
              } else {
                dispatchStudyPlanLaunchQuiz({
                  subject,
                  topic: cleanTopic,
                  taskTitle: task.label,
                  trapTag: activeTrap,
                  sourceCategory: activeTrap ? "remedial_gap" : "study_plan",
                  autoStart: true,
                });
              }
            }}
            className="w-8 h-8 sm:w-8.5 sm:h-8.5 rounded-xl bg-slate-50 hover:bg-purple-50 text-slate-400 hover:text-[#796AEF] border border-slate-200/80 hover:border-purple-200/90 flex items-center justify-center transition-all cursor-pointer active:scale-90 shadow-2xs shrink-0"
            title={isEnglish ? `Test yourself on "${task.label}" 🎯` : `इस टॉपिक पर सोलो क्विज़ दें 🎯`}
          >
            <Zap className="w-3.5 h-3.5" />
          </button>
        )}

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
            className={`min-h-[38px] px-2.5 sm:px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-bold shrink-0 flex items-center gap-1.5 shadow-2xs cursor-pointer transition-all active:scale-95 ${
              isDone
                ? "bg-rose-50/80 hover:bg-rose-100 text-rose-700 border border-rose-200/90"
                : "bg-rose-600 hover:bg-rose-700 text-white shadow-xs"
            }`}
            title={isEnglish ? "Ask Cherry Ma'am" : "चेरी मैम से पूछें"}
          >
            <MessageSquare className="w-3.5 h-3.5 shrink-0" />
            <span>
              {isEnglish
                ? isDone ? "Re-ask" : "Ask Cherry"
                : isDone ? "पुनः पूछें" : "चेरी मैम"}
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
            className={`min-h-[38px] px-2.5 sm:px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-bold shrink-0 flex items-center gap-1.5 shadow-2xs cursor-pointer transition-all active:scale-95 ${
              isDone
                ? "bg-emerald-50/80 hover:bg-emerald-100 text-emerald-800 border border-emerald-200/90"
                : "bg-[#067A5B] hover:bg-[#05654b] text-white shadow-xs"
            }`}
            title={isEnglish ? "Consult Kiara AI" : "कियारा AI काउंसलर"}
          >
            <Headphones className="w-3.5 h-3.5 shrink-0" />
            <span>
              {isEnglish
                ? isDone ? "Review" : "Kiara AI"
                : isDone ? "समीक्षा" : "कियारा AI"}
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
            className={`min-h-[38px] px-2.5 sm:px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-bold shrink-0 flex items-center gap-1.5 shadow-2xs cursor-pointer transition-all active:scale-95 ${
              isDone
                ? "bg-amber-50/80 hover:bg-amber-100 text-amber-800 border border-amber-200/90"
                : "bg-amber-600 hover:bg-amber-700 text-white shadow-xs"
            }`}
            title={isEnglish ? "Launch Speed Sprint" : "स्पीड स्प्रिंट खोलें"}
          >
            <Zap className="w-3.5 h-3.5 shrink-0" />
            <span>
              {isEnglish
                ? isDone ? "Sprint" : "Sprint"
                : isDone ? "पुनः स्प्रिंट" : "स्प्रिंट"}
            </span>
          </button>
        )}

        {/* 4. Solo Quiz Test Me Action */}
        {isQuizAction && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              const cleanTopic = task.label
                .replace(/^Take |^Practice |^Solve |^Complete |^Review |^5-min |^10-min /i, "")
                .trim();
              if (onLaunchQuiz) {
                onLaunchQuiz(cleanTopic);
              } else {
                dispatchStudyPlanLaunchQuiz({
                  subject,
                  topic: cleanTopic,
                  taskTitle: task.label,
                  trapTag: activeTrap,
                  sourceCategory: activeTrap ? "remedial_gap" : "study_plan",
                  autoStart: true,
                });
              }
            }}
            className={`min-h-[40px] px-2.5 sm:px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-bold shrink-0 flex items-center gap-1.5 shadow-2xs cursor-pointer transition-all active:scale-95 ${
              isDone
                ? "bg-purple-50/80 hover:bg-purple-100 text-purple-700 border border-purple-200/90"
                : "bg-[#796AEF] hover:bg-[#6857ea] text-white shadow-xs"
            }`}
            title={isEnglish ? "Launch Solo Quiz Test" : "सोलो क्विज़ शुरू करें"}
          >
            <Zap className="w-3.5 h-3.5 shrink-0" />
            <span>
              {isEnglish
                ? isDone ? "Re-Test 🎯" : "Test Me 🎯"
                : isDone ? "पुनः टेस्ट 🎯" : "टेस्ट दें 🎯"}
            </span>
          </button>
        )}

        {/* 5. Classroom Practice Action */}
        {isClassroomActionable && onEnterClassroom && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onEnterClassroom();
            }}
            className={`min-h-[40px] px-2.5 sm:px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-bold shrink-0 flex items-center gap-1.5 shadow-2xs cursor-pointer transition-all active:scale-95 ${
              isDone
                ? "bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200/90"
                : "bg-[#796AEF] hover:bg-[#6857ea] text-white shadow-xs"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>
              {isEnglish
                ? isDone ? "Practice" : "Practice"
                : isDone ? "पुनः अभ्यास" : "अभ्यास"}
            </span>
          </button>
        )}
      </div>
    </div>
  );
};
