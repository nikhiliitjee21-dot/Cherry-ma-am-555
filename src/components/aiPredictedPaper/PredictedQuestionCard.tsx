import React from "react";
import { Eye, EyeOff, Award, CheckCircle2, AlertTriangle, Flame } from "lucide-react";
import { PredictedQuestionItem } from "../../types";

interface PredictedQuestionCardProps {
  question: PredictedQuestionItem;
  isExpanded: boolean;
  onToggleExpand: () => void;
}

export const PredictedQuestionCard: React.FC<PredictedQuestionCardProps> = ({
  question,
  isExpanded,
  onToggleExpand,
}) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:border-slate-300 transition-all overflow-hidden">
      {/* Question Header & Body */}
      <div className="p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="w-8 h-8 rounded-xl bg-slate-900 text-white font-black text-xs font-mono flex items-center justify-center shadow-xs">
              Q{question.questionNumber}
            </span>
            <span
              className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full font-mono ${
                question.section === "A"
                  ? "bg-blue-100 text-blue-800"
                  : question.section === "B"
                  ? "bg-teal-100 text-teal-800"
                  : question.section === "C"
                  ? "bg-amber-100 text-amber-800"
                  : question.section === "D"
                  ? "bg-purple-100 text-purple-800"
                  : "bg-emerald-100 text-emerald-800"
              }`}
            >
              Section {question.section} • {question.marks} Mark{question.marks > 1 ? "s" : ""}
            </span>
            <span className="text-[10px] text-slate-500 font-mono font-medium">
              {question.chapter} ({question.topic})
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] font-extrabold font-mono text-amber-800 bg-amber-100/80 px-2 py-0.5 rounded-full flex items-center gap-1">
              <Flame className="w-3 h-3 text-amber-600" />
              <span>{question.predictionConfidence}% Prediction Score</span>
            </span>
            {question.pyqReferenceYears && question.pyqReferenceYears.length > 0 && (
              <span className="text-[10px] font-mono text-slate-500 hidden sm:inline">
                PYQ: {question.pyqReferenceYears.join(", ")}
              </span>
            )}
          </div>
        </div>

        {/* Question Content */}
        <div className="text-sm font-semibold text-slate-900 leading-relaxed whitespace-pre-line pl-1">
          {question.questionText}
        </div>

        {/* Options if MCQ */}
        {question.options && question.options.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 pl-1">
            {question.options.map((opt, oIdx) => (
              <div
                key={oIdx}
                className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/70 text-xs text-slate-800 font-mono"
              >
                {opt}
              </div>
            ))}
          </div>
        )}

        {/* Internal Choice Alternative */}
        {question.hasInternalChoice && question.orAlternativeQuestionText && (
          <div className="mt-3 p-3 rounded-xl bg-amber-50/60 border border-amber-200/80 space-y-1.5">
            <div className="text-[10px] font-extrabold text-amber-800 uppercase font-mono tracking-wider">
              [OR ALTERNATIVE CHOICE QUESTION]:
            </div>
            <p className="text-xs text-slate-800 leading-relaxed font-medium whitespace-pre-line">
              {question.orAlternativeQuestionText}
            </p>
          </div>
        )}

        {/* Toggle Solution Button */}
        <div className="pt-2 flex items-center justify-between border-t border-slate-100">
          <button
            type="button"
            onClick={onToggleExpand}
            className="flex items-center gap-1.5 text-xs font-bold font-mono text-indigo-600 hover:text-indigo-800 cursor-pointer py-1"
          >
            {isExpanded ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>{isExpanded ? "Hide Marking Scheme" : "View Official Step-Wise Marking Scheme"}</span>
          </button>

          <span className="text-[11px] font-mono text-slate-400">
            {isExpanded ? "Solution Expanded" : "Answer Hidden"}
          </span>
        </div>
      </div>

      {/* Expanded Marking Scheme & Solution Details */}
      {isExpanded && (
        <div className="px-4 pb-5 sm:px-6 sm:pb-6 pt-3 bg-slate-50 border-t border-slate-100 space-y-3.5 text-xs">
          {/* Step-Wise Marks Breakdown */}
          <div className="space-y-2">
            <div className="font-extrabold text-slate-900 font-mono uppercase tracking-wider flex items-center gap-1.5 text-[11px]">
              <Award className="w-3.5 h-3.5 text-indigo-600" />
              <span>Official CBSE Step-Wise Marking Scheme:</span>
            </div>
            <div className="space-y-1.5">
              {question.officialMarkingScheme.stepWiseMarks.map((stepItem, sIdx) => (
                <div
                  key={sIdx}
                  className="flex items-start justify-between gap-3 p-2.5 rounded-xl bg-white border border-slate-200/80"
                >
                  <div className="flex items-start gap-2">
                    <span className="text-slate-400 font-mono font-bold shrink-0">{sIdx + 1}.</span>
                    <span className="text-slate-800 leading-snug font-medium">{stepItem.step}</span>
                  </div>
                  <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-mono font-bold shrink-0">
                    +{stepItem.marksAwarded} M
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Final Answer Highlight Box */}
          <div className="p-3 rounded-xl bg-emerald-50/80 border border-emerald-200 flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="font-bold text-emerald-950 font-mono">Final Required Answer:</span>
              <span className="text-emerald-900 font-extrabold font-mono">
                {question.officialMarkingScheme.finalAnswer}
              </span>
            </div>
            {question.officialMarkingScheme.keyConceptOrFormula && (
              <div className="text-[11px] font-mono text-emerald-800 bg-white/70 px-2 py-0.5 rounded border border-emerald-200/60">
                Concept: {question.officialMarkingScheme.keyConceptOrFormula}
              </div>
            )}
          </div>

          {/* Common Trap Warning */}
          {question.officialMarkingScheme.commonMistakesWarning && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200/80 flex items-start gap-2.5 text-rose-900">
              <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <span className="font-extrabold font-mono uppercase text-[10px] tracking-wider text-rose-800">
                  ⚠️ Danger Trap & Student Pitfall:
                </span>
                <p className="text-[11px] leading-relaxed">
                  {question.officialMarkingScheme.commonMistakesWarning}
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
