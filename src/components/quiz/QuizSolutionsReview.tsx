/**
 * QuizSolutionsReview.tsx
 * Detailed Question Solutions & Explanations Review Component with
 * Option Distractor Misconception Logics and Time Telemetry.
 */
import React from "react";
import { BookOpen, HelpCircle, AlertTriangle, Sparkles, Clock, Target } from "lucide-react";
import { QuizQuestion, QuizAnswerHistoryItem } from "./quizTypes";

interface QuizSolutionsReviewProps {
  questions: QuizQuestion[];
  answersHistory: QuizAnswerHistoryItem[];
}

export const QuizSolutionsReview: React.FC<QuizSolutionsReviewProps> = ({
  questions,
  answersHistory
}) => {
  return (
    <div className="bg-white border border-slate-200/80 p-4 rounded-2xl shadow-xs space-y-4 text-left select-none">
      <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
        <div className="flex items-center gap-1.5">
          <BookOpen className="w-4 h-4 text-[#796AEF]" />
          <h6 className="text-[12px] font-sans font-black uppercase tracking-wider text-slate-900">
            Detailed Solutions & Distractor Diagnosis
          </h6>
        </div>
        <span className="text-[10px] font-mono text-slate-500 font-medium">
          {questions.length} Questions Reviewed
        </span>
      </div>

      <div className="space-y-4 divide-y divide-slate-100">
        {questions.map((q, idx) => {
          const record = answersHistory.find(h => h.questionIndex === idx);
          const isCorrect = record ? record.isCorrect : false;
          const selectedOpt = record ? record.selectedOption : -1;
          const distractors = q.distractorLogics || q.metadata?.optionDistractors || [];

          return (
            <div key={q.id || idx} className="pt-3.5 first:pt-0 space-y-2.5">
              {/* Question Header & Quadrant Badges */}
              <div className="flex items-start justify-between gap-2 flex-wrap">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">
                      Q{idx + 1}
                    </span>
                    {record?.timeSpentSeconds !== undefined && (
                      <span className="text-[9.5px] font-mono font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 flex items-center gap-1">
                        <Clock className="w-3 h-3 text-slate-400" />
                        <span>{record.timeSpentSeconds}s</span>
                        <span className="text-slate-400">(Ideal: {record.idealTimeSeconds || 60}s)</span>
                      </span>
                    )}
                    {record?.confidence && (
                      <span className={`text-[9.5px] font-bold px-1.5 py-0.5 rounded ${
                        record.confidence === "sure"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                          : "bg-amber-50 text-amber-700 border border-amber-100"
                      }`}>
                        {record.confidence === "sure" ? "🎯 Marked Sure" : "🎲 Marked Guess"}
                      </span>
                    )}
                    {record?.quadrant && (
                      <span className={`text-[9.5px] font-bold px-1.5 py-0.5 rounded ${
                        record.quadrant === "mastery"
                          ? "bg-emerald-100/80 text-emerald-900"
                          : record.quadrant === "speed_gap"
                          ? "bg-sky-100/80 text-sky-900"
                          : record.quadrant === "silly_mistake"
                          ? "bg-amber-100/80 text-amber-900"
                          : "bg-rose-100/80 text-rose-900"
                      }`}>
                        {record.quadrant === "mastery" && "🌟 Mastery"}
                        {record.quadrant === "speed_gap" && "⏳ Speed Gap"}
                        {record.quadrant === "silly_mistake" && "⚡ Silly Mistake"}
                        {record.quadrant === "concept_gap" && "🚨 Concept Gap"}
                      </span>
                    )}
                  </div>
                  <h5 className="text-[13px] font-bold text-slate-900 leading-snug">
                    {q.question}
                  </h5>
                </div>

                {selectedOpt === -1 ? (
                  <span className="text-[10px] font-bold uppercase bg-amber-50 text-amber-600 px-2 py-0.5 rounded-md shrink-0 border border-amber-100">
                    Timed Out
                  </span>
                ) : isCorrect ? (
                  <span className="text-[10px] font-bold uppercase bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-md shrink-0 border border-emerald-100">
                    Correct ✓
                  </span>
                ) : (
                  <span className="text-[10px] font-bold uppercase bg-rose-50 text-rose-600 px-2 py-0.5 rounded-md shrink-0 border border-rose-100">
                    Incorrect ✗
                  </span>
                )}
              </div>

              {/* Options with Distractor Feedback */}
              <div className="grid grid-cols-1 gap-1.5">
                {q.options.map((opt, oIdx) => {
                  const wasSelected = selectedOpt === oIdx;
                  const isTheCorrectOpt = q.correctAnswer === oIdx;
                  const distractor = distractors.find(d => d.optionIndex === oIdx);

                  let badgeClass = "border-slate-200/80 text-slate-600 bg-slate-50/60";
                  if (isTheCorrectOpt) {
                    badgeClass = "border-emerald-200 bg-emerald-50/80 text-emerald-900 font-bold";
                  } else if (wasSelected && !isCorrect) {
                    badgeClass = "border-rose-200 bg-rose-50/80 text-rose-900 font-bold";
                  }

                  return (
                    <div key={oIdx} className="space-y-1">
                      <div
                        className={`p-2 rounded-xl border text-[11.5px] flex items-center justify-between transition-colors ${badgeClass}`}
                      >
                        <span className="leading-tight">{opt}</span>
                        <div className="flex items-center gap-1.5 shrink-0 ml-2">
                          {isTheCorrectOpt && (
                            <span className="text-[9.5px] font-mono font-bold text-emerald-700 uppercase bg-emerald-100 px-1.5 py-0.5 rounded">
                              Correct Answer ✓
                            </span>
                          )}
                          {wasSelected && !isTheCorrectOpt && (
                            <span className="text-[9.5px] font-mono font-bold text-rose-700 uppercase bg-rose-100 px-1.5 py-0.5 rounded">
                              Your Pick ✗
                            </span>
                          )}
                          {wasSelected && isTheCorrectOpt && (
                            <span className="text-[9.5px] font-mono font-bold text-emerald-700 uppercase bg-emerald-100 px-1.5 py-0.5 rounded">
                              Your Pick ✓
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Distractor Misconception Logic for Selected Wrong Option */}
                      {wasSelected && !isCorrect && (record?.chosenDistractorReason || distractor?.logic) && (
                        <div className="p-2 rounded-xl bg-rose-50/80 border border-rose-200/70 text-[11px] text-rose-900 space-y-0.5 ml-2">
                          <div className="font-bold flex items-center gap-1 text-[10px] text-rose-700">
                            <AlertTriangle className="w-3 h-3 text-rose-600 shrink-0" />
                            <span>Why you picked this option (Trap Analysis):</span>
                          </div>
                          <p className="font-medium text-rose-800 leading-snug">
                            {record?.chosenDistractorReason || distractor?.logic}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Mathematical Formula / Calculation rule */}
              {q.calculationFormula && q.calculationFormula !== "None" && (
                <div className="bg-slate-50 border border-slate-200/80 p-2 rounded-xl flex items-start gap-1.5 text-[11px] font-mono">
                  <span className="font-bold text-[#796AEF] shrink-0">Formula / Rule:</span>
                  <span className="text-slate-800">{q.calculationFormula}</span>
                </div>
              )}

              {/* Detailed Explanation */}
              <div className="bg-[#796AEF]/5 border border-[#796AEF]/15 p-2.5 rounded-xl space-y-1">
                <div className="flex items-center gap-1 text-[#796AEF] text-[10.5px] font-bold uppercase tracking-wider">
                  <HelpCircle className="w-3 h-3 text-[#796AEF]" />
                  <span>Explanation & Reasoning:</span>
                </div>
                <p className="text-[11.5px] text-slate-700 leading-relaxed font-medium">
                  {q.explanation}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default QuizSolutionsReview;
