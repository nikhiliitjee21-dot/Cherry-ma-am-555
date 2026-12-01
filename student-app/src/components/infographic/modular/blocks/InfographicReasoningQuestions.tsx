import React from "react";
import { HelpCircle, CheckCircle2 } from "lucide-react";

export interface ReasoningQuestionItem {
  number: number;
  question: string;
  answer: string;
  highlightFormula?: string;
}

export interface InfographicReasoningQuestionsProps {
  title?: string;
  subtitle?: string;
  questions: ReasoningQuestionItem[];
}

export const InfographicReasoningQuestions: React.FC<InfographicReasoningQuestionsProps> = ({
  title = "REASONING Qs (Think & Understand)",
  subtitle = "High-frequency viva and conceptual board exam questions",
  questions,
}) => {
  return (
    <div className="space-y-2 text-left text-xs">
      <div className="flex items-center justify-between bg-teal-900/10 px-3 py-1.5 rounded-lg border border-teal-200">
        <div className="flex items-center gap-1.5 font-bold text-teal-950 text-[11px] uppercase tracking-wide">
          <HelpCircle className="w-4 h-4 text-teal-700" />
          <span>{title}</span>
        </div>
        <span className="text-[9.5px] text-teal-800 font-medium">{subtitle}</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 items-stretch">
        {questions.map((q, idx) => (
          <div
            key={idx}
            className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/90 flex flex-col justify-between space-y-1.5 shadow-3xs hover:border-teal-300 transition-colors"
          >
            <div>
              <span className="font-bold text-slate-900 text-[10.5px] leading-snug block pb-1 border-b border-slate-200">
                {q.number}. {q.question}
              </span>
              <p className="text-[10px] text-slate-700 leading-snug pt-1">
                {q.answer}
              </p>
            </div>
            {q.highlightFormula && (
              <div className="p-1 rounded bg-white border border-teal-100 text-center font-bold text-[10px] font-mono text-teal-950">
                {q.highlightFormula}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
