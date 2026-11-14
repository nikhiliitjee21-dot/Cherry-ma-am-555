/**
 * QuizTimeAccuracyQuadrant.tsx
 * Time-Accuracy 4-Quadrant Diagnostic Matrix & Exam Readiness Engine
 * Mobile-first, responsive, and fully modular.
 */
import React from "react";
import { Sparkles, Zap, AlertTriangle, AlertCircle, CheckCircle2, Target } from "lucide-react";
import { QuizAnswerHistoryItem } from "./quizTypes";

interface QuizTimeAccuracyQuadrantProps {
  answersHistory: QuizAnswerHistoryItem[];
  totalQuestions: number;
  subject?: string;
}

export const QuizTimeAccuracyQuadrant: React.FC<QuizTimeAccuracyQuadrantProps> = ({
  answersHistory,
  totalQuestions,
  subject = "Physics"
}) => {
  const total = totalQuestions || answersHistory.length || 1;

  const masteryItems = answersHistory.filter(h => h.quadrant === "mastery" || (h.isCorrect && (h.timeSpentSeconds || 0) <= (h.idealTimeSeconds || 60)));
  const speedGapItems = answersHistory.filter(h => h.quadrant === "speed_gap" || (h.isCorrect && (h.timeSpentSeconds || 0) > (h.idealTimeSeconds || 60)));
  const sillyMistakeItems = answersHistory.filter(h => h.quadrant === "silly_mistake" || (!h.isCorrect && ((h.confidence === "guess") || (h.timeSpentSeconds || 0) <= (h.idealTimeSeconds || 60))));
  const conceptGapItems = answersHistory.filter(h => h.quadrant === "concept_gap" || (!h.isCorrect && (h.timeSpentSeconds || 0) > (h.idealTimeSeconds || 60)));

  // Exam Readiness heuristic scores
  const masteryScore = (masteryItems.length / total) * 100;
  const speedScore = (speedGapItems.length / total) * 75;
  const standardReadiness = Math.min(100, Math.round(masteryScore + speedScore * 0.8));
  const competitiveReadiness = Math.min(100, Math.round(masteryScore * 0.9 + speedScore * 0.5 - (conceptGapItems.length / total) * 20));

  return (
    <div className="bg-white border border-slate-200/80 p-3.5 sm:p-4 rounded-2xl shadow-xs space-y-3.5 text-left select-none">
      {/* 1. Header with Exam Readiness Meter */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 border-b border-slate-100 pb-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-1.5">
            <Target className="w-4 h-4 text-[#796AEF] shrink-0" />
            <h6 className="text-xs sm:text-[13px] font-bold text-slate-900 tracking-tight">
              Time-Accuracy 4-Quadrant Diagnostic
            </h6>
          </div>
          <p className="text-[11px] text-slate-500 font-medium">
            Cross-analyzing Solve Time + Accuracy + Error Traps
          </p>
        </div>

        {/* Readiness Badges */}
        <div className="flex items-center gap-2 self-stretch sm:self-auto justify-end shrink-0">
          <div className="flex-1 sm:flex-initial px-3 py-1.5 rounded-xl bg-indigo-50 border border-indigo-100/80 text-center min-w-[90px]">
            <span className="text-[9px] sm:text-[10px] font-mono font-bold text-slate-500 uppercase block leading-none">
              Board Readiness
            </span>
            <span className="text-xs sm:text-sm font-black font-mono text-[#796AEF] block mt-0.5">
              {Math.max(10, standardReadiness)}%
            </span>
          </div>

          <div className="flex-1 sm:flex-initial px-3 py-1.5 rounded-xl bg-purple-50 border border-purple-100/80 text-center min-w-[90px]">
            <span className="text-[9px] sm:text-[10px] font-mono font-bold text-purple-700 uppercase block leading-none">
              Competitive
            </span>
            <span className="text-xs sm:text-sm font-black font-mono text-purple-900 block mt-0.5">
              {Math.max(5, competitiveReadiness)}%
            </span>
          </div>
        </div>
      </div>

      {/* 2. 4-Quadrant Matrix 2x2 Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {/* Quadrant 1: Fast & Correct (Mastery) */}
        <div className="p-3 sm:p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200/80 space-y-1.5">
          <div className="flex items-center justify-between gap-1">
            <div className="flex items-center gap-1.5 text-emerald-900 font-bold text-xs truncate">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span className="truncate">1. Mastery (Fast & Correct)</span>
            </div>
            <span className="text-[11px] sm:text-xs font-mono font-black text-emerald-800 bg-emerald-100/90 px-2 py-0.5 rounded-md shrink-0">
              {masteryItems.length} Qs ({Math.round((masteryItems.length / total) * 100)}%)
            </span>
          </div>
          <p className="text-[11px] text-emerald-800/90 font-medium leading-tight">
            {masteryItems.length > 0
              ? "Concept crystal clear hai! Fast recall & high precision."
              : "Practice more to achieve instant formula recall."}
          </p>
          {masteryItems.length > 0 && (
            <div className="flex flex-wrap gap-1 pt-1">
              {masteryItems.slice(0, 3).map((item, i) => (
                <span key={i} className="text-[9.5px] sm:text-[10px] px-2 py-0.5 rounded-md bg-emerald-100/80 text-emerald-900 font-medium">
                  ✓ {item.conceptTested}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Quadrant 2: Slow & Correct (Speed Gap) */}
        <div className="p-3 sm:p-3.5 rounded-xl bg-sky-50/70 border border-sky-200/80 space-y-1.5">
          <div className="flex items-center justify-between gap-1">
            <div className="flex items-center gap-1.5 text-sky-900 font-bold text-xs truncate">
              <CheckCircle2 className="w-3.5 h-3.5 text-sky-600 shrink-0" />
              <span className="truncate">2. Speed Gap (Slow & Correct)</span>
            </div>
            <span className="text-[11px] sm:text-xs font-mono font-black text-sky-800 bg-sky-100/90 px-2 py-0.5 rounded-md shrink-0">
              {speedGapItems.length} Qs ({Math.round((speedGapItems.length / total) * 100)}%)
            </span>
          </div>
          <p className="text-[11px] text-sky-800/90 font-medium leading-tight">
            {speedGapItems.length > 0
              ? "Concept aata hai, par calculation me samay zyada laga. Practice speed drills."
              : "No speed lagging detected on correct answers!"}
          </p>
          {speedGapItems.length > 0 && (
            <div className="flex flex-wrap gap-1 pt-1">
              {speedGapItems.slice(0, 3).map((item, i) => (
                <span key={i} className="text-[9.5px] sm:text-[10px] px-2 py-0.5 rounded-md bg-sky-100/80 text-sky-900 font-medium">
                  ⏱️ {item.conceptTested} ({item.timeSpentSeconds}s)
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Quadrant 3: Fast & Incorrect (Silly Mistake / Guesswork) */}
        <div className="p-3 sm:p-3.5 rounded-xl bg-amber-50/70 border border-amber-200/80 space-y-1.5">
          <div className="flex items-center justify-between gap-1">
            <div className="flex items-center gap-1.5 text-amber-900 font-bold text-xs truncate">
              <Zap className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span className="truncate">3. Trap / Guesswork (Fast & Wrong)</span>
            </div>
            <span className="text-[11px] sm:text-xs font-mono font-black text-amber-800 bg-amber-100/90 px-2 py-0.5 rounded-md shrink-0">
              {sillyMistakeItems.length} Qs ({Math.round((sillyMistakeItems.length / total) * 100)}%)
            </span>
          </div>
          <p className="text-[11px] text-amber-800/90 font-medium leading-tight">
            {sillyMistakeItems.length > 0
              ? "Jaldbazi ya option trap me phans gaye. Check sign conventions & units."
              : "Great! No rushed silly mistakes observed."}
          </p>
          {sillyMistakeItems.length > 0 && (
            <div className="flex flex-wrap gap-1 pt-1">
              {sillyMistakeItems.slice(0, 3).map((item, i) => (
                <span key={i} className="text-[9.5px] sm:text-[10px] px-2 py-0.5 rounded-md bg-amber-100/80 text-amber-900 font-medium">
                  ⚡ {item.trapTag || item.conceptTested}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Quadrant 4: Slow & Incorrect (Concept Gap) */}
        <div className="p-3 sm:p-3.5 rounded-xl bg-rose-50/70 border border-rose-200/80 space-y-1.5">
          <div className="flex items-center justify-between gap-1">
            <div className="flex items-center gap-1.5 text-rose-900 font-bold text-xs truncate">
              <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
              <span className="truncate">4. Concept Gap (Slow & Wrong)</span>
            </div>
            <span className="text-[11px] sm:text-xs font-mono font-black text-rose-800 bg-rose-100/90 px-2 py-0.5 rounded-md shrink-0">
              {conceptGapItems.length} Qs ({Math.round((conceptGapItems.length / total) * 100)}%)
            </span>
          </div>
          <p className="text-[11px] text-rose-800/90 font-medium leading-tight">
            {conceptGapItems.length > 0
              ? "Student sawal me uljha aur samay bhi laga. High priority theory revision needed!"
              : "Zero concept gaps! Outstanding foundation."}
          </p>
          {conceptGapItems.length > 0 && (
            <div className="flex flex-wrap gap-1 pt-1">
              {conceptGapItems.slice(0, 3).map((item, i) => (
                <span key={i} className="text-[9.5px] sm:text-[10px] px-2 py-0.5 rounded-md bg-rose-100/80 text-rose-900 font-medium">
                  🚨 {item.conceptTested}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuizTimeAccuracyQuadrant;
