/**
 * StudyPlannerWorkspaceView.tsx
 * Dedicated Workspace for Personalized AI Study Timetable & Daily Planner (< 150 LOC).
 * Features Motivational HUD, active streak tracking, touch ergonomics, and safe mobile padding.
 */
import React, { useState, useMemo, useEffect } from "react";
import { Calendar, Sparkles, BookOpen, Plus } from "lucide-react";
import { WeeklySmartStudyPlannerTile } from "./macro/WeeklySmartStudyPlannerTile";
import { PlannerMotivationalHud } from "./planner/PlannerMotivationalHud";
import {
  calculateWeeklyStats,
  getTodayDayIndex,
  loadPlannerTasks,
  savePlannerTasks,
  getCurrentIsoWeek,
  getCurrentWeekDateRange,
  getSavedPlannerWeek,
  savePlannerWeek,
  resetPlannerWeek,
  recordPlannerActivityDate,
} from "./planner/plannerUtils";
import { getStudyDaysPlan } from "./macro/plannerData";
import { useStudyPlanCoverage } from "./planner/useStudyPlanCoverage";
import { SyllabusCoverageDashboard } from "./planner/SyllabusCoverageDashboard";
import { AddCustomGoalModal } from "./planner/AddCustomGoalModal";
import { AiRecommendationsFeed } from "./planner/AiRecommendationsFeed";



export interface StudyPlannerWorkspaceViewProps {
  subject: string;
  studentName?: string;
  grade?: any;
  board?: string;
  isEnglish?: boolean;
  lowestMetric?: any;
  pastSessions?: any[];
  quizAttempts?: any[];
  dashboardStats?: any;
  snapshots?: any[];
  masteredCards?: Record<string, boolean>;
  onEnterClassroom?: () => void;
  onDiscussWithCherry?: (topic: any) => void;
  onOpenKiaraVoice?: () => void;
  onOpenSpeedSprint?: () => void;
}

export const StudyPlannerWorkspaceView: React.FC<StudyPlannerWorkspaceViewProps> = ({
  subject = "Mathematics",
  studentName = "Student",
  grade = "Class 10",
  board = "CBSE",
  isEnglish = false,
  lowestMetric,
  pastSessions,
  quizAttempts = [],
  dashboardStats,
  snapshots = [],
  masteredCards = {},
  onEnterClassroom,
  onDiscussWithCherry,
  onOpenKiaraVoice,
  onOpenSpeedSprint,
}) => {
  const {
    coverageSummary,
    aiRecommendations,
    customTasks,
    addCustomTask,
    adoptAiRecommendation,
    removeCustomTask,
    toggleCustomTask,
  } = useStudyPlanCoverage({
    subject,
    grade,
    quizAttempts,
    pastSessions,
    snapshots,
    masteredCards,
    isEnglish,
  });

  const todayIdx = useMemo(() => getTodayDayIndex(), []);
  const [activeDayIndex, setActiveDayIndex] = useState<number>(todayIdx);
  const [isAddGoalModalOpen, setIsAddGoalModalOpen] = useState<boolean>(false);

  const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>(() =>
    loadPlannerTasks(subject)
  );

  // Sync tasks whenever subject changes to guarantee zero cross-subject bleeding
  useEffect(() => {
    setCompletedTasks(loadPlannerTasks(subject));
  }, [subject]);

  const weekDateRange = useMemo(
    () => getCurrentWeekDateRange(isEnglish),
    [isEnglish]
  );

  const isNewWeekDetected = useMemo(() => {
    const savedWeek = getSavedPlannerWeek(subject);
    const currentWeek = getCurrentIsoWeek();
    return Boolean(
      savedWeek &&
        savedWeek !== currentWeek &&
        Object.keys(completedTasks).length > 0
    );
  }, [subject, completedTasks]);

  const days = useMemo(
    () => getStudyDaysPlan(subject, isEnglish, lowestMetric),
    [subject, isEnglish, lowestMetric]
  );

  const stats = useMemo(
    () => calculateWeeklyStats(days, completedTasks, pastSessions),
    [days, completedTasks, pastSessions]
  );

  const handleToggleTask = (taskId: string) => {
    setCompletedTasks((prev) => {
      const isNowDone = !prev[taskId];
      const updated = { ...prev, [taskId]: isNowDone };
      savePlannerTasks(subject, updated);
      savePlannerWeek(subject, getCurrentIsoWeek());
      if (isNowDone) {
        recordPlannerActivityDate();
        try {
          const earned = Object.values(updated).filter(Boolean).length * 35;
          localStorage.setItem("cherry_study_planner_total_xp", String(earned));
          if (typeof window !== "undefined") {
            window.dispatchEvent(
              new CustomEvent("STUDY_PLANNER_XP_SYNC", { detail: { earnedXp: earned } })
            );
          }
        } catch (_) {}
      }
      return updated;
    });
  };

  const handleResetWeek = () => {
    resetPlannerWeek(subject);
    setCompletedTasks({});
  };

  const handleJumpToToday = () => {
    setActiveDayIndex(todayIdx);
  };

  return (
    <div className="space-y-4 text-left select-none max-w-4xl mx-auto w-full pb-32 sm:pb-16">
      {/* 1. Header Banner: Unified AI Study Plan Status & Academic Context */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-3.5 sm:p-5 shadow-2xs relative overflow-hidden">
        <div className="absolute top-0 right-0 w-36 sm:w-44 h-36 sm:h-44 bg-gradient-to-bl from-emerald-100/40 via-transparent to-transparent pointer-events-none rounded-bl-full" />
        
        <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1.5 min-w-0">
            <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wide bg-emerald-50 text-emerald-800 border border-emerald-200/80 shrink-0">
                <Sparkles className="w-3 h-3 text-emerald-600" />
                {isEnglish ? "AI Adaptive Engine" : "AI अडैप्टिव शेड्यूलर"}
              </span>
              <span className="text-[10.5px] font-mono font-bold text-slate-500 shrink-0">
                {grade} • {board}
              </span>
              {days[activeDayIndex] && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200/70 shrink-0">
                  <span>{days[activeDayIndex].icon}</span>
                  <span className="truncate">{days[activeDayIndex].theme}</span>
                </span>
              )}
            </div>
            
            <h2 className="text-base sm:text-lg font-sans font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
              <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 shrink-0" />
              <span>{isEnglish ? "7-Day Smart Study Timetable" : "7-दिवसीय स्मार्ट स्टडी टाइमटेबल"}</span>
            </h2>
            
            <p className="text-[11.5px] sm:text-xs text-slate-500 font-sans leading-relaxed">
              {isEnglish
                ? `Custom weekly study roadmap for ${subject} aligned with your Cognitive Radar.`
                : `${subject} के लिए कस्टमाइज़्ड साप्ताहिक अभ्यास योजना (कॉग्निटिव रडार अनुसार)।`}
            </p>
          </div>

          {/* Quick Action CTAs */}
          <div className="flex items-center gap-2 flex-wrap self-start sm:self-auto shrink-0">
            <button
              type="button"
              onClick={() => setIsAddGoalModalOpen(true)}
              className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-3.5 py-2 min-h-[44px] bg-emerald-50 hover:bg-emerald-100 text-[#067A5B] border border-emerald-300 text-xs font-bold font-mono rounded-xl shadow-2xs transition-all cursor-pointer active:scale-95"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{isEnglish ? "+ Custom Goal" : "+ नया लक्ष्य"}</span>
            </button>

            {onEnterClassroom && (
              <button
                type="button"
                onClick={onEnterClassroom}
                className="inline-flex items-center justify-center gap-2 px-3.5 sm:px-4 py-2 min-h-[44px] bg-[#067A5B] hover:bg-[#056E52] active:scale-95 text-white text-xs font-extrabold rounded-xl shadow-xs transition-all cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>{isEnglish ? "Open Classroom" : "क्लासरूम खोलें"}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 2. Motivational HUD: Weekly Completion, Streak, and XP Meter */}
      <PlannerMotivationalHud
        stats={stats}
        isEnglish={isEnglish}
        onJumpToToday={handleJumpToToday}
        isViewingToday={activeDayIndex === todayIdx}
        weekDateRange={weekDateRange}
        onResetWeek={handleResetWeek}
        isNewWeekDetected={isNewWeekDetected}
        subject={subject}
      />

      {/* 2.5 Syllabus Mastery & Coverage Matrix (4-Bucket Status Overview) */}
      <SyllabusCoverageDashboard
        coverageSummary={coverageSummary}
        subject={subject}
        isEnglish={isEnglish}
        onDiscussWithCherry={onDiscussWithCherry}
        onEnterClassroom={onEnterClassroom}
        onOpenSpeedSprint={onOpenSpeedSprint}
      />

      {/* 2.7 AI Smart Recommendations Feed (Synthesized from Solo Quiz Telemetry & Spaced Retention) */}
      <AiRecommendationsFeed
        aiRecommendations={aiRecommendations}
        customTasks={customTasks}
        onAdopt={adoptAiRecommendation}
        onDiscussWithCherry={onDiscussWithCherry}
        onOpenSpeedSprint={onOpenSpeedSprint}
        onEnterClassroom={onEnterClassroom}
        activeDayIndex={activeDayIndex}
        isEnglish={isEnglish}
      />

      {/* 3. Interactive Weekly 7-Day Study Planner Tile (Clean & Mobile-First) */}
      <WeeklySmartStudyPlannerTile
        subject={subject}
        isEnglish={isEnglish}
        lowestMetric={lowestMetric}
        onEnterClassroom={onEnterClassroom}
        onDiscussWithCherry={onDiscussWithCherry}
        onOpenKiaraVoice={onOpenKiaraVoice}
        onOpenSpeedSprint={onOpenSpeedSprint}
        controlledActiveDay={activeDayIndex}
        onSelectDay={setActiveDayIndex}
        completedTasksMap={completedTasks}
        onToggleTask={handleToggleTask}
        hideHeader={true}
        customTasks={customTasks}
        onToggleCustomTask={toggleCustomTask}
        onRemoveCustomTask={removeCustomTask}
        onOpenAddGoalModal={() => setIsAddGoalModalOpen(true)}
      />

      {/* 4. Student Custom Goal Creator Modal */}
      <AddCustomGoalModal
        isOpen={isAddGoalModalOpen}
        onClose={() => setIsAddGoalModalOpen(false)}
        subject={subject}
        defaultDayIndex={activeDayIndex}
        isEnglish={isEnglish}
        onAddGoal={(goal) => {
          addCustomTask(goal);
        }}
      />
    </div>
  );
};


export default StudyPlannerWorkspaceView;
