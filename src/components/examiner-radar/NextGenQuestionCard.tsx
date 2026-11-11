import React, { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Sparkles,
  Award,
} from "lucide-react";
import { NextGenExpectedQuestion } from "../../types/examinerMutationTypes";

interface NextGenQuestionCardProps {
  question: NextGenExpectedQuestion;
  isMastered: boolean;
  onToggleMastered: (id: string) => void;
}

export const NextGenQuestionCard: React.FC<NextGenQuestionCardProps> = ({
  question,
  isMastered,
  onToggleMastered,
}) => {
  const [showSolution, setShowSolution] = useState(false);

  return (
    <div
      className={`rounded-xl border transition-all shadow-md p-5 ${
        isMastered
          ? "bg-slate-800/60 border-emerald-500/40"
          : "bg-slate-800/90 border-slate-700/80 hover:border-amber-500/40"
      }`}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-slate-700/60">
        <div className="flex items-center gap-3">
          <span className="w-8 h-8 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-300 font-extrabold text-sm flex items-center justify-center shrink-0 shadow-inner">
            Q{question.questionNumber}
          </span>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="text-base font-bold text-slate-100">{question.title}</h4>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-700 text-slate-300 border border-slate-600">
                {question.chapterName}
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30">
                {question.marks}
              </span>
            </div>
            <div className="text-xs text-amber-400/90 mt-1 flex items-center gap-1 font-medium">
              <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Twist Applied: {question.twistPatternApplied}</span>
            </div>
          </div>
        </div>

        {/* Mastered button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => onToggleMastered(question.id)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
              isMastered
                ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/30"
                : "bg-slate-700/60 text-slate-400 border-slate-600 hover:text-slate-200 hover:bg-slate-700"
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            <span>{isMastered ? "Mastered" : "Mark Mastered"}</span>
          </button>
        </div>
      </div>

      {/* Question Statement */}
      <div className="mt-4 p-4 rounded-xl bg-slate-900/90 border border-slate-700/60 font-medium text-slate-200 text-sm leading-relaxed whitespace-pre-line">
        {question.questionText}
      </div>

      {/* Examiner Trap Alert */}
      <div className="mt-3.5 p-3.5 rounded-lg bg-rose-950/25 border border-rose-500/30">
        <div className="flex items-center gap-1.5 text-xs font-bold text-rose-300 mb-1">
          <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
          <span>Examiner Trap Warning (Where 90% of students lose marks):</span>
        </div>
        <p className="text-xs text-rose-200/90 leading-relaxed pl-5">
          {question.examinerTrapWarning}
        </p>
      </div>

      {/* Reveal Solution Bar */}
      <div className="mt-4 pt-3 border-t border-slate-700/60 flex items-center justify-between">
        <button
          onClick={() => setShowSolution(!showSolution)}
          className="flex items-center gap-2 text-xs font-bold text-amber-300 hover:text-amber-200 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 px-3.5 py-1.5 rounded-lg transition cursor-pointer"
        >
          {showSolution ? (
            <>
              <EyeOff className="w-3.5 h-3.5" />
              <span>Hide Model Solution</span>
              <ChevronUp className="w-3.5 h-3.5 ml-1" />
            </>
          ) : (
            <>
              <Eye className="w-3.5 h-3.5" />
              <span>Reveal Complete Step-by-Step Model Solution</span>
              <ChevronDown className="w-3.5 h-3.5 ml-1" />
            </>
          )}
        </button>

        <span className="text-[11px] text-slate-400 font-mono">
          {question.solutionSteps.length} Steps to Perfect Marks
        </span>
      </div>

      {/* Collapsible Model Solution */}
      {showSolution && (
        <div className="mt-4 space-y-3 bg-slate-900/60 rounded-xl p-4 border border-slate-700/60">
          <div className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            Official Marking Scheme Step-by-Step Breakdown:
          </div>

          {question.solutionSteps.map((step) => (
            <div
              key={step.stepNumber}
              className="p-3 rounded-lg bg-slate-800/80 border border-slate-700/50 space-y-1.5"
            >
              <div className="flex items-center justify-between text-xs font-bold text-amber-300">
                <span>
                  Step {step.stepNumber}: {step.stepTitle}
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-line">
                {step.stepDetail}
              </p>
              {step.mathExpression && (
                <div className="mt-1.5 px-3 py-2 rounded bg-slate-950/80 border border-slate-700/60 font-mono text-xs text-emerald-300 overflow-x-auto">
                  {step.mathExpression}
                </div>
              )}
            </div>
          ))}

          {/* Final Answer Callout */}
          <div className="p-3.5 rounded-lg bg-emerald-950/30 border border-emerald-500/40 flex items-center justify-between gap-3 mt-3">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                  Final Verified Answer:
                </span>
                <div className="text-sm font-bold text-emerald-200 font-mono mt-0.5">
                  {question.finalAnswer}
                </div>
              </div>
            </div>
            <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30 shrink-0">
              Full Marks Guaranteed
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
