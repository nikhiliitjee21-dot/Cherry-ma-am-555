/**
 * WeeklySmartStudyPlannerTile.tsx
 * Personalized 7-Day AI Study Timetable & Daily Revision Planner with interactive task completion.
 * Fully Modular and Touch-Ergonomic (< 200 LOC).
 */
import React, { useState, useMemo } from "react";
import { Sparkles, Lightbulb, Plus, Trash2, Check, Target, Zap } from "lucide-react";
import { getStudyDaysPlan } from "./plannerData";
import { PlannerDaySelector } from "../planner/PlannerDaySelector";
import { PlannerTaskItem } from "../planner/PlannerTaskItem";
import {
  getTodayDayIndex,
  loadPlannerTasks,
  savePlannerTasks,
} from "../planner/plannerUtils";
import { StudentCustomTask } from "../planner/plannerCoverageTypes";
import { dispatchStudyPlanLaunchQuiz } from "../../../services/events/studyPlanQuizEventBus";

export interface WeeklySmartStudyPlannerTileProps {
  subject: string;
  isEnglish?: boolean;
  lowestMetric?: any;
  onEnterClassroom?: () => void;
  onDiscussWithCherry?: (topic: any) => void;
  onOpenKiaraVoice?: () => void;
  onOpenSpeedSprint?: () => void;
  onLaunchQuiz?: (topic: string, subject?: string) => void;
  controlledActiveDay?: number;
  onSelectDay?: (idx: number) => void;
  completedTasksMap?: Record<string, boolean>;
  quizPassedTasks?: Record<string, boolean>;
  onToggleTask?: (taskId: string) => void;
  hideHeader?: boolean;
  customTasks?: StudentCustomTask[];
  onToggleCustomTask?: (taskId: string) => void;
  onRemoveCustomTask?: (taskId: string) => void;
  onOpenAddGoalModal?: () => void;
}


export const WeeklySmartStudyPlannerTile: React.FC<WeeklySmartStudyPlannerTileProps> = ({
  subject,
  isEnglish = false,
  lowestMetric,
  onEnterClassroom,
  onDiscussWithCherry,
  onOpenKiaraVoice,
  onOpenSpeedSprint,
  onLaunchQuiz,
  controlledActiveDay,
  onSelectDay,
  completedTasksMap,
  quizPassedTasks = {},
  onToggleTask,
  hideHeader = false,
  customTasks = [],
  onToggleCustomTask,
  onRemoveCustomTask,
  onOpenAddGoalModal,
}) => {
  const todayIdx = useMemo(() => getTodayDayIndex(), []);
  const [internalDayIndex, setInternalDayIndex] = useState<number>(todayIdx);
  const [internalCompletedTasks, setInternalCompletedTasks] = useState<
    Record<string, boolean>
  >(() => loadPlannerTasks(subject));

  const activeDayIndex = controlledActiveDay !== undefined ? controlledActiveDay : internalDayIndex;
  const completedTasks = completedTasksMap || internalCompletedTasks;

  const customTasksForDay = useMemo(
    () => (customTasks || []).filter((t) => t.targetDay === activeDayIndex),
    [customTasks, activeDayIndex]
  );


  const handleSelectDay = (idx: number) => {
    if (onSelectDay) {
      onSelectDay(idx);
    } else {
      setInternalDayIndex(idx);
    }
  };

  const handleToggleTask = (taskId: string) => {
    if (onToggleTask) {
      onToggleTask(taskId);
    } else {
      setInternalCompletedTasks((prev) => {
        const updated = { ...prev, [taskId]: !prev[taskId] };
        savePlannerTasks(subject, updated);
        return updated;
      });
    }
  };

  const days = useMemo(
    () => getStudyDaysPlan(subject, isEnglish, lowestMetric),
    [subject, isEnglish, lowestMetric]
  );
  const currentDayPlan = days[activeDayIndex] || days[0];

  const completedInCurrentDay = useMemo(
    () => currentDayPlan.tasks.filter((t) => !!completedTasks[t.id]).length,
    [currentDayPlan.tasks, completedTasks]
  );
  const isCurrentDayFullyCompleted =
    currentDayPlan.tasks.length > 0 &&
    completedInCurrentDay === currentDayPlan.tasks.length;

  return (
    <div className="bg-white border border-slate-200/90 rounded-3xl p-3 sm:p-5 shadow-2xs text-left space-y-3.5 sm:space-y-4">
      {/* 1. Header with Focus pill (hidden when embedded inside workspace to save mobile space) */}
      {!hideHeader && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-100/90 text-base">
              📅
            </span>
            <div>
              <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 uppercase tracking-wider font-sans flex items-center gap-1.5">
                <span>{isEnglish ? "Personalized AI Study Timetable" : "व्यक्तिगत AI अध्ययन समय-सारणी"}</span>
              </h4>
              <p className="text-[11px] text-slate-500 font-sans">
                {isEnglish ? (
                  <>
                    Structured 7-day revision regimen aligned with your{" "}
                    <strong className="text-[#067A5B] font-bold">Cognitive Radar</strong> deficits
                  </>
                ) : (
                  <>
                    आपके{" "}
                    <strong className="text-[#067A5B] font-bold">कॉग्निटिव रडार</strong> की कमजोरियों के अनुसार 7-दिवसीय रिवीज़न योजना
                  </>
                )}
              </p>
            </div>
          </div>

          {/* Current Day Focus Badge */}
          <div className="flex items-center gap-2 bg-slate-50 px-3 py-2 rounded-xl border border-slate-200/70 shrink-0 self-start sm:self-auto shadow-2xs">
            <div className="text-right">
              <span className="text-[9.5px] font-sans uppercase font-bold text-slate-400 block leading-tight">
                {isEnglish ? "Focus Goal" : "दैनिक लक्ष्य"}
              </span>
              <span className="text-xs font-bold text-slate-800">
                {currentDayPlan.theme}
              </span>
            </div>
            <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-800 flex items-center justify-center text-sm font-bold border border-emerald-100">
              {currentDayPlan.icon}
            </div>
          </div>
        </div>
      )}

      {/* 2. Touch-friendly Day Selector Strip (>= 48px targets) */}
      <PlannerDaySelector
        days={days}
        activeDayIndex={activeDayIndex}
        todayIndex={todayIdx}
        completedTasks={completedTasks}
        onSelectDay={handleSelectDay}
        isEnglish={isEnglish}
      />

      {/* 3. Selected Day Revision Panel */}
      <div className="bg-slate-50/60 border border-slate-200/70 rounded-2xl sm:rounded-3xl p-3 sm:p-4.5 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-slate-200/60 pb-2.5">
          <div>
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[10.5px] font-black uppercase text-[#067A5B] tracking-wider font-sans">
                {currentDayPlan.day} • {currentDayPlan.theme}
              </span>
              {activeDayIndex === todayIdx && (
                <span className="text-[9px] font-black bg-emerald-100 text-emerald-800 px-2 py-0.2 rounded-full shadow-2xs">
                  {isEnglish ? "TODAY" : "आज"}
                </span>
              )}
            </div>
            <h5 className="text-sm sm:text-base font-extrabold text-slate-900 mt-0.5 tracking-tight">
              {currentDayPlan.title}
            </h5>
          </div>
          <span className="text-[11px] sm:text-xs text-slate-500 font-sans italic">
            {isEnglish ? "Focus: " : "लक्ष्य: "}
            <span className="text-slate-700 font-medium not-italic">{currentDayPlan.focus}</span>
          </span>
        </div>

        {/* Daily Goal Celebration Banner (Subtle & Non-intrusive) */}
        {isCurrentDayFullyCompleted && (
          <div className="flex items-center justify-between gap-3 p-2.5 sm:p-3.5 bg-gradient-to-r from-emerald-500/15 via-teal-500/10 to-emerald-500/15 border border-emerald-300/90 rounded-2xl text-emerald-950 shadow-2xs transition-all animate-in fade-in duration-300">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-xl bg-[#067A5B] text-white flex items-center justify-center shrink-0 shadow-2xs">
                <Sparkles className="w-4 h-4 text-emerald-100 animate-pulse" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-xs sm:text-sm font-black text-emerald-950 font-sans tracking-tight">
                    {isEnglish ? "Daily Goal Achieved!" : "दैनिक लक्ष्य पूर्ण!"}
                  </span>
                  <span className="text-[10px] font-extrabold bg-[#067A5B] text-white px-2 py-0.5 rounded-full uppercase tracking-wider shadow-2xs">
                    +105 XP
                  </span>
                </div>
                <p className="text-[11px] text-emerald-800/90 font-medium font-sans truncate">
                  {isEnglish
                    ? "All 3 study tasks completed for this day. Outstanding dedication!"
                    : "इस दिन के सभी 3 अध्ययन कार्य पूर्ण हुए। शानदार निरंतरता!"}
                </p>
              </div>
            </div>
            <div className="hidden xs:flex items-center gap-1 text-xs font-black text-[#067A5B] bg-white/95 border border-emerald-200/90 px-2.5 py-1 rounded-xl shrink-0 shadow-2xs">
              <span>{completedInCurrentDay} / {currentDayPlan.tasks.length}</span>
              <span className="text-[#067A5B]">✓</span>
            </div>
          </div>
        )}

        {/* Interactive Tasks Checklist with tactile feedback */}
        <div className="space-y-2">
          {currentDayPlan.tasks.map((task) => (
            <PlannerTaskItem
              key={task.id}
              task={task}
              isDone={!!completedTasks[task.id]}
              isPassedInQuiz={!!quizPassedTasks[task.id] || !!task.completedViaQuiz}
              trapTag={task.trapTag}
              onToggle={handleToggleTask}
              onEnterClassroom={onEnterClassroom}
              onDiscussWithCherry={onDiscussWithCherry}
              onOpenKiaraVoice={onOpenKiaraVoice}
              onOpenSpeedSprint={onOpenSpeedSprint}
              onLaunchQuiz={onLaunchQuiz}
              subject={subject}
              isEnglish={isEnglish}
            />
          ))}
        </div>

        {/* Student Custom Goals Section */}
        {customTasksForDay.length > 0 && (
          <div className="space-y-2 pt-2 border-t border-slate-200/60">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5 text-emerald-600" />
                <span>{isEnglish ? "My Custom Goals for Today" : "आज के मेरे व्यक्तिगत लक्ष्य"}</span>
              </span>
              <span className="text-[10px] font-mono font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/80">
                {customTasksForDay.filter((t) => t.isDone).length} / {customTasksForDay.length} {isEnglish ? "done" : "पूर्ण"}
              </span>
            </div>

            <div className="space-y-2">
              {customTasksForDay.map((ct) => (
                <div
                  key={ct.id}
                  onClick={() => onToggleCustomTask && onToggleCustomTask(ct.id)}
                  className={`p-3 sm:p-4 rounded-2xl sm:rounded-3xl border transition-all flex flex-col xs:flex-row xs:items-center justify-between gap-2.5 sm:gap-3 cursor-pointer shadow-2xs select-none active:scale-[0.99] ${
                    ct.isDone
                      ? "bg-emerald-50/60 border-emerald-200/90 text-emerald-950"
                      : "bg-white border-slate-200/90 hover:border-emerald-300 text-slate-900"
                  }`}
                >
                  <div className="flex items-start xs:items-center gap-2 sm:gap-2.5 min-w-0 flex-1">
                    <button
                      type="button"
                      aria-label={ct.isDone ? "Mark incomplete" : "Mark complete"}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (onToggleCustomTask) onToggleCustomTask(ct.id);
                      }}
                      className="min-w-[40px] min-h-[40px] -ml-1 rounded-xl flex items-center justify-center shrink-0 cursor-pointer active:scale-90"
                    >
                      <div
                        className={`w-6.5 h-6.5 rounded-xl flex items-center justify-center transition-all ${
                          ct.isDone
                            ? "bg-[#067A5B] text-white shadow-2xs"
                            : "border-2 border-slate-300 bg-white hover:border-[#067A5B]"
                        }`}
                      >
                        {ct.isDone && <Check className="w-3.5 h-3.5 stroke-[3.5]" />}
                      </div>
                    </button>

                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {/* Subject Badge */}
                        {ct.subject && (
                          <span className="text-[9px] font-mono font-black uppercase px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200/90 shadow-2xs">
                            {ct.subject}
                          </span>
                        )}

                        {ct.trapTag ? (
                          <span className="text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200/90 flex items-center gap-1">
                            <span>⚠️ Trap:</span>
                            <span className="font-extrabold text-amber-950">{ct.trapTag.replace(/_/g, " ")}</span>
                          </span>
                        ) : ct.source === "quiz_remedial" ? (
                          <span className="text-[9px] font-mono font-black uppercase px-1.5 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 flex items-center gap-0.5">
                            <span>⚠️ Trap Remedial</span>
                          </span>
                        ) : (
                          <span className="text-[9px] font-mono font-bold uppercase px-1.5 py-0.2 rounded bg-indigo-50 text-[#796AEF] border border-indigo-100">
                            {ct.goalType}
                          </span>
                        )}

                        {ct.isDone && (ct.completedViaQuiz || ct.source === "quiz_remedial" || quizPassedTasks[ct.id]) && (
                          <span className="text-[9px] font-mono font-black uppercase px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200/90 flex items-center gap-1 shadow-2xs">
                            <Sparkles className="w-2.5 h-2.5 text-emerald-600" />
                            <span>{isEnglish ? "Passed in Quiz (+35 XP)" : "क्विज़ में पास (+35 XP)"}</span>
                          </span>
                        )}

                        <span className="text-[10px] font-mono text-slate-500 font-semibold truncate">
                          • {ct.chapter}
                        </span>
                      </div>
                      <h6
                        className={`text-xs sm:text-[13px] font-bold leading-snug truncate ${
                          ct.isDone ? "line-through text-emerald-800/70" : "text-slate-800"
                        }`}
                      >
                        {ct.topic}
                      </h6>
                      {ct.notes && (
                        <p className="text-[10.5px] text-slate-500 truncate font-sans">
                          {ct.notes}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-1.5 shrink-0 self-end xs:self-center pl-8 xs:pl-0">
                    {/* 1-Tap Solo Quiz Trigger */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (onLaunchQuiz) {
                          onLaunchQuiz(ct.topic, ct.subject || subject);
                        } else {
                          dispatchStudyPlanLaunchQuiz({
                            subject: ct.subject || subject,
                            topic: ct.topic,
                            taskTitle: ct.topic,
                            chapter: ct.chapter,
                            trapTag: ct.trapTag,
                            sourceCategory: ct.source === "quiz_remedial" ? "remedial_gap" : "study_plan",
                            autoStart: true,
                          });
                        }
                      }}
                      className="w-8.5 h-8.5 rounded-full flex items-center justify-center bg-[#796AEF]/10 hover:bg-[#796AEF] text-[#796AEF] hover:text-white transition-all cursor-pointer active:scale-90 shadow-2xs"
                      title={ct.source === "quiz_remedial" ? (isEnglish ? "Retest Trap in Solo Quiz 🎯" : "सोलो क्विज़ में ट्रैप दोबारा परखें 🎯") : (isEnglish ? "Take Solo Quiz on this Goal 🎯" : "इस लक्ष्य का क्विज़ टेस्ट दें 🎯")}
                    >
                      <Zap className="w-4 h-4" />
                    </button>

                    {onDiscussWithCherry && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDiscussWithCherry({
                            topic: ct.topic,
                            subject: ct.subject,
                            question: `Cherry Ma'am, please explain "${ct.topic}" from ${ct.chapter} on the chalkboard for my daily study plan.`,
                            hint: ct.notes,
                          });
                        }}
                        className="w-8.5 h-8.5 rounded-full flex items-center justify-center bg-indigo-50 hover:bg-indigo-600 text-indigo-600 hover:text-white transition-all cursor-pointer active:scale-90 shadow-2xs"
                        title={isEnglish ? "Ask Cherry Ma'am on Chalkboard" : "ब्लैकबोर्ड पर मैम से समझें"}
                      >
                        <Sparkles className="w-4 h-4" />
                      </button>
                    )}

                    {onRemoveCustomTask && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onRemoveCustomTask(ct.id);
                        }}
                        className="w-8.5 h-8.5 rounded-full flex items-center justify-center bg-slate-100 hover:bg-rose-500 text-slate-400 hover:text-white transition-all cursor-pointer active:scale-90 shadow-2xs"
                        title={isEnglish ? "Delete Goal" : "हटाएं"}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Add Goal CTA Button */}
        {onOpenAddGoalModal && (
          <div className="pt-1">
            <button
              type="button"
              onClick={onOpenAddGoalModal}
              className="w-full min-h-[44px] py-2.5 px-3 rounded-2xl border border-dashed border-emerald-300 hover:border-emerald-500 bg-emerald-50/40 hover:bg-emerald-50 text-[#067A5B] text-xs font-bold font-mono transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-[0.99] shadow-2xs"
            >
              <Plus className="w-4 h-4" />
              <span>{isEnglish ? "+ Add Custom Goal for this Day" : "+ इस दिन के लिए नया लक्ष्य जोड़ें"}</span>
            </button>
          </div>
        )}

        {/* Socratic Study Advice & Strategy */}
        <div className="pt-1 flex items-start gap-2.5 text-slate-600 text-[11px] font-medium leading-relaxed bg-white/80 border border-slate-200/80 rounded-2xl sm:rounded-3xl p-3 sm:p-3.5 shadow-2xs">
          <div className="p-1 rounded-lg bg-amber-50 text-amber-600 shrink-0 mt-0.5 border border-amber-200/60">
            <Lightbulb className="w-3.5 h-3.5" />
          </div>
          <span className="min-w-0">
            <strong className="text-slate-800 font-bold">{isEnglish ? "Daily Study Tip: " : "दैनिक अध्ययन सुझाव: "}</strong>
            {isEnglish
              ? "Practice step-by-step active recall without checking solutions first to maximize cognitive retention and board exam confidence."
              : "उत्तर देखने से पहले स्वयं चरणबद्ध हल करने का अभ्यास करें, इससे परीक्षा में आत्मविश्वास और स्मरण शक्ति बढ़ती है।"}
          </span>
        </div>
      </div>
    </div>
  );
};
