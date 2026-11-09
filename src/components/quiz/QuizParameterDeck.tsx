/**
 * QuizParameterDeck.tsx
 * Professional, Mobile-First Parameter Controls (Question Count, Timer, Target & Difficulty)
 * Strict < 200 LOC, 100% modular.
 */
import React from "react";
import { Clock, GraduationCap, Trophy, Play, Info, Flame, Sparkles } from "lucide-react";

interface QuizParameterDeckProps {
  numQuestions: number;
  setNumQuestions: (n: number) => void;
  timePerQuestion: number;
  setTimePerQuestion: (s: number) => void;
  examLevel: "Board" | "Competition";
  setExamLevel: (lvl: "Board" | "Competition") => void;
  difficulty: "Easy" | "Medium" | "Hard";
  setDifficulty: (diff: "Easy" | "Medium" | "Hard") => void;
  totalDurationFormatted: string;
  selectedTopicsCount: number;
  handleStartQuiz: () => void;
  t: any;
  selectedSubject?: string;
}

const QUESTION_COUNTS = [3, 5, 10, 15];
const TIMER_OPTIONS = [
  { value: 15, label: "15s" },
  { value: 30, label: "30s" },
  { value: 45, label: "45s" },
  { value: 60, label: "60s" },
  { value: 0, label: "Untimed 🧘" },
];

export const QuizParameterDeck: React.FC<QuizParameterDeckProps> = ({
  numQuestions,
  setNumQuestions,
  timePerQuestion,
  setTimePerQuestion,
  examLevel,
  setExamLevel,
  difficulty,
  setDifficulty,
  totalDurationFormatted,
  selectedTopicsCount,
  handleStartQuiz,
  t,
  selectedSubject,
}) => {
  return (
    <div className="space-y-3.5 text-left select-none">
      {/* Step 3 Header & Context Summary Card */}
      <div className="bg-white p-3.5 sm:p-4 border border-slate-200/80 rounded-2xl shadow-2xs space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="space-y-0.5 min-w-0">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#796AEF] block">
              Step 3 of 3 · Final Parameters
            </span>
            <h4 className="text-sm font-bold text-slate-900 tracking-tight truncate">
              Configure Your Practice Quiz
            </h4>
          </div>

          {/* Quick Syllabus Pill */}
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-700 text-[11px] font-bold shrink-0">
            <span className="text-[#796AEF]">{selectedSubject || "Quiz"}</span>
            <span className="text-slate-300">·</span>
            <span>{selectedTopicsCount} Topic{selectedTopicsCount !== 1 ? "s" : ""}</span>
          </div>
        </div>

        <p className="text-xs text-slate-500 font-medium">
          Set questions count, timer, and difficulty. When ready, tap start to begin!
        </p>
      </div>

      {/* Parameters Form Card */}
      <div className="bg-white p-4 border border-slate-200/80 rounded-2xl shadow-2xs space-y-4">
        {/* 1. Question Count */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-500">
            <span>Number of Questions</span>
            <span className="text-[#796AEF] font-black font-mono">
              {numQuestions} Questions
            </span>
          </div>

          <div className="grid grid-cols-4 gap-1.5">
            {QUESTION_COUNTS.map((count) => {
              const isSelected = numQuestions === count;
              return (
                <button
                  key={count}
                  type="button"
                  onClick={() => setNumQuestions(count)}
                  className={`py-2 px-1 text-xs font-bold rounded-xl border transition-all cursor-pointer active:scale-95 ${
                    isSelected
                      ? "bg-[#796AEF] text-white border-[#796AEF] shadow-xs font-black"
                      : "bg-[#F6F7FB] hover:bg-slate-100 text-slate-700 border-slate-200/60"
                  }`}
                >
                  {count} Qs
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Timer Per Question */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-500">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#796AEF]" />
              <span>Time Limit Per Question</span>
            </span>
            <span className="text-[#796AEF] font-black font-mono text-[11px]">
              {timePerQuestion === 0 ? "Untimed Mode" : `${timePerQuestion}s / question`}
            </span>
          </div>

          <div className="grid grid-cols-5 gap-1">
            {TIMER_OPTIONS.map((opt) => {
              const isSelected = timePerQuestion === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setTimePerQuestion(opt.value)}
                  className={`py-2 text-[11px] font-bold rounded-xl border transition-all cursor-pointer active:scale-95 ${
                    isSelected
                      ? "bg-[#796AEF] text-white border-[#796AEF] shadow-xs font-black"
                      : "bg-[#F6F7FB] hover:bg-slate-100 text-slate-700 border-slate-200/60"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Exam Target */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-500">
            <span>Exam Standard & Target</span>
            <span
              className={`font-black font-mono text-[10.5px] uppercase ${
                examLevel === "Competition" ? "text-amber-600" : "text-[#796AEF]"
              }`}
            >
              {examLevel === "Competition"
                ? `${t?.levelCompetition || "Competition"} 🏆`
                : `${t?.levelBoard || "School / Board"} 🏫`}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setExamLevel("Board")}
              className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 active:scale-95 ${
                examLevel === "Board"
                  ? "bg-[#796AEF] text-white border-[#796AEF] shadow-xs font-black"
                  : "bg-[#F6F7FB] hover:bg-slate-100 text-slate-700 border-slate-200/60"
              }`}
            >
              <GraduationCap className="w-4 h-4 shrink-0" />
              <span className="truncate">{t?.levelBoard || "School / Board Exam"}</span>
            </button>

            <button
              type="button"
              onClick={() => setExamLevel("Competition")}
              className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 active:scale-95 ${
                examLevel === "Competition"
                  ? "bg-amber-600 text-white border-amber-600 shadow-xs font-black"
                  : "bg-[#F6F7FB] hover:bg-slate-100 text-slate-700 border-slate-200/60"
              }`}
            >
              <Trophy className="w-4 h-4 shrink-0" />
              <span className="truncate">{t?.levelCompetition || "JEE / NEET / Olympiad"}</span>
            </button>
          </div>
        </div>

        {/* 4. Difficulty Tier */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-500">
            <span>Difficulty Level</span>
            <span
              className={`font-black font-mono text-[11px] uppercase ${
                difficulty === "Easy"
                  ? "text-emerald-600"
                  : difficulty === "Hard"
                  ? "text-rose-600"
                  : "text-amber-600"
              }`}
            >
              {difficulty} Level
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {(["Easy", "Medium", "Hard"] as const).map((level) => {
              const isSelected = difficulty === level;
              let activeClass = "";
              if (isSelected) {
                if (level === "Easy") activeClass = "bg-emerald-600 text-white border-emerald-600 font-black shadow-xs";
                else if (level === "Hard") activeClass = "bg-rose-600 text-white border-rose-600 font-black shadow-xs";
                else activeClass = "bg-amber-500 text-white border-amber-500 font-black shadow-xs";
              } else {
                activeClass = "bg-[#F6F7FB] hover:bg-slate-100 text-slate-700 border-slate-200/60 font-bold";
              }

              return (
                <button
                  key={level}
                  type="button"
                  onClick={() => setDifficulty(level)}
                  className={`py-2 text-xs rounded-xl border transition-all cursor-pointer active:scale-95 ${activeClass}`}
                >
                  {level}
                </button>
              );
            })}
          </div>
        </div>

        {/* Estimated Duration Strip */}
        <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-500">
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#796AEF]" />
            <span>Estimated Test Duration:</span>
          </span>
          <span className="font-black text-slate-900 bg-slate-100 px-2.5 py-0.5 rounded-md">
            {totalDurationFormatted}
          </span>
        </div>
      </div>

      {/* Guidelines Tip Card */}
      <div className="bg-indigo-50/50 border border-indigo-100/80 p-3 rounded-2xl flex items-start gap-2.5 text-xs leading-relaxed text-slate-600">
        <Info className="w-4 h-4 text-[#796AEF] shrink-0 mt-0.5" />
        <div className="space-y-0.5 text-[11.5px]">
          <span className="font-bold text-slate-900 block">Classroom Exam Protocol:</span>
          <p>
            Questions are generated strictly from your selected topics. Backtracking is disabled to build exam focus.
          </p>
        </div>
      </div>

      {/* Primary Start CTA Button */}
      <button
        type="button"
        onClick={handleStartQuiz}
        disabled={selectedTopicsCount === 0}
        className={`w-full min-h-[48px] py-3.5 px-4 rounded-2xl font-bold font-sans text-xs tracking-wider uppercase transition-all duration-200 flex items-center justify-center gap-2 shadow-sm ${
          selectedTopicsCount === 0
            ? "bg-slate-200 text-slate-400 cursor-not-allowed"
            : "bg-[#796AEF] hover:bg-[#6858e0] text-white active:scale-[0.98] cursor-pointer hover:shadow-md"
        }`}
      >
        <Play className="w-4 h-4 fill-white" />
        <span>
          {selectedTopicsCount === 0
            ? "Select at least 1 topic to start"
            : `Start Targeted Practice Quiz (${selectedTopicsCount} Topic${
                selectedTopicsCount > 1 ? "s" : ""
              }) ⚡`}
        </span>
      </button>
    </div>
  );
};

export default QuizParameterDeck;
