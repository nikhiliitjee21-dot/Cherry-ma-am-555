/**
 * BootcampSecAMcqArena.tsx
 * Ultra-Clean Mobile-First Section A 20-MCQ & Assertion-Reasoning Drill Arena.
 * 100% Brand Color Aligned (#796AEF, #10B981, #F59E0B, #1E1B4B).
 * Fits seamlessly within the mobile frame (absolute inset-0 md:rounded-[44px]).
 */
import React, { useState, useMemo } from "react";
import {
  ArrowLeft,
  X,
  Target,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  HelpCircle,
  Zap,
  Award,
  BookOpen,
  RotateCcw,
} from "lucide-react";
import { BootcampSecADrill, BootcampSecAMcqQuestion } from "../../types/bootcampTypes";
import { renderTextWithKatex } from "../infographic/katexUtils";
import { PoojaFloatingCopilot } from "./PoojaFloatingCopilot";

interface BootcampSecAMcqArenaProps {
  drill: BootcampSecADrill;
  isCompleted?: boolean;
  studentName?: string;
  onClose: () => void;
  onCompleteDrill: (score: number) => void;
}

const MathSpan: React.FC<{ text: string; className?: string }> = ({ text, className }) => (
  <span className={className} dangerouslySetInnerHTML={{ __html: renderTextWithKatex(text) }} />
);

export const BootcampSecAMcqArena: React.FC<BootcampSecAMcqArenaProps> = ({
  drill,
  isCompleted = false,
  studentName = "Beta",
  onClose,
  onCompleteDrill,
}) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, "A" | "B" | "C" | "D">>({});
  const [showSummary, setShowSummary] = useState<boolean>(false);

  const currentQ: BootcampSecAMcqQuestion = drill.questions[currentIndex] || drill.questions[0];
  const totalQuestions = drill.questions.length;

  const currentAnswer = selectedAnswers[currentQ.id];
  const isCurrentAnswered = currentAnswer !== undefined;

  // Track total correct answers
  const correctCount = useMemo(() => {
    return drill.questions.filter((q) => selectedAnswers[q.id] === q.correctOption).length;
  }, [drill.questions, selectedAnswers]);

  const attemptedCount = Object.keys(selectedAnswers).length;

  const handleSelectOption = (optionLabel: "A" | "B" | "C" | "D") => {
    if (isCurrentAnswered) return; // Lock after selection
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQ.id]: optionLabel,
    }));
  };

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setShowSummary(true);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleFinish = () => {
    onCompleteDrill(correctCount);
    setShowSummary(true);
  };

  const handleRestart = () => {
    setSelectedAnswers({});
    setCurrentIndex(0);
    setShowSummary(false);
  };

  return (
    <div className="absolute inset-0 z-50 bg-[#F6F7FB] flex flex-col overflow-hidden select-none text-slate-900 animate-fade-in font-sans md:rounded-[44px]">
      {/* 1. Header: Back + Title + Live Score Badge */}
      <header className="w-full h-14 min-h-[56px] max-h-[56px] px-3.5 sm:px-5 bg-white border-b border-slate-200/90 shrink-0 shadow-2xs z-30 flex items-center md:rounded-t-[44px]">
        <div className="max-w-md sm:max-w-xl mx-auto w-full flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onClose}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200/90 hover:bg-slate-100 text-slate-700 active:scale-95 transition-all text-xs font-bold shadow-2xs cursor-pointer min-h-[38px]"
          >
            <ArrowLeft className="w-4 h-4 text-[#796AEF]" />
            <span>Back</span>
          </button>

          <div className="flex items-center gap-1.5 min-w-0">
            <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0 animate-pulse" />
            <h2 className="text-xs sm:text-sm font-black text-slate-900 truncate">
              Section A: 20-MCQ Arena
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] sm:text-[11px] font-black text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-1 rounded-xl shadow-2xs shrink-0">
              {correctCount}/{totalQuestions} Marks
            </span>
            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 cursor-pointer active:scale-95 transition-all shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* 2. Main Scrollable Container */}
      <div className="flex-1 overflow-y-auto overscroll-contain no-scrollbar p-3.5 sm:p-5 max-w-md sm:max-w-xl mx-auto w-full pb-28 sm:pb-32 space-y-3 sm:space-y-4 text-left">
        {!showSummary ? (
          <>
            {/* Horizontal 1-20 Question Navigator Pills */}
            <div className="bg-white border border-slate-200/90 rounded-2xl p-2.5 shadow-2xs space-y-1.5">
              <div className="flex items-center justify-between text-[10px] sm:text-[10.5px] font-bold text-slate-500 px-0.5">
                <span>CBSE Question Navigator</span>
                <span className="text-[#796AEF] font-black">{attemptedCount}/{totalQuestions} Attempted</span>
              </div>
              <div className="flex items-center gap-1 overflow-x-auto no-scrollbar py-0.5">
                {drill.questions.map((q, idx) => {
                  const ans = selectedAnswers[q.id];
                  const isCurrent = idx === currentIndex;
                  const isAnswered = ans !== undefined;
                  const isCorrect = isAnswered && ans === q.correctOption;

                  let pillStyle = "bg-slate-100 text-slate-600 border-slate-200";
                  if (isAnswered) {
                    pillStyle = isCorrect
                      ? "bg-emerald-500 text-white border-emerald-600 font-black shadow-xs"
                      : "bg-rose-500 text-white border-rose-600 font-black shadow-xs";
                  }

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      className={`min-w-[28px] h-7 px-1.5 rounded-lg border text-[10px] font-bold flex items-center justify-center shrink-0 cursor-pointer transition-all active:scale-95 ${pillStyle} ${
                        isCurrent ? "ring-2 ring-[#796AEF] ring-offset-1 scale-105" : ""
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Question Card */}
            <div className="bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl p-4 sm:p-5 shadow-2xs space-y-3.5">
              {/* Question Header Badges */}
              <div className="flex items-center justify-between gap-2 flex-wrap border-b border-slate-100 pb-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="text-[9.5px] sm:text-[10px] font-black uppercase text-[#796AEF] bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded-lg">
                    Question {currentIndex + 1} of {totalQuestions}
                  </span>
                  <span className={`text-[9.5px] font-black uppercase px-2 py-0.5 rounded-lg ${
                    currentQ.type === "assertion_reason"
                      ? "bg-amber-50 text-amber-800 border border-amber-200"
                      : "bg-slate-100 text-slate-700"
                  }`}>
                    {currentQ.type === "assertion_reason" ? "Assertion-Reason" : "MCQ"}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-lg border border-amber-200 flex items-center gap-1">
                    <Zap className="w-3 h-3 text-amber-600" />
                    Target: &lt; {currentQ.timeTargetSeconds}s
                  </span>
                  <span className="text-[10px] font-black text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-lg border border-emerald-200">
                    +1 Mark
                  </span>
                </div>
              </div>

              {/* Question Statement */}
              <div className="text-xs sm:text-[13px] font-bold text-slate-900 leading-relaxed">
                <MathSpan text={currentQ.questionText} />
              </div>

              {/* Assertion & Reason Specific Presentation */}
              {currentQ.type === "assertion_reason" && (
                <div className="space-y-2 pt-1">
                  <div className="p-3 rounded-xl bg-indigo-50/70 border border-indigo-100 space-y-1">
                    <span className="text-[10px] font-black uppercase tracking-wider text-[#796AEF] block">
                      Assertion (A)
                    </span>
                    <p className="text-xs text-slate-800 font-semibold leading-relaxed">
                      <MathSpan text={currentQ.assertionText || ""} />
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 space-y-1">
                    <span className="text-[10px] font-black uppercase tracking-wider text-amber-800 block">
                      Reason (R)
                    </span>
                    <p className="text-xs text-slate-800 font-semibold leading-relaxed">
                      <MathSpan text={currentQ.reasonText || ""} />
                    </p>
                  </div>
                </div>
              )}

              {/* 4 Interactive Options */}
              <div className="space-y-2 pt-1">
                {(currentQ?.options || []).map((opt) => {
                  const isSelected = currentAnswer === opt.label;
                  const isCorrect = opt.label === currentQ.correctOption;

                  let optionStyle =
                    "bg-slate-50/80 border-slate-200/90 text-slate-700 hover:bg-slate-100/80 hover:border-slate-300";

                  if (isCurrentAnswered) {
                    if (isCorrect) {
                      optionStyle =
                        "bg-emerald-50 border-emerald-300 text-emerald-900 font-bold shadow-xs";
                    } else if (isSelected) {
                      optionStyle =
                        "bg-rose-50 border-rose-300 text-rose-900 font-bold shadow-xs";
                    } else {
                      optionStyle =
                        "bg-slate-50/50 border-slate-200/50 text-slate-400 opacity-60";
                    }
                  }

                  return (
                    <button
                      key={opt.label}
                      type="button"
                      disabled={isCurrentAnswered}
                      onClick={() => handleSelectOption(opt.label)}
                      className={`w-full p-3 rounded-2xl border text-left flex items-center justify-between gap-3 transition-all cursor-pointer min-h-[48px] active:scale-[0.99] ${optionStyle}`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-black shrink-0 ${
                            isSelected
                              ? isCorrect
                                ? "bg-emerald-600 text-white"
                                : "bg-rose-600 text-white"
                              : isCurrentAnswered && isCorrect
                              ? "bg-emerald-600 text-white"
                              : "bg-slate-200 text-slate-700"
                          }`}
                        >
                          {opt.label}
                        </span>
                        <span className="text-xs sm:text-[13px] font-medium leading-snug">
                          <MathSpan text={opt.text} />
                        </span>
                      </div>

                      {isCurrentAnswered && (
                        <div className="shrink-0">
                          {isCorrect && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          )}
                          {isSelected && !isCorrect && (
                            <XCircle className="w-4 h-4 text-rose-600" />
                          )}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Examiner Silly Trap Alert (Visible after answering) */}
              {isCurrentAnswered && (
                <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200 space-y-1.5 animate-fade-in">
                  <div className="flex items-center gap-1.5 text-amber-800 text-[10.5px] font-black uppercase tracking-wide">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    <span>Examiner Silly Trap Warning</span>
                  </div>
                  <p className="text-xs text-amber-900 font-medium leading-relaxed">
                    <MathSpan text={currentQ.sillyTrapWarning} />
                  </p>
                </div>
              )}

              {/* Detailed Mathematical Explanation */}
              {isCurrentAnswered && (
                <div className="p-3.5 rounded-2xl bg-indigo-50/70 border border-indigo-100 space-y-1.5 animate-fade-in">
                  <div className="flex items-center gap-1.5 text-[#796AEF] text-[10.5px] font-black uppercase tracking-wide">
                    <BookOpen className="w-3.5 h-3.5 text-[#796AEF] shrink-0" />
                    <span>Official CBSE Solution & Formula</span>
                  </div>
                  <p className="text-xs text-slate-700 font-medium leading-relaxed">
                    <MathSpan text={currentQ.explanation} />
                  </p>
                </div>
              )}
            </div>
          </>
        ) : (
          /* Drill Completion Score & Analytics Screen */
          <div className="bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl p-5 text-center shadow-lg space-y-4 animate-fade-in">
            <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-emerald-400 to-emerald-600 text-white flex items-center justify-center mx-auto shadow-md shadow-emerald-400/30">
              <Award className="w-8 h-8 text-white" />
            </div>

            <div className="space-y-1">
              <span className="text-[11px] font-black uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                Section A Board Drill Completed! 🎯
              </span>
              <h2 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
                {correctCount >= 16 ? "Outstanding Performance!" : "Good Practice Session!"}
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                {drill.title}
              </p>
            </div>

            {/* Score Metric Card */}
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-1">
              <span className="text-3xl font-black text-emerald-700 block">
                {correctCount} / {totalQuestions}
              </span>
              <span className="text-xs font-bold text-emerald-800">
                {correctCount >= 16
                  ? "Section A 20 Marks Guarantee is On Track! 🚀"
                  : "Review silly trap warnings to eliminate remaining marks leakage."}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-left pt-1">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-0.5">
                <span className="text-[10px] font-bold text-slate-500">Attempted</span>
                <span className="text-sm font-black text-slate-800 block">{attemptedCount} of {totalQuestions}</span>
              </div>
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 space-y-0.5">
                <span className="text-[10px] font-bold text-rose-600">Traps Identified</span>
                <span className="text-sm font-black text-rose-800 block">{totalQuestions - correctCount} Traps</span>
              </div>
            </div>

            <p className="text-xs text-slate-600 font-medium leading-relaxed px-1">
              Section A me speed aur precision se hi 20 me se 20 marks secure hote hain. Aapka score Bootcamp progress me register kar liya gaya hai!
            </p>

            {/* Actions */}
            <div className="pt-2 space-y-2">
              <button
                type="button"
                onClick={onClose}
                className="w-full min-h-[48px] py-3.5 px-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 active:scale-[0.98] text-white font-black text-xs sm:text-sm tracking-wide shadow-md shadow-emerald-500/25 flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                <CheckCircle2 className="w-4 h-4 text-white" />
                <span>Lock Section A Score & Return to Dashboard ➔</span>
              </button>

              <button
                type="button"
                onClick={handleRestart}
                className="w-full min-h-[40px] py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 active:scale-[0.98] text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-all"
              >
                <RotateCcw className="w-3.5 h-3.5 text-slate-600" />
                <span>Retake Drill (Clear Answers)</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 3. Sticky Bottom Navigation Bar */}
      {!showSummary && (
        <div className="absolute bottom-0 left-0 right-0 px-3.5 sm:px-5 py-2.5 sm:py-3 bg-white/95 backdrop-blur-md border-t border-slate-200/90 shadow-lg z-30 md:rounded-b-[44px]">
          <div className="max-w-md sm:max-w-xl mx-auto w-full flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={handlePrev}
              className={`h-12 min-h-[48px] px-3.5 rounded-2xl border font-black text-xs flex items-center justify-center gap-1 transition-all ${
                currentIndex === 0
                  ? "bg-slate-100 border-slate-200 text-slate-300 cursor-not-allowed"
                  : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer active:scale-95 shadow-2xs"
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Prev</span>
            </button>

            {currentIndex < totalQuestions - 1 ? (
              <button
                type="button"
                onClick={handleNext}
                className="flex-1 h-12 min-h-[48px] px-4 rounded-2xl bg-gradient-to-r from-[#796AEF] to-[#5545D6] hover:from-[#6D5EE5] hover:to-[#4C3DC8] active:scale-[0.98] text-white font-black text-xs sm:text-sm tracking-wide shadow-md shadow-[#796AEF]/25 flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                <span>Next Question ({currentIndex + 2}/{totalQuestions})</span>
                <ChevronRight className="w-4 h-4 text-white" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleFinish}
                className="flex-1 h-12 min-h-[48px] px-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 active:scale-[0.98] text-white font-black text-xs sm:text-sm tracking-wide shadow-md shadow-emerald-500/25 flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                <CheckCircle2 className="w-4 h-4 text-white" />
                <span>Finish & View Analysis</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* 4. Pooja Ma'am Floating Co-Pilot for Bonus Section A: 20-MCQ Arena */}
      <PoojaFloatingCopilot
        pageId="sec_a_drill"
        pageTitle={`Bonus Section A: 20-MCQ Arena (Day ${drill.day} · ${drill.title})`}
        studentName={studentName}
        floatingClassName="absolute bottom-20 right-4 sm:bottom-20 sm:right-6"
      />
    </div>
  );
};

export default BootcampSecAMcqArena;
