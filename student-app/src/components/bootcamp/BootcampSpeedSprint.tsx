/**
 * BootcampSpeedSprint.tsx
 * Ultra-Clean Mobile-First 10-Minute Formula Speed Sprint Modal for EDURACT Bootcamp.
 * 100% Brand Color Aligned (#796AEF, #10B981, #F59E0B, #1E1B4B).
 * Rapid-fire time-attack formula arena with KaTeX math rendering, countdown timer, instant feedback, and score locking.
 */
import React, { useState, useEffect } from "react";
import {
  ArrowLeft,
  X,
  Zap,
  Timer,
  CheckCircle2,
  XCircle,
  Sparkles,
  ChevronRight,
  BookOpen,
} from "lucide-react";
import { SprintQuestion, getSprintQuestionsForDay } from "../../data/bootcampSprintData";
import { BootcampDayPlan } from "../../types/bootcampTypes";
import { renderTextWithKatex } from "../infographic/katexUtils";
import { PoojaFloatingCopilot } from "./PoojaFloatingCopilot";

interface BootcampSpeedSprintProps {
  dayPlan: BootcampDayPlan;
  studentName?: string;
  onClose: () => void;
  onCompleteSprint: (score: number, bonusMarks: number) => void;
  onProceedToCaseStudy?: () => void;
  onProceedToNextDay?: (nextDay: number) => void;
  onOpenRoadmap?: () => void;
}

const MathSpan: React.FC<{ text: string; className?: string }> = ({ text, className }) => (
  <span className={className} dangerouslySetInnerHTML={{ __html: renderTextWithKatex(text) }} />
);

export const BootcampSpeedSprint: React.FC<BootcampSpeedSprintProps> = ({
  dayPlan,
  studentName = "Beta",
  onClose,
  onCompleteSprint,
  onProceedToCaseStudy,
  onProceedToNextDay,
  onOpenRoadmap,
}) => {
  const questions: SprintQuestion[] = getSprintQuestionsForDay(dayPlan.day);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [timeLeftSeconds, setTimeLeftSeconds] = useState<number>(600); // 10 minutes = 600s
  const [isFinished, setIsFinished] = useState<boolean>(false);

  // Timer countdown
  useEffect(() => {
    if (isFinished || timeLeftSeconds <= 0) return;
    const interval = setInterval(() => {
      setTimeLeftSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setIsFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isFinished, timeLeftSeconds]);

  const currentQ = questions[currentIndex] || questions[0];
  const selectedChoice = selectedAnswers[currentIndex];
  const isAnswered = selectedChoice !== undefined;

  const handleSelectOption = (label: string) => {
    if (isAnswered) return; // Prevent changing after selection
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentIndex]: label,
    }));
  };

  const calculateScore = () => {
    let score = 0;
    questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctLabel) {
        score++;
      }
    });
    return score;
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setIsFinished(true);
    }
  };

  const handleFinish = () => {
    const finalScore = calculateScore();
    const bonusMarks = 3; // +3 Marks locked for completing the formula sprint
    onCompleteSprint(finalScore, bonusMarks);
    onClose();
  };

  const handleProceedNext = () => {
    const finalScore = calculateScore();
    const bonusMarks = 3;
    onCompleteSprint(finalScore, bonusMarks);
    if (onProceedToCaseStudy) {
      onProceedToCaseStudy();
    } else if (onProceedToNextDay) {
      onProceedToNextDay(dayPlan.day + 1);
    } else {
      onClose();
    }
  };

  const handleProceedRoadmap = () => {
    const finalScore = calculateScore();
    const bonusMarks = 3;
    onCompleteSprint(finalScore, bonusMarks);
    if (onOpenRoadmap) {
      onOpenRoadmap();
    } else {
      onClose();
    }
  };

  // Format time as MM:SS
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const score = calculateScore();

  return (
    <div className="absolute inset-0 z-50 bg-[#F6F7FB] flex flex-col overflow-hidden select-none text-slate-900 animate-fade-in font-sans md:rounded-[44px]">
      {/* 1. Top Bar with Timer */}
      <div className="w-full h-14 min-h-[56px] max-h-[56px] px-3.5 sm:px-5 flex items-center justify-between bg-white border-b border-slate-200/90 shrink-0 shadow-2xs z-30 md:rounded-t-[44px]">
        <button
          type="button"
          onClick={onClose}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200/90 hover:bg-slate-100 text-slate-700 active:scale-95 transition-all text-xs font-bold shadow-2xs cursor-pointer min-h-[38px]"
        >
          <ArrowLeft className="w-4 h-4 text-[#796AEF]" />
          <span>Exit</span>
        </button>

        {/* Live Timer Pill */}
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 shadow-2xs font-mono text-xs font-black">
          <Timer className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
          <span>{formatTime(timeLeftSeconds)}</span>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 cursor-pointer active:scale-95 transition-all shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* 2. Scrollable Body Content (with pb-28 sm:pb-32 for sticky bottom bar) */}
      <div className="flex-1 overflow-y-auto overscroll-contain no-scrollbar p-3.5 sm:p-5 space-y-3.5 sm:space-y-4 max-w-md mx-auto w-full pb-28 sm:pb-32">
        {!isFinished ? (
          <>
            {/* Question Progress Header */}
            <div className="flex items-center justify-between text-xs font-black text-slate-600 px-1">
              <span className="flex items-center gap-1.5 text-[#796AEF]">
                <Zap className="w-4 h-4 text-amber-500 fill-amber-500" />
                <span>Question {currentIndex + 1} of {questions.length}</span>
              </span>
              <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full border border-slate-200">
                Formula Sprint
              </span>
            </div>

            {/* Question Prompt Card */}
            <div className="bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 text-left shadow-2xs space-y-3.5 sm:space-y-4">
              <div className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                <MathSpan text={currentQ.prompt} />
              </div>

              {/* 4 Options Grid */}
              <div className="space-y-2 pt-1">
                {currentQ.options.map((opt) => {
                  const isSelected = selectedChoice === opt.label;
                  const isCorrect = opt.label === currentQ.correctLabel;

                  let optionStyle =
                    "bg-slate-50 border-slate-200 text-slate-800 hover:border-[#796AEF]/50 hover:bg-slate-100/80";

                  if (isAnswered) {
                    if (isCorrect) {
                      optionStyle =
                        "bg-emerald-50 border-emerald-300 text-emerald-900 font-bold shadow-2xs";
                    } else if (isSelected) {
                      optionStyle =
                        "bg-rose-50 border-rose-300 text-rose-900 font-bold shadow-2xs";
                    } else {
                      optionStyle = "bg-slate-50/60 border-slate-200/60 text-slate-400 opacity-60";
                    }
                  }

                  return (
                    <button
                      key={opt.label}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(opt.label)}
                      className={`w-full p-3 rounded-2xl border text-left flex items-center justify-between gap-3 transition-all cursor-pointer min-h-[48px] active:scale-[0.99] ${optionStyle}`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-black shrink-0 ${
                            isSelected
                              ? isCorrect
                                ? "bg-emerald-500 text-white"
                                : "bg-rose-500 text-white"
                              : "bg-slate-200/70 text-slate-700"
                          }`}
                        >
                          {opt.label}
                        </span>
                        <span className="text-xs sm:text-[13px] font-medium leading-tight">
                          <MathSpan text={opt.text} />
                        </span>
                      </div>

                      {isAnswered && (
                        <div>
                          {isCorrect && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          )}
                          {isSelected && !isCorrect && (
                            <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                          )}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Explanation Box on Answer */}
              {isAnswered && (
                <div className="p-3 rounded-2xl bg-indigo-50/70 border border-indigo-100 space-y-1 animate-fade-in text-left">
                  <div className="flex items-center gap-1.5 text-[#796AEF] text-[10.5px] font-black uppercase tracking-wide">
                    <BookOpen className="w-3.5 h-3.5 text-[#796AEF]" />
                    <span>Formula Insight:</span>
                  </div>
                  <div className="text-xs text-slate-700 font-medium leading-relaxed">
                    <MathSpan text={currentQ.explanation} />
                  </div>
                </div>
              )}
            </div>
          </>
        ) : (
          /* Sprint Completion Victory Screen */
          <div className="bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl p-5 text-center shadow-lg space-y-4 animate-fade-in">
            <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-amber-400 to-amber-600 text-white flex items-center justify-center mx-auto shadow-md shadow-amber-400/30">
              <Sparkles className="w-8 h-8 text-white fill-white" />
            </div>

            <div className="space-y-1">
              <span className="text-[11px] font-black uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                Step 3 Formula Sprint Smashed! ⚡
              </span>
              <h2 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
                Formula Speed Mastered! (+3 Marks)
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Ab Day {dayPlan.day} ka final step baki hai: Step 4 - Section E Case Study Lab (4 Marks)!
              </p>
            </div>

            {/* Score Display Card */}
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-1">
              <span className="text-2xl sm:text-3xl font-black text-emerald-700 block">
                {score} / {questions.length} Correct
              </span>
              <span className="text-xs font-bold text-emerald-800">
                +3 Bonus Marks Locked for Board Prep!
              </span>
            </div>

            <p className="text-xs text-slate-600 font-medium leading-relaxed px-2">
              Aapki calculation speed aur formula recall exam-ready hai. Yeh marks aapke total bootcamp meter me lock ho gaye hain!
            </p>

            {/* In-Card Primary Next Action */}
            <div className="pt-2">
              <button
                type="button"
                onClick={handleProceedNext}
                className="w-full min-h-[48px] py-3.5 px-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 active:scale-[0.98] text-white font-black text-xs sm:text-sm tracking-wide shadow-md shadow-emerald-500/25 flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                <CheckCircle2 className="w-4 h-4 text-white" />
                <span>Proceed to Step 4: Case Study Lab (4 Marks) 📖 ➔</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 3. Sleek Sticky Bottom Action Bar */}
      <div className="absolute bottom-0 left-0 right-0 px-4 py-2.5 sm:py-3 bg-white/95 backdrop-blur-md border-t border-slate-200/90 shadow-lg z-30 md:rounded-b-[44px]">
        <div className="max-w-md mx-auto">
          {!isFinished ? (
            <button
              type="button"
              disabled={!isAnswered}
              onClick={handleNext}
              className={`w-full min-h-[48px] py-3.5 px-4 rounded-2xl font-black text-xs sm:text-sm tracking-wide shadow-md flex items-center justify-center gap-2 cursor-pointer transition-all ${
                isAnswered
                  ? "bg-[#796AEF] hover:bg-[#6857DE] text-white shadow-[#796AEF]/25 active:scale-[0.98]"
                  : "bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed"
              }`}
            >
              <span>{currentIndex === questions.length - 1 ? "Finish Sprint" : "Next Question"}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleFinish}
                className="min-h-[44px] h-11 px-3.5 rounded-xl border border-slate-200/90 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold transition-all cursor-pointer active:scale-95"
              >
                <span>Back to Hub</span>
              </button>
              <button
                type="button"
                onClick={handleProceedNext}
                className="flex-1 min-h-[44px] h-11 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 active:scale-[0.98] text-white font-black text-xs sm:text-sm tracking-wide shadow-md shadow-emerald-500/25 flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                <CheckCircle2 className="w-4 h-4 text-white" />
                <span>Proceed to Step 4: Case Study Lab ➔</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 4. Pooja Ma'am Floating Co-Pilot for Step 3: Formula Speed Sprint */}
      <PoojaFloatingCopilot
        pageId="speed_sprint"
        pageTitle={`Step 3: 10-Minute Formula Speed Sprint (Day ${dayPlan.day} · ${dayPlan.title})`}
        studentName={studentName}
        floatingClassName="absolute bottom-20 right-4 sm:bottom-20 sm:right-6"
      />
    </div>
  );
};

export default BootcampSpeedSprint;
