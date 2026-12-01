/**
 * QuizSolutionsReview.tsx
 * Detailed Question Solutions & Explanations Review Component with
 * Option Distractor Misconception Logics and Time Telemetry.
 */
import React, { useState } from "react";
import { BookOpen, HelpCircle, AlertTriangle, Sparkles, Clock, ChevronDown, ChevronUp } from "lucide-react";
import { QuizQuestion, QuizAnswerHistoryItem } from "./quizTypes";

interface QuizSolutionsReviewProps {
  questions: QuizQuestion[];
  answersHistory: QuizAnswerHistoryItem[];
  onAskCherryQuestion?: (q: QuizQuestion, idx: number) => void;
}

export const QuizSolutionsReview: React.FC<QuizSolutionsReviewProps> = ({
  questions,
  answersHistory,
  onAskCherryQuestion
}) => {
  const [collapsed, setCollapsed] = useState<Record<number, boolean>>({});

  const toggleCollapse = (idx: number) => {
    setCollapsed(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className="bg-white border border-slate-200/80 p-3.5 sm:p-4 rounded-2xl shadow-xs space-y-3.5 text-left select-none">
      <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
        <div className="flex items-center gap-1.5">
          <BookOpen className="w-4 h-4 text-[#796AEF] shrink-0" />
          <h6 className="text-[12px] font-sans font-black uppercase tracking-wider text-slate-900">
            Detailed Solutions & Distractor Diagnosis
          </h6>
        </div>
        <span className="text-[10px] sm:text-[11px] font-mono text-slate-500 font-bold">
          {questions.length} Questions
        </span>
      </div>

      <div className="space-y-3.5 divide-y divide-slate-100">
        {questions.map((q, idx) => {
          const record = answersHistory.find(h => h.questionIndex === idx);
          const isCorrect = record ? record.isCorrect : false;
          const selectedOpt = record ? record.selectedOption : -1;
          const distractors = q.distractorLogics || q.metadata?.optionDistractors || [];
          const isItemCollapsed = Boolean(collapsed[idx]);

          return (
            <div key={q.id || idx} className="pt-3.5 first:pt-0 space-y-2.5">
              {/* Question Header & Quadrant Badges */}
              <div 
                onClick={() => toggleCollapse(idx)}
                className="flex items-start justify-between gap-2 cursor-pointer group"
              >
                <div className="space-y-1 flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[10px] font-mono font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md uppercase">
                      Q{idx + 1}
                    </span>
                    {record?.timeSpentSeconds !== undefined && (
                      <span className="text-[9.5px] font-mono font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 flex items-center gap-1">
                        <Clock className="w-3 h-3 text-slate-400 shrink-0" />
                        <span>{record.timeSpentSeconds}s</span>
                        <span className="text-slate-400">({record.idealTimeSeconds || 60}s)</span>
                      </span>
                    )}
                    {record?.confidence && (
                      <span className={`text-[9.5px] font-bold px-1.5 py-0.5 rounded ${
                        record.confidence === "sure"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                          : "bg-amber-50 text-amber-700 border border-amber-100"
                      }`}>
                        {record.confidence === "sure" ? "🎯 Sure" : "🎲 Guess"}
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
                  <h5 className="text-[13px] sm:text-[14px] font-bold text-slate-900 leading-snug break-words">
                    {q.question}
                  </h5>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {selectedOpt === -1 ? (
                    <span className="text-[10px] font-bold uppercase bg-amber-50 text-amber-600 px-2 py-0.5 rounded-md border border-amber-100">
                      Timed Out
                    </span>
                  ) : isCorrect ? (
                    <span className="text-[10px] font-bold uppercase bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-md border border-emerald-100">
                      Correct ✓
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold uppercase bg-rose-50 text-rose-600 px-2 py-0.5 rounded-md border border-rose-100">
                      Incorrect ✗
                    </span>
                  )}
                  <button
                    type="button"
                    aria-label="Toggle Details"
                    className="p-1 rounded-lg text-slate-400 group-hover:text-slate-600"
                  >
                    {isItemCollapsed ? (
                      <ChevronDown className="w-4 h-4" />
                    ) : (
                      <ChevronUp className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Collapsible Content */}
              {!isItemCollapsed && (
                <div className="space-y-2.5 pt-1">
                  {/* Options with Distractor Feedback */}
                  <div className="grid grid-cols-1 gap-1.5">
                    {q.options.map((opt, oIdx) => {
                      const wasSelected = selectedOpt === oIdx;
                      const isTheCorrectOpt = q.correctAnswer === oIdx;
                      const distractor = distractors.find(d => d.optionIndex === oIdx);

                      let badgeClass = "border-slate-200/80 text-slate-700 bg-slate-50/60";
                      if (isTheCorrectOpt) {
                        badgeClass = "border-emerald-200 bg-emerald-50/80 text-emerald-950 font-bold";
                      } else if (wasSelected && !isCorrect) {
                        badgeClass = "border-rose-200 bg-rose-50/80 text-rose-950 font-bold";
                      }

                      return (
                        <div key={oIdx} className="space-y-1">
                          <div
                            className={`p-2.5 rounded-xl border text-[11.5px] sm:text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 transition-colors ${badgeClass}`}
                          >
                            <span className="leading-snug break-words flex-1">{opt}</span>
                            <div className="flex items-center gap-1.5 shrink-0 self-start sm:self-center">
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
                            <div className="p-2.5 rounded-xl bg-rose-50/80 border border-rose-200/70 text-[11px] sm:text-xs text-rose-900 space-y-1 ml-1 sm:ml-2">
                              <div className="font-bold flex items-center gap-1 text-[10.5px] text-rose-700">
                                <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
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
                    <div className="bg-slate-50 border border-slate-200/80 p-2.5 rounded-xl flex items-start gap-1.5 text-[11px] sm:text-xs font-mono break-words">
                      <span className="font-bold text-[#796AEF] shrink-0">Formula / Rule:</span>
                      <span className="text-slate-800">{q.calculationFormula}</span>
                    </div>
                  )}

                  {/* Detailed Explanation */}
                  <div className="bg-[#796AEF]/5 border border-[#796AEF]/15 p-3 rounded-xl space-y-1">
                    <div className="flex items-center gap-1 text-[#796AEF] text-[10.5px] sm:text-[11px] font-bold uppercase tracking-wider">
                      <HelpCircle className="w-3.5 h-3.5 text-[#796AEF] shrink-0" />
                      <span>Explanation & Reasoning:</span>
                    </div>
                    <p className="text-[11.5px] sm:text-[12px] text-slate-700 leading-relaxed font-medium break-words">
                      {q.explanation}
                    </p>
                  </div>

                  {/* Socratic Chalkboard Action Loop */}
                  {onAskCherryQuestion && (
                    <button
                      type="button"
                      onClick={() => onAskCherryQuestion(q, idx)}
                      className="w-full min-h-[42px] py-2 px-3 rounded-xl bg-indigo-50/80 hover:bg-indigo-100/90 border border-[#796AEF]/30 text-xs font-bold text-[#796AEF] flex items-center justify-center gap-1.5 transition-all cursor-pointer active:scale-95 touch-manipulation shadow-2xs"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#796AEF] shrink-0" />
                      <span>Ask Cherry Ma'am to solve on Blackboard 🧑‍🏫📝</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default QuizSolutionsReview;
