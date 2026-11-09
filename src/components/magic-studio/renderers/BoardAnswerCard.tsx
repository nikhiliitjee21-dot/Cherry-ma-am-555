/**
 * BoardAnswerCard.tsx
 * Step-by-step 5/5 marks board exam marking-scheme answer structure.
 * Strict < 300 LOC cap and clean presentation layout.
 */
import React from "react";
import { BoardStepItem } from "../../../types/magicStudio";
import { MathRenderer } from "../../MathRenderer";

interface BoardAnswerCardProps {
  topicTitle: string;
  steps?: BoardStepItem[];
  fallbackMarkdown?: string;
}

export const BoardAnswerCard: React.FC<BoardAnswerCardProps> = ({
  topicTitle,
  steps = [],
  fallbackMarkdown
}) => {
  if (steps.length === 0 && fallbackMarkdown) {
    return (
      <div className="p-4 bg-emerald-50/60 border border-emerald-200 rounded-2xl text-slate-800 text-xs leading-relaxed text-left">
        <MathRenderer text={fallbackMarkdown} isLightBg={true} />
      </div>
    );
  }

  return (
    <div className="w-full space-y-3 text-left">
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <span className="text-base">🎯</span>
          <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide">
            Official 5-Mark Answer Blueprint
          </h4>
        </div>
        <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold px-2 py-0.5 rounded-full">
          Total: [5 Marks]
        </span>
      </div>

      <div className="space-y-2.5">
        {steps.map((step, idx) => (
          <div
            key={idx}
            className="p-3.5 bg-white border border-slate-200/90 rounded-2xl shadow-2xs hover:border-emerald-300 transition-all space-y-2"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold flex items-center justify-center">
                  {step.stepNumber || idx + 1}
                </span>
                <span className="text-xs font-bold text-slate-800">
                  {step.stepTitle}
                </span>
              </div>
              <span className="text-[10px] font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md border border-slate-200">
                {step.marks || "1 Mark"}
              </span>
            </div>

            <div className="text-xs text-slate-700 leading-relaxed font-sans pl-7">
              <MathRenderer text={step.content} isLightBg={true} />
            </div>

            {step.keyFormulaOrLaw && (
              <div className="ml-7 p-2 bg-emerald-50/70 border border-emerald-200/80 rounded-xl text-[11px] text-emerald-900 flex items-center gap-2 font-mono">
                <span className="font-bold text-emerald-700">Formula Box:</span>
                <MathRenderer text={step.keyFormulaOrLaw} isLightBg={true} />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default BoardAnswerCard;
