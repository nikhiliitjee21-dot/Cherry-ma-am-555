import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { VivaQuestion } from "./labTypes";
import { FormattedObservationText } from "./observation/cleanMathFormatter";

interface LabVivaSectionProps {
  vivaQuestions: VivaQuestion[];
}

export const LabVivaSection: React.FC<LabVivaSectionProps> = ({ vivaQuestions }) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  if (!vivaQuestions || vivaQuestions.length === 0) {
    return (
      <div className="py-4 text-center text-xs text-slate-400">
        No viva questions available for this module.
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {vivaQuestions.map((q, idx) => {
        const isExpanded = expandedIndex === idx;
        return (
          <div
            key={idx}
            className="rounded-xl border border-slate-200/80 overflow-hidden bg-slate-50/60"
          >
            <button
              type="button"
              onClick={() => setExpandedIndex(isExpanded ? null : idx)}
              className="w-full p-2.5 text-left font-bold text-xs text-slate-800 flex items-center justify-between gap-2 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <span className="truncate">Q{idx + 1}: {q.question}</span>
              {isExpanded ? (
                <ChevronUp className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5 shrink-0" />
              )}
            </button>
            {isExpanded && (
              <div className="p-2.5 pt-0 text-[11px] text-slate-600 border-t border-slate-100 space-y-1 bg-white">
                <p className="leading-relaxed">
                  <strong className="text-emerald-700">Ans:</strong> {q.answer}
                </p>
                {q.formula && (
                  <div className="text-[10px] text-[#796AEF] bg-indigo-50 p-1.5 rounded-md inline-block max-w-full overflow-x-auto">
                    <FormattedObservationText text={q.formula} />
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default LabVivaSection;
