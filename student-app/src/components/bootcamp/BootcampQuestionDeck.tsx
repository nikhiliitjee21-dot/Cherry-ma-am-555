/**
 * BootcampQuestionDeck.tsx
 * Ultra-Clean Mobile-First 6-Question Interactive Arena Deck for EDURACT Bootcamp.
 * 100% Brand Color Aligned (#796AEF, #10B981, #F59E0B, #1E1B4B).
 * Supports seamless single-question focus, quick tab jumping, and live marks accumulation.
 */
import React, { useState } from "react";
import {
  ArrowLeft,
  X,
  Target,
  Award,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Sparkles,
  Zap,
} from "lucide-react";
import { BootcampQuestion, BootcampDayPlan } from "../../types/bootcampTypes";
import { BootcampQuestionCard } from "./BootcampQuestionCard";
import { BootcampStepAuditorModal } from "./BootcampStepAuditorModal";
import { PoojaFloatingCopilot } from "./PoojaFloatingCopilot";

interface BootcampQuestionDeckProps {
  dayPlan: BootcampDayPlan;
  questions: BootcampQuestion[];
  solvedQuestionIds: string[];
  studentName?: string;
  onToggleSolveQuestion: (questionId: string, marks: number) => void;
  onClose: () => void;
  onOpenSpeedSprint: () => void;
}

export const BootcampQuestionDeck: React.FC<BootcampQuestionDeckProps> = ({
  dayPlan,
  questions,
  solvedQuestionIds,
  studentName = "Beta",
  onToggleSolveQuestion,
  onClose,
  onOpenSpeedSprint,
}) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [auditingQuestion, setAuditingQuestion] = useState<BootcampQuestion | null>(null);

  const activeQuestion = questions[currentIndex] || questions[0];
  const solvedCount = solvedQuestionIds.filter((id) =>
    questions.some((q) => q.id === id)
  ).length;
  const isAllSolved = solvedCount >= questions.length;

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  return (
    <div className="absolute inset-0 z-50 bg-[#F6F7FB] flex flex-col overflow-hidden select-none text-slate-900 animate-fade-in font-sans md:rounded-[44px]">
      {/* 1. Top Bar (56px Native Mobile) */}
      <div className="w-full h-14 min-h-[56px] max-h-[56px] px-3.5 sm:px-5 flex items-center justify-between bg-white border-b border-slate-200/90 shrink-0 shadow-2xs z-30 md:rounded-t-[44px]">
        <button
          type="button"
          onClick={onClose}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200/90 hover:bg-slate-100 text-slate-700 active:scale-95 transition-all text-xs font-bold shadow-2xs cursor-pointer min-h-[38px]"
        >
          <ArrowLeft className="w-4 h-4 text-[#796AEF]" />
          <span>Back</span>
        </button>

        <div className="flex items-center gap-2 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-200">
            <Target className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-left min-w-0">
            <span className="text-[10px] font-black uppercase text-[#796AEF] tracking-wide block leading-none">
              Step 2 · 6 Golden Questions
            </span>
            <h3 className="text-xs sm:text-sm font-black text-slate-900 tracking-tight leading-snug truncate">
              Day {dayPlan.day}: {dayPlan.title}
            </h3>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 cursor-pointer active:scale-95 transition-all shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* 2. Solved Progress Bar + 6-Question Indicator Strip */}
      <div className="px-3.5 sm:px-5 py-2.5 bg-white border-b border-slate-200/80 shrink-0 space-y-2">
        <div className="max-w-md mx-auto flex items-center justify-between text-xs font-bold">
          <span className="text-slate-600 flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-emerald-600" />
            <span>Solved Progress:</span>
          </span>
          <span className="font-black text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
            {solvedCount} of {questions.length} Solved
          </span>
        </div>

        {/* 6 Questions Quick Switcher Tabs */}
        <div className="max-w-md mx-auto grid grid-cols-6 gap-1.5">
          {questions.map((q, idx) => {
            const isCurrent = idx === currentIndex;
            const isQuestionSolved = solvedQuestionIds.includes(q.id);

            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={`h-9 min-h-[36px] rounded-xl text-center text-xs font-black transition-all cursor-pointer relative border flex items-center justify-center active:scale-95 ${
                  isCurrent
                    ? "bg-[#796AEF] text-white border-[#796AEF] shadow-xs scale-102"
                    : isQuestionSolved
                    ? "bg-emerald-50 text-emerald-800 border-emerald-300"
                    : "bg-slate-100 text-slate-600 border-slate-200 hover:border-[#796AEF]/40"
                }`}
              >
                <span>Q{idx + 1}</span>
                {isQuestionSolved && !isCurrent && (
                  <CheckCircle2 className="w-2.5 h-2.5 text-emerald-600 absolute top-1 right-1" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Scrollable Question Content Body (with pb-28 sm:pb-32 for sticky bottom bar) */}
      <div className="flex-1 overflow-y-auto overscroll-contain no-scrollbar p-3.5 sm:p-5 space-y-4 max-w-md mx-auto w-full pb-28 sm:pb-32">
        {activeQuestion && (
          <BootcampQuestionCard
            question={activeQuestion}
            isSolved={solvedQuestionIds.includes(activeQuestion.id)}
            onToggleSolve={(qId) => onToggleSolveQuestion(qId, activeQuestion.marks)}
            onOpenStepAudit={() => setAuditingQuestion(activeQuestion)}
          />
        )}

        {/* 4. All Questions Solved Celebration Card */}
        {isAllSolved && (
          <div className="p-4 rounded-3xl bg-gradient-to-br from-[#1E1B4B] via-[#2A246B] to-[#796AEF] text-white shadow-xl space-y-3 text-left border border-[#796AEF]/40 animate-fade-in">
            <div className="flex items-center gap-1.5 text-amber-300 text-xs font-black uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-amber-300 fill-amber-300" />
              <span>Step 2 Complete (+{dayPlan.targetMarks} Marks Locked)</span>
            </div>
            <h3 className="text-sm sm:text-base font-black leading-snug">
              All 6 Mother Archetypes Mastered in Notebook! ✍️
            </h3>
            <p className="text-xs text-white/90 leading-relaxed font-medium">
              Aapne Day {dayPlan.day} ke sabhi high-yield questions notebook par step-by-step complete kar liye hain. Ab 5-minute ki rapid drill se silly calculation mistakes seal karein!
            </p>
            <button
              type="button"
              onClick={onOpenSpeedSprint}
              className="w-full min-h-[48px] py-3 px-4 rounded-2xl bg-amber-400 hover:bg-amber-300 active:scale-[0.98] text-[#1E1B4B] font-black text-xs sm:text-sm tracking-wide shadow-md flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              <Zap className="w-4 h-4 text-[#1E1B4B] fill-[#1E1B4B]" />
              <span>Start 5-Min Speed Sprint to Clear Day {dayPlan.day} ➔</span>
            </button>
          </div>
        )}
      </div>

      {/* 5. Sleek Sticky Bottom Navigation Bar (Touch Target >= 44px) */}
      <div className="absolute bottom-0 left-0 right-0 px-4 py-2.5 sm:py-3 bg-white/95 backdrop-blur-md border-t border-slate-200/90 shadow-lg z-30 md:rounded-b-[44px]">
        {isAllSolved ? (
          <div className="max-w-md mx-auto flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrev}
              className="min-h-[44px] h-11 px-3.5 rounded-xl border border-slate-200/90 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold transition-all flex items-center gap-1 cursor-pointer active:scale-95"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Review</span>
            </button>
            <button
              type="button"
              onClick={onOpenSpeedSprint}
              className="flex-1 min-h-[44px] h-11 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 active:scale-[0.98] text-white font-black text-xs sm:text-sm tracking-wide shadow-md shadow-amber-500/25 flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              <Zap className="w-4 h-4 text-white fill-white" />
              <span>Start Step 3: Formula Speed Sprint ➔</span>
            </button>
          </div>
        ) : (
          <div className="max-w-md mx-auto flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={handlePrev}
              className={`min-h-[44px] h-11 px-4 rounded-xl border text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                currentIndex === 0
                  ? "bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed opacity-50"
                  : "bg-slate-50 border-slate-200/90 hover:bg-slate-100 text-slate-800 shadow-2xs active:scale-95"
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Prev</span>
            </button>

            <span className="text-xs font-black text-slate-700">
              {currentIndex + 1} of {questions.length} ({solvedCount} Solved)
            </span>

            <button
              type="button"
              disabled={currentIndex === questions.length - 1}
              onClick={handleNext}
              className={`min-h-[44px] h-11 px-4 rounded-xl border text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                currentIndex === questions.length - 1
                  ? "bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed opacity-50"
                  : "bg-[#796AEF] border-[#796AEF] text-white shadow-xs hover:bg-[#6857DE] active:scale-95"
              }`}
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* 6. Hybrid AI Notebook Camera Step-Auditor Modal */}
      {auditingQuestion && (
        <BootcampStepAuditorModal
          question={auditingQuestion}
          onClose={() => setAuditingQuestion(null)}
          onConfirmVerification={() => {
            if (!solvedQuestionIds.includes(auditingQuestion.id)) {
              onToggleSolveQuestion(auditingQuestion.id, auditingQuestion.marks);
            }
          }}
        />
      )}

      {/* 7. Pooja Ma'am Floating Co-Pilot for Step 2: 6 Golden Questions Deck */}
      {!auditingQuestion && (
        <PoojaFloatingCopilot
          pageId="question_deck"
          pageTitle={`Step 2: 6 Golden Questions (Day ${dayPlan.day} · ${dayPlan.title})`}
          studentName={studentName}
          floatingClassName="absolute bottom-20 right-4 sm:bottom-20 sm:right-6"
        />
      )}
    </div>
  );
};

export default BootcampQuestionDeck;
