/**
 * QuizResultView.tsx
 * Master Quiz Results & Review View (Podium, Macro Score, Cognitive Diagnostics, Review CTA)
 */
import React from "react";
import { motion } from "motion/react";
import { Award, Zap, Flame, Brain, CalendarPlus, RotateCcw, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { BattleRoomData } from "../../services/battleRoomService";
import {
  QuizQuestion,
  QuizAnswerHistoryItem,
  QuizBlindspot,
  RankedBattleParticipant,
  CognitiveCategoryData
} from "./quizTypes";
import { QuizPodiumBanner } from "./QuizPodiumBanner";
import { QuizCognitiveBreakdown } from "./QuizCognitiveBreakdown";
import { QuizSolutionsReview } from "./QuizSolutionsReview";
import { QuizTimeAccuracyQuadrant } from "./QuizTimeAccuracyQuadrant";

export interface QuizTaskContext {
  topic?: string;
  taskTitle?: string;
  trapTag?: string;
  subject?: string;
}

interface QuizResultViewProps {
  activeBattleRoom: BattleRoomData | null;
  selectedSubject: string;
  rankedBattleParticipants: RankedBattleParticipant[];
  questions: QuizQuestion[];
  answersHistory: QuizAnswerHistoryItem[];
  battleScore: number;
  speedBonusTotal: number;
  streak: number;
  groupBlindspots: QuizBlindspot[];
  handleReviewWithCherryMaam: () => void;
  handleReturnToSetup: () => void;
  microCategoryData: CognitiveCategoryData[];
  conceptualStrengths: Array<{ concept: string; category: string }>;
  conceptualGrowthAreas: Array<{ concept: string; category: string; explanation?: string }>;
  isSavingToDb: boolean;
  dbStatus: "idle" | "saved" | "failed";
  onSyncWeakToStudyPlan?: () => void;
  onStartTrapBreakerReTest?: () => void;
  onAskCherryQuestion?: (q: QuizQuestion, idx: number) => void;
  isWeakSyncedToPlan?: boolean;
  onReturnToStudyPlan?: () => void;
  activeTaskContext?: QuizTaskContext | null;
}

export const QuizResultView: React.FC<QuizResultViewProps> = ({
  activeBattleRoom,
  selectedSubject,
  rankedBattleParticipants,
  questions,
  answersHistory,
  battleScore,
  speedBonusTotal,
  streak,
  groupBlindspots,
  handleReviewWithCherryMaam,
  handleReturnToSetup,
  microCategoryData,
  conceptualStrengths,
  conceptualGrowthAreas,
  isSavingToDb,
  dbStatus,
  onSyncWeakToStudyPlan,
  onStartTrapBreakerReTest,
  onAskCherryQuestion,
  isWeakSyncedToPlan = false,
  onReturnToStudyPlan,
  activeTaskContext,
}) => {
  const correctCount = answersHistory.filter(h => h.isCorrect).length;
  const accuracy = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;

  return (
    <motion.div
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="space-y-4 py-2"
    >
      {/* 1. WINNER PODIUM CARDS (1st, 2nd, 3rd Podium) */}
      <QuizPodiumBanner
        activeBattleRoom={activeBattleRoom}
        selectedSubject={selectedSubject}
        rankedBattleParticipants={rankedBattleParticipants}
      />

      {/* 2. MACRO SCORE SUMMARY CARD */}
      <div className="bg-white border border-slate-200/80 p-3.5 sm:p-4 rounded-2xl shadow-xs text-left space-y-3">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
          <div className="space-y-0.5">
            <span className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500">
              Session Performance
            </span>
            <h5 className="text-[13.5px] sm:text-[15px] font-bold text-slate-900">
              Accuracy & Precision Score
            </h5>
          </div>
          <div className="text-right">
            <span className="text-xl sm:text-2xl font-black font-mono text-[#796AEF]">
              {correctCount} / {questions.length}
            </span>
            <span className="text-[10px] sm:text-[11px] font-mono font-bold text-slate-500 block">
              {accuracy}% Accuracy
            </span>
          </div>
        </div>

        {/* Quick KPI badges */}
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2 text-center">
          <div className="bg-slate-50 p-2 sm:p-2.5 rounded-xl border border-slate-200/70">
            <span className="text-[9px] sm:text-[10px] font-mono font-bold text-slate-500 uppercase block truncate">Total Points</span>
            <span className="text-xs sm:text-sm font-black font-mono text-slate-900 truncate block mt-0.5">
              {battleScore > 0 ? `${battleScore} pts` : `${correctCount * 100} pts`}
            </span>
          </div>
          <div className="bg-slate-50 p-2 sm:p-2.5 rounded-xl border border-slate-200/70">
            <span className="text-[9px] sm:text-[10px] font-mono font-bold text-slate-500 uppercase block truncate">Speed Bonus</span>
            <span className="text-xs sm:text-sm font-black font-mono text-amber-600 flex items-center justify-center gap-0.5 mt-0.5">
              <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-500 shrink-0" />
              <span>+{speedBonusTotal}</span>
            </span>
          </div>
          <div className="bg-slate-50 p-2 sm:p-2.5 rounded-xl border border-slate-200/70">
            <span className="text-[9px] sm:text-[10px] font-mono font-bold text-slate-500 uppercase block truncate">Best Streak</span>
            <span className="text-xs sm:text-sm font-black font-mono text-rose-600 flex items-center justify-center gap-0.5 mt-0.5">
              <Flame className="w-3.5 h-3.5 text-rose-500 fill-rose-500 shrink-0" />
              <span>{streak}x</span>
            </span>
          </div>
        </div>
      </div>

      {/* 2.5 TIME-ACCURACY 4-QUADRANT DIAGNOSTIC & EXAM READINESS */}
      <QuizTimeAccuracyQuadrant
        answersHistory={answersHistory}
        totalQuestions={questions.length}
        subject={selectedSubject}
      />

      {/* 2.6 STUDY PLAN TASK AUTO-COMPLETED CELEBRATION CARD */}
      {accuracy >= 60 && (
        <div className="bg-gradient-to-r from-emerald-500/15 via-teal-500/10 to-emerald-500/15 border border-emerald-400/60 p-4 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-left shadow-2xs relative overflow-hidden">
          <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-bl from-emerald-200/30 via-transparent to-transparent pointer-events-none rounded-bl-full" />
          <div className="flex items-center gap-3 min-w-0 relative">
            <div className="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-bold text-lg shrink-0 shadow-sm shadow-emerald-600/30">
              {activeTaskContext?.trapTag ? "🎯" : "🎉"}
            </div>
            <div className="min-w-0 space-y-0.5">
              <div className="flex items-center gap-2 flex-wrap">
                <h6 className="text-xs sm:text-sm font-black text-emerald-950 tracking-tight truncate max-w-[280px] sm:max-w-none">
                  {activeTaskContext?.trapTag
                    ? `Trap Conquered: ${activeTaskContext.trapTag}!`
                    : activeTaskContext?.taskTitle
                    ? `Completed "${activeTaskContext.taskTitle}"!`
                    : "Study Plan Task Auto-Completed!"}
                </h6>
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-mono font-black border border-emerald-200/90 flex items-center gap-1 shrink-0">
                  <Sparkles className="w-3 h-3 text-emerald-600" />
                  +35 XP Earned
                </span>
              </div>
              <p className="text-[11.5px] text-emerald-900/80 font-medium">
                {activeTaskContext?.trapTag ? (
                  <>Scored <strong>{accuracy}%</strong>! Trap successfully neutralized & updated in your 7-Day Timetable.</>
                ) : (
                  <>Scored <strong>{accuracy}%</strong>! Task marked complete in your 7-Day Study Timetable.</>
                )}
              </p>
            </div>
          </div>

          {onReturnToStudyPlan && (
            <button
              type="button"
              onClick={onReturnToStudyPlan}
              className="w-full sm:w-auto min-h-[42px] px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black rounded-xl shadow-xs transition-all cursor-pointer active:scale-95 shrink-0 flex items-center justify-center gap-2 touch-manipulation relative"
              title="Return to Study Plan Timetable"
            >
              <span>← Return to Study Plan</span>
            </button>
          )}
        </div>
      )}

      {/* 2.7 CLOSED-LOOP MASTERY & REMEDIAL ACTIONS */}
      {answersHistory.some((h) => !h.isCorrect) && (
        <div className="bg-gradient-to-r from-indigo-50/90 via-purple-50/70 to-indigo-50/90 border border-indigo-200/80 p-3.5 sm:p-4 rounded-2xl space-y-2.5 text-left">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#796AEF] text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-xs">
              🎯
            </div>
            <div>
              <h6 className="text-xs sm:text-[13px] font-bold text-slate-900 tracking-tight">
                Mastery Closed-Loop: Turn Weak Spots into Strengths
              </h6>
              <p className="text-[11px] text-slate-600 font-medium">
                {answersHistory.filter((h) => !h.isCorrect).length} question
                {answersHistory.filter((h) => !h.isCorrect).length > 1 ? "s" : ""} had concept gaps or traps.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
            {onStartTrapBreakerReTest && (
              <button
                type="button"
                onClick={onStartTrapBreakerReTest}
                className="min-h-[48px] p-3 rounded-xl bg-[#796AEF] hover:bg-[#6858E0] text-white text-xs font-bold flex items-center justify-between gap-2 shadow-xs transition-all cursor-pointer active:scale-95 touch-manipulation"
              >
                <div className="flex items-center gap-2">
                  <RotateCcw className="w-4 h-4 text-amber-300 shrink-0" />
                  <div className="text-left">
                    <span className="block leading-tight font-extrabold">Start Trap-Breaker Re-Test ⚡</span>
                    <span className="text-[10px] text-indigo-100 font-normal">
                      Re-drill missed concepts & traps
                    </span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            )}

            {onSyncWeakToStudyPlan && (
              isWeakSyncedToPlan ? (
                <div className="min-h-[48px] p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs font-bold flex items-center justify-between gap-2 shadow-2xs">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <div className="text-left">
                      <span className="block leading-tight font-extrabold text-emerald-800">Added to Study Plan ✓</span>
                      <span className="text-[10px] text-emerald-600 font-normal">
                        Ready in your 7-Day Study Timetable
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={onSyncWeakToStudyPlan}
                  className="min-h-[48px] p-3 rounded-xl bg-white hover:bg-slate-50 border border-indigo-200 text-slate-800 text-xs font-bold flex items-center justify-between gap-2 shadow-xs transition-all cursor-pointer active:scale-95 touch-manipulation"
                >
                  <div className="flex items-center gap-2">
                    <CalendarPlus className="w-4 h-4 text-emerald-600 shrink-0" />
                    <div className="text-left">
                      <span className="block leading-tight font-extrabold">Add to Study Planner 📅</span>
                      <span className="text-[10px] text-slate-500 font-normal">
                        Auto-schedule revision routine
                      </span>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 shrink-0 text-slate-400" />
                </button>
              )
            )}
          </div>
        </div>
      )}

      {/* 3. ONE-CLICK BLINDSPOT REVIEW WITH CHERRY MA'AM */}
      {groupBlindspots.length > 0 && (
        <div className="bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-amber-500/10 border border-amber-300/40 p-3.5 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-left">
          <div className="space-y-0.5">
            <div className="flex items-center gap-1.5 text-amber-900">
              <Award className="w-4 h-4 text-amber-600 shrink-0" />
              <span className="text-xs font-bold uppercase tracking-wider">
                Resolve {groupBlindspots.length} Group Blindspot{groupBlindspots.length > 1 ? "s" : ""} on Blackboard
              </span>
            </div>
            <p className="text-[11.5px] text-amber-800/90 font-medium">
              Cherry Ma'am will write step-by-step visual proofs and trap warnings for the questions you struggled with!
            </p>
          </div>
          <button
            onClick={handleReviewWithCherryMaam}
            className="w-full sm:w-auto min-h-[44px] px-3.5 py-2.5 bg-amber-500 hover:bg-amber-600 text-amber-950 text-xs font-bold rounded-xl shadow-xs transition-all cursor-pointer active:scale-95 shrink-0 flex items-center justify-center gap-1.5 touch-manipulation"
          >
            <span>Review on Blackboard 🧑‍🏫📝</span>
          </button>
        </div>
      )}

      {/* 4. COGNITIVE CATEGORY PERFORMANCE & GROWTH AREAS */}
      <QuizCognitiveBreakdown
        microCategoryData={microCategoryData}
        conceptualStrengths={conceptualStrengths}
        conceptualGrowthAreas={conceptualGrowthAreas}
        isSavingToDb={isSavingToDb}
        dbStatus={dbStatus}
      />

      {/* 5. DETAILED SOLUTIONS REVIEW ACCORDION */}
      <QuizSolutionsReview
        questions={questions}
        answersHistory={answersHistory}
        onAskCherryQuestion={onAskCherryQuestion}
      />

      {/* 6. BOTTOM ACTION BUTTON */}
      <div className="pt-1.5">
        <button
          onClick={handleReturnToSetup}
          className="w-full min-h-[50px] py-3.5 px-4 bg-white hover:bg-slate-50 border border-[#796AEF]/30 text-xs sm:text-sm font-extrabold text-[#796AEF] rounded-2xl flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-[0.98] shadow-xs uppercase tracking-wider touch-manipulation"
        >
          <Brain className="w-4 h-4 text-[#796AEF]" />
          <span>Configure & Take New Practice Quiz ⚡</span>
        </button>
      </div>
    </motion.div>
  );
};
