import React from "react";
import { FileText } from "lucide-react";

interface PredictedPaperInstructionsTabProps {
  generalInstructions: string[];
}

export const PredictedPaperInstructionsTab: React.FC<PredictedPaperInstructionsTabProps> = ({
  generalInstructions,
}) => {
  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4">
      <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
        <FileText className="w-5 h-5 text-indigo-600" />
        <h3 className="text-base font-black text-slate-900 font-mono uppercase tracking-wide">
          Standard Board Examination Instructions & Protocol
        </h3>
      </div>
      <div className="space-y-3 text-xs leading-relaxed text-slate-700">
        {generalInstructions.map((ins, iIdx) => (
          <div key={iIdx} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
            <span className="w-5 h-5 rounded-md bg-indigo-100 text-indigo-800 font-bold font-mono flex items-center justify-center shrink-0">
              {iIdx + 1}
            </span>
            <span className="font-medium text-slate-800">{ins}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
