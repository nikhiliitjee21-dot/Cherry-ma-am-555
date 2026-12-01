/**
 * StudyPlannerWorkspaceView.tsx
 * Dedicated Workspace for Personalized AI Study Timetable & Daily Planner (< 150 LOC).
 * Features Motivational HUD, active streak tracking, touch ergonomics, and safe mobile padding.
 */
import React, { useState, useMemo, useEffect } from "react";
import { Calendar, Sparkles, BookOpen, Plus, BarChart3, Brain, ArrowRight } from "lucide-react";
import { WeeklySmartStudyPlannerTile } from "./macro/WeeklySmartStudyPlannerTile";
import { PlannerMotivationalHud } from "./planner/PlannerMotivationalHud";
import {
  calculateWeeklyStats,
  getTodayDayIndex,
  loadPlannerTasks,
  savePlannerTasks,
  loadQuizPassedTasks,
  saveQuizPassedTasks,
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
import { subscribeToQuizCompletedTaskSync } from "../../services/events/studyPlanQuizEventBus";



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
  const [plannerSubTab, setPlannerSubTab] = useState<"timetable" | "ai_insights" | "syllabus">("timetable");

  const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>(() =>
    loadPlannerTasks(subject)
  );

  const [quizPassedTasks, setQuizPassedTasks] = useState<Record<string, boolean>>(() =>
    loadQuizPassedTasks(subject)
  );

  // Sync tasks whenever subject changes to guarantee zero cross-subject bleeding
  useEffect(() => {
    setCompletedTasks(loadPlannerTasks(subject));
    setQuizPassedTasks(loadQuizPassedTasks(subject));
  }, [subject]);

  const days = useMemo(
    () => getStudyDaysPlan(subject, isEnglish, lowestMetric),
    [subject, isEnglish, lowestMetric]
  );

  // Auto-mark timetable schedule tasks completed when student passes a solo quiz on the matching topic
  useEffect(() => {
    const unsubscribe = subscribeToQuizCompletedTaskSync((payload) => {
      if (!payload.passed) return;
      const subjNorm = subject.toLowerCase();
      const payloadSubjNorm = (payload.subject || "").toLowerCase();
      if (payloadSubjNorm && !subjNorm.includes(payloadSubjNorm) && !payloadSubjNorm.includes(subjNorm)) {
        return;
      }

      const targetTopics = [payload.topic, ...(payload.concepts || [])]
        .filter(Boolean)
        .map((t) => t.toLowerCase());

      // Search matching task in days
      let matchedTaskId: string | null = null;

      for (const day of days) {
        for (const task of day.tasks) {
          if (!completedTasks[task.id]) {
            const title = task.title.toLowerCase();
            const desc = (task.desc || "").toLowerCase();
            const matches = targetTopics.some(
              (target) => title.includes(target) || target.includes(title) || desc.includes(target)
            );
            if (matches) {
              matchedTaskId = task.id;
              break;
            }
          }
        }
        if (matchedTaskId) break;
      }

      if (matchedTaskId) {
        setCompletedTasks((prev) => {
          if (prev[matchedTaskId]) return prev;
          const updated = { ...prev, [matchedTaskId]: true };
          savePlannerTasks(subject, updated);
          savePlannerWeek(subject, getCurrentIsoWeek());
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
          return updated;
        });

        setQuizPassedTasks((prev) => {
          if (prev[matchedTaskId]) return prev;
          const updated = { ...prev, [matchedTaskId]: true };
          saveQuizPassedTasks(subject, updated);
          return updated;
        });
      }
    });

    return () => {
      unsubscribe();
    };
  }, [days, completedTasks, subject]);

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

  // Prevent horizontal page shift on mount
  useEffect(() => {
    window.scrollTo({ left: 0 });
    if (typeof document !== "undefined") {
      document.documentElement.scrollLeft = 0;
      document.body.scrollLeft = 0;
      const frame = document.getElementById("studyverse-mobile-frame");
      if (frame) frame.scrollLeft = 0;
    }
  }, []);

  return (
    <div className="space-y-3.5 py-1 animate-fade-in text-left select-none max-w-md sm:max-w-lg mx-auto w-full max-w-full pb-32 sm:pb-20 overflow-x-clip px-1">
      {/* 1. Signature Hero Bento Card: 7-Day AI Study Plan (Exact App Brand Violet Theme) */}
      <div className="group relative bg-[#796AEF] rounded-3xl p-5 text-white shadow-md shadow-[#796AEF]/25 transition-all duration-200 overflow-hidden">
        {/* Subtle Ambient Decorative Glow */}
        <div className="absolute -top-12 -right-12 w-32 h-32 bg-white/10 rounded-full blur-xl pointer-events-none" />

        <div className="relative z-10 space-y-3.5">
          {/* Top Row: Icon + Title/Subtitle + Academic Pill */}
          <div className="flex items-start justify-between gap-2.5">
            <div className="flex items-center gap-2.5 min-w-0 flex-1">
              <div className="w-11 h-11 xs:w-12 xs:h-12 rounded-2xl bg-white text-[#796AEF] flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform">
                <Calendar className="w-5.5 h-5.5 xs:w-6 xs:h-6 text-[#796AEF]" />
              </div>
              <div className="min-w-0 flex-1">
                <h4 className="text-base sm:text-lg font-black tracking-tight text-white leading-tight">
                  7–Day AI
                  <span className="block font-black">Study Plan</span>
                </h4>
                <div className="text-[11px] xs:text-xs font-semibold text-white/85 tracking-tight mt-0.5 truncate">
                  Smart Timetable · {subject}
                </div>
              </div>
            </div>

            {/* Academic Board / Mode Badge */}
            <span className="text-[10px] xs:text-[11px] font-bold px-2.5 py-1 rounded-full bg-white/15 text-white border border-white/20 backdrop-blur-xs shrink-0 flex items-center gap-1.5 shadow-2xs mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>{grade} · {board}</span>
            </span>
          </div>

          {/* Description */}
          <p className="text-xs font-medium text-white/90 leading-relaxed">
            {isEnglish
              ? `Structured 7-day revision regimen aligned with your Cognitive Radar deficits in ${subject}.`
              : `${subject} के कॉग्निटिव रडार कमजोरियों के अनुसार 7-दिवसीय वैयक्तिकृत रिवीजन प्लान।`}
          </p>

          {/* Action CTAs */}
          <div className="grid grid-cols-2 gap-2 pt-0.5">
            <button
              type="button"
              onClick={() => setIsAddGoalModalOpen(true)}
              className="py-3 px-3 rounded-2xl bg-white/15 hover:bg-white/25 text-white border border-white/25 font-black text-xs sm:text-sm tracking-wide shadow-2xs flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 transition-all"
            >
              <Plus className="w-4 h-4 text-white" />
              <span className="truncate">{isEnglish ? "+ Custom Goal" : "+ नया लक्ष्य"}</span>
            </button>

            {onEnterClassroom ? (
              <button
                type="button"
                onClick={onEnterClassroom}
                className="py-3 px-3 rounded-2xl bg-white hover:bg-slate-50 text-[#796AEF] font-black text-xs sm:text-sm tracking-wide shadow-xs flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 transition-all"
              >
                <span className="truncate">{isEnglish ? "Open Classroom" : "क्लासरूम"}</span>
                <ArrowRight className="w-4 h-4 text-[#796AEF]" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleJumpToToday}
                className="py-3 px-3 rounded-2xl bg-white hover:bg-slate-50 text-[#796AEF] font-black text-xs sm:text-sm tracking-wide shadow-xs flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 transition-all"
              >
                <span className="truncate">{isEnglish ? "Today's Tasks" : "आज के टास्क"}</span>
                <ArrowRight className="w-4 h-4 text-[#796AEF]" />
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

      {/* 2.3 Mobile-First Smart Viewport Segmented Control */}
      <div className="bg-slate-100/90 p-1 sm:p-1.5 rounded-2xl border border-slate-200/80 flex items-center gap-1 select-none">
        <button
          type="button"
          onClick={() => setPlannerSubTab("timetable")}
          className={`flex-1 min-h-[42px] sm:min-h-[46px] px-1.5 sm:px-3 py-1.5 rounded-xl text-[11.5px] sm:text-sm font-bold flex items-center justify-center gap-1 sm:gap-2 transition-all cursor-pointer ${
            plannerSubTab === "timetable"
              ? "bg-white text-slate-900 shadow-2xs border border-slate-200/70 font-extrabold"
              : "text-slate-600 hover:text-slate-900 hover:bg-white/40"
          }`}
        >
          <Calendar className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 ${plannerSubTab === "timetable" ? "text-[#796AEF]" : "text-slate-500"}`} />
          <span className="hidden xs:inline truncate">{isEnglish ? "7-Day Timetable" : "7-दिन टाइमटेबल"}</span>
          <span className="xs:hidden truncate">{isEnglish ? "Timetable" : "टाइमटेबल"}</span>
        </button>

        <button
          type="button"
          onClick={() => setPlannerSubTab("ai_insights")}
          className={`flex-1 min-h-[42px] sm:min-h-[46px] px-1.5 sm:px-3 py-1.5 rounded-xl text-[11.5px] sm:text-sm font-bold flex items-center justify-center gap-1 sm:gap-2 transition-all cursor-pointer relative ${
            plannerSubTab === "ai_insights"
              ? "bg-white text-slate-900 shadow-2xs border border-slate-200/70 font-extrabold"
              : "text-slate-600 hover:text-slate-900 hover:bg-white/40"
          }`}
        >
          <Brain className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 ${plannerSubTab === "ai_insights" ? "text-[#796AEF]" : "text-slate-500"}`} />
          <span className="hidden xs:inline truncate">{isEnglish ? "AI Diagnostics" : "AI सुझाव"}</span>
          <span className="xs:hidden truncate">{isEnglish ? "AI Insights" : "सुझाव"}</span>
          {aiRecommendations.length > 0 && (
            <span className="inline-flex items-center justify-center min-w-[16px] h-[16px] px-1 text-[9px] font-black rounded-full bg-[#796AEF] text-white leading-none shrink-0 shadow-2xs">
              {aiRecommendations.length}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => setPlannerSubTab("syllabus")}
          className={`flex-1 min-h-[42px] sm:min-h-[46px] px-1.5 sm:px-3 py-1.5 rounded-xl text-[11.5px] sm:text-sm font-bold flex items-center justify-center gap-1 sm:gap-2 transition-all cursor-pointer ${
            plannerSubTab === "syllabus"
              ? "bg-white text-slate-900 shadow-2xs border border-slate-200/70 font-extrabold"
              : "text-slate-600 hover:text-slate-900 hover:bg-white/40"
          }`}
        >
          <BarChart3 className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 ${plannerSubTab === "syllabus" ? "text-[#796AEF]" : "text-slate-500"}`} />
          <span className="hidden xs:inline truncate">{isEnglish ? "Syllabus Matrix" : "पाठ्यक्रम स्थिति"}</span>
          <span className="xs:hidden truncate">{isEnglish ? "Syllabus" : "सिलेबस"}</span>
          <span className="hidden sm:inline-flex text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-[#796AEF]/10 text-[#796AEF] border border-[#796AEF]/20 shrink-0">
            {coverageSummary.masteryPercent}%
          </span>
        </button>
      </div>

      {/* 3. Tab Content Viewport */}
      {plannerSubTab === "timetable" && (
        <div className="space-y-4">
          {aiRecommendations.length > 0 && (
            <div className="bg-gradient-to-r from-[#796AEF]/10 via-indigo-500/5 to-transparent border border-[#796AEF]/20 rounded-xl p-3 flex items-center justify-between gap-3 shadow-2xs">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-[#796AEF] text-white flex items-center justify-center shrink-0 shadow-2xs">
                  <Brain className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-900 truncate">
                    {isEnglish
                      ? `${aiRecommendations.length} AI Diagnostic Action${aiRecommendations.length > 1 ? "s" : ""} Available`
                      : `${aiRecommendations.length} AI उपचारात्मक सुझाव उपलब्ध हैं`}
                  </p>
                  <p className="text-[11px] text-slate-600 truncate">
                    {isEnglish
                      ? "Targeted study tasks recommended from your quiz & retention telemetry."
                      : "क्विज़ व मेमोरी परफॉर्मेंस के आधार पर सुझाई गई गतिविधियाँ।"}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPlannerSubTab("ai_insights")}
                className="shrink-0 min-h-[38px] px-3 py-1.5 bg-white hover:bg-[#796AEF]/10 text-[#796AEF] border border-[#796AEF]/30 text-xs font-bold rounded-lg flex items-center gap-1 shadow-2xs transition-all cursor-pointer active:scale-95"
              >
                <span>{isEnglish ? "Review" : "देखें"}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#796AEF]" />
              </button>
            </div>
          )}

          {/* Interactive Weekly 7-Day Study Planner Tile (Clean & Mobile-First) */}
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
            quizPassedTasks={quizPassedTasks}
            onToggleTask={handleToggleTask}
            hideHeader={true}
            customTasks={customTasks}
            onToggleCustomTask={toggleCustomTask}
            onRemoveCustomTask={removeCustomTask}
            onOpenAddGoalModal={() => setIsAddGoalModalOpen(true)}
          />
        </div>
      )}

      {plannerSubTab === "ai_insights" && (
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
                <Brain className="w-4 h-4 text-[#796AEF]" />
                <span>{isEnglish ? "Diagnostic Recommendations" : "AI उपचारात्मक अध्ययन सुझाव"}</span>
              </h3>
              <p className="text-[11px] text-slate-500">
                {isEnglish
                  ? "Generated from your recent solo quiz radar, accuracy telemetry, and retention curves."
                  : "आपके क्विज़ और स्मरण शक्ति डेटा से तैयार किए गए व्यक्तिगत सुझाव।"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPlannerSubTab("timetable")}
              className="text-xs font-bold text-[#796AEF] hover:underline cursor-pointer flex items-center gap-1 shrink-0"
            >
              <span>{isEnglish ? "Back to Timetable" : "टाइमटेबल पर लौटें"}</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
          <AiRecommendationsFeed
            aiRecommendations={aiRecommendations}
            customTasks={customTasks}
            onAdopt={adoptAiRecommendation}
            onDiscussWithCherry={onDiscussWithCherry}
            onOpenSpeedSprint={onOpenSpeedSprint}
            onEnterClassroom={onEnterClassroom}
            activeDayIndex={activeDayIndex}
            isEnglish={isEnglish}
            subject={subject}
          />
        </div>
      )}

      {plannerSubTab === "syllabus" && (
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
                <BarChart3 className="w-4 h-4 text-[#796AEF]" />
                <span>{isEnglish ? "Syllabus Coverage & Mastery Matrix" : "पाठ्यक्रम कवरेज एवं महारत मैट्रिक्स"}</span>
              </h3>
              <p className="text-[11px] text-slate-500">
                {isEnglish
                  ? "Real-time 4-bucket breakdown across all chapters and topics."
                  : "सभी अध्यायों और टॉपिकों का 4-श्रेणी विश्लेषण।"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPlannerSubTab("timetable")}
              className="text-xs font-bold text-[#796AEF] hover:underline cursor-pointer flex items-center gap-1 shrink-0"
            >
              <span>{isEnglish ? "Back to Timetable" : "टाइमटेबल पर लौटें"}</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
          <SyllabusCoverageDashboard
            coverageSummary={coverageSummary}
            subject={subject}
            isEnglish={isEnglish}
            onDiscussWithCherry={onDiscussWithCherry}
            onEnterClassroom={onEnterClassroom}
            onOpenSpeedSprint={onOpenSpeedSprint}
          />
        </div>
      )}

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
