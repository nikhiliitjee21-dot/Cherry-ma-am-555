/**
 * TopQuestionsCard.tsx
 * High-yield 10 exam-predicted questions extracted from uploaded notes/pages.
 * Strict < 300 LOC cap and clean presentation layout.
 */
import React, { useState } from "react";
import { ExamQuestionItem } from "../../../types/magicStudio";
import { MathRenderer } from "../../MathRenderer";

interface TopQuestionsCardProps {
  questions?: ExamQuestionItem[];
  fallbackMarkdown?: string;
}

export const TopQuestionsCard: React.FC<TopQuestionsCardProps> = ({ questions = [], fallbackMarkdown }) => {
  const [revealedIds, setRevealedIds] = useState<Record<number, boolean>>({});

  const toggleHint = (id: number) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  if (questions.length === 0) {
    return (
      <div className="p-4 bg-orange-50/70 border border-orange-200 rounded-2xl text-slate-800 text-xs leading-relaxed text-left">
        <MathRenderer text={fallbackMarkdown || "No questions found"} isLightBg={true} />
      </div>
    );
  }

  return (
    <div className="w-full space-y-3 text-left">
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <span className="text-base">❓</span>
          <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide">
            Top Exam-Predicted Questions
          </h4>
        </div>
        <span className="text-[10px] bg-orange-50 text-orange-700 border border-orange-200 font-bold px-2 py-0.5 rounded-full">
          {questions.length} Hotlist Questions
        </span>
      </div>

      <div className="space-y-2.5">
        {questions.map((q, idx) => {
          const qId = q.id || idx + 1;
          const isRevealed = Boolean(revealedIds[qId]);

          return (
            <div
              key={qId}
              className="p-3.5 bg-white border border-slate-200/90 rounded-2xl shadow-2xs space-y-2 hover:border-orange-300 transition-all"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2 flex-1">
                  <span className="shrink-0 w-5 h-5 rounded-full bg-orange-100 text-orange-800 text-[10px] font-bold flex items-center justify-center mt-0.5">
                    Q{idx + 1}
                  </span>
                  <div className="text-xs font-bold text-slate-800 leading-snug">
                    <MathRenderer text={q.question} isLightBg={true} />
                  </div>
                </div>
                <span className="shrink-0 text-[9.5px] font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md border border-slate-200">
                  {q.marks || "2 Marks"}
                </span>
              </div>

              {q.answerHint && (
                <div className="pl-7 pt-1">
                  <button
                    type="button"
                    onClick={() => toggleHint(qId)}
                    className="text-[10.5px] font-bold text-[#796AEF] hover:text-[#6857e2] flex items-center gap-1 active:scale-95 cursor-pointer"
                  >
                    <span>{isRevealed ? "Hide Hint / Key Points ▲" : "Show Model Answer Hint ▼"}</span>
                  </button>

                  {isRevealed && (
                    <div className="mt-2 p-2.5 bg-orange-50/60 rounded-xl border border-orange-200/80 text-[11.5px] text-orange-950 leading-relaxed font-sans">
                      <MathRenderer text={q.answerHint} isLightBg={true} />
                    </div>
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

export default TopQuestionsCard;
