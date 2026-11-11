import React, { useState } from "react";
import { 
  Sparkles, 
  AlertTriangle, 
  CheckCircle2, 
  Circle, 
  Unlock, 
  ChevronDown, 
  ChevronUp, 
  Lightbulb,
  FileCheck
} from "lucide-react";
import { MotherQuestionItem } from "../../types/motherQuestionTypes";

interface MotherQuestionCardProps {
  question: MotherQuestionItem;
  isMastered: boolean;
  onToggleMastered: (id: string) => void;
}

export const MotherQuestionCard: React.FC<MotherQuestionCardProps> = ({
  question,
  isMastered,
  onToggleMastered,
}) => {
  const [showSolution, setShowSolution] = useState(true);
  const [showUnlockedPYQs, setShowUnlockedPYQs] = useState(true);

  return (
    <div
      className={`rounded-2xl md:rounded-3xl border transition-all p-5 sm:p-7 space-y-5 shadow-lg ${
        isMastered
          ? "bg-slate-900/90 border-emerald-500/40 shadow-emerald-950/20"
          : "bg-slate-900/70 border-slate-700/80 hover:border-slate-600"
      }`}
    >
      {/* Top Meta Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
              {question.chapterName}
            </span>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
              {question.category}
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">
              {question.marksTypical}
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-black text-slate-100 mt-1">
            {question.title}
          </h3>
        </div>

        {/* Mastered Toggle Button */}
        <button
          onClick={() => onToggleMastered(question.id)}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer shrink-0 self-start sm:self-center border ${
            isMastered
              ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
              : "bg-slate-800 hover:bg-slate-700 text-slate-400 border-slate-700"
          }`}
        >
          {isMastered ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Blueprint Mastered</span>
            </>
          ) : (
            <>
              <Circle className="w-4 h-4 text-slate-500" />
              <span>Mark as Mastered</span>
            </>
          )}
        </button>
      </div>

      {/* Concepts Combined Tag Cloud */}
      <div className="space-y-1.5">
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          Concepts & Formulas Synthesized Into This Question:
        </span>
        <div className="flex flex-wrap gap-1.5">
          {question.conceptsCombined.map((c, i) => (
            <span
              key={i}
              className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-800/90 text-purple-200 border border-purple-900/40 font-medium"
            >
              • {c}
            </span>
          ))}
        </div>
      </div>

      {/* The Master Mother Question Statement */}
      <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-purple-950/20 border border-purple-500/30 space-y-2">
        <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-400">
          The Master Blueprint Problem:
        </span>
        <p className="text-xs sm:text-sm text-slate-100 font-medium leading-relaxed">
          {question.questionText}
        </p>
      </div>

      {/* ⚠️ The Exact Stuck Point Alert */}
      <div className="p-4 rounded-2xl bg-rose-950/20 border border-rose-900/40 space-y-2">
        <div className="flex items-center gap-2 text-rose-300 text-xs font-bold">
          <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
          <span>The Exact Stuck Point (Step #{question.stuckPoint.stepNumber}): {question.stuckPoint.stuckTrapTitle}</span>
        </div>
        <p className="text-xs text-rose-200/90 leading-relaxed pl-6">
          {question.stuckPoint.trapDescription}
        </p>
        <div className="flex items-start gap-2 text-[11px] text-amber-300 bg-amber-950/30 border border-amber-900/30 rounded-xl p-2.5 mt-2 ml-6">
          <Lightbulb className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
          <span><strong>Master Pro-Tip:</strong> {question.stuckPoint.proTipToAvoid}</span>
        </div>
      </div>

      {/* 🔓 Unlocked Smaller PYQs Breakdown */}
      <div className="rounded-2xl border border-slate-800 bg-slate-950/40 overflow-hidden">
        <button
          onClick={() => setShowUnlockedPYQs(!showUnlockedPYQs)}
          className="w-full px-4 py-3 flex items-center justify-between text-xs font-bold text-slate-300 hover:bg-slate-800/40 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-2 text-cyan-300">
            <Unlock className="w-4 h-4 text-cyan-400" />
            <span>Smaller PYQs Conquered Automatically ({question.unlockedPYQs.length} Types Unlocked)</span>
          </div>
          {showUnlockedPYQs ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {showUnlockedPYQs && (
          <div className="p-4 pt-1 space-y-2.5 border-t border-slate-800/60 divide-y divide-slate-800/40">
            {question.unlockedPYQs.map((pyq, i) => (
              <div key={i} className="pt-2 first:pt-0 space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-200">
                    {pyq.pyqTitle}
                  </span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800/40 font-bold">
                      {pyq.typicalMarks}
                    </span>
                    <span className="text-[10px] text-slate-400">
                      {pyq.frequency}
                    </span>
                  </div>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  ✓ {pyq.howCovered}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Step-by-Step Comprehensive Solution */}
      <div className="rounded-2xl border border-slate-800 bg-slate-950/60 overflow-hidden">
        <button
          onClick={() => setShowSolution(!showSolution)}
          className="w-full px-4 py-3 flex items-center justify-between text-xs font-bold text-slate-300 hover:bg-slate-800/40 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-2 text-emerald-400">
            <FileCheck className="w-4 h-4 text-emerald-400" />
            <span>Step-by-Step Master Solution ({question.stepByStepSolution.length} Steps)</span>
          </div>
          {showSolution ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {showSolution && (
          <div className="p-4 pt-2 space-y-3.5 border-t border-slate-800/60">
            {question.stepByStepSolution.map((s) => (
              <div key={s.stepNumber} className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-300">
                  <span className="w-5 h-5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 flex items-center justify-center text-[10px]">
                    {s.stepNumber}
                  </span>
                  <span>{s.stepTitle}</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed pl-7">
                  {s.stepDetail}
                </p>
                {s.mathExpression && (
                  <div className="ml-7 p-2 rounded-xl bg-slate-900 font-mono text-xs text-amber-300 border border-slate-800">
                    {s.mathExpression}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
