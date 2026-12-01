import React from "react";
import { Sparkles } from "lucide-react";

interface PredictedPaperTipsTabProps {
  tips: string[];
}

export const PredictedPaperTipsTab: React.FC<PredictedPaperTipsTabProps> = ({ tips }) => {
  return (
    <div className="bg-gradient-to-br from-indigo-950 to-slate-900 text-white rounded-2xl p-6 sm:p-7 shadow-lg space-y-5">
      <div className="flex items-center gap-2.5 border-b border-white/10 pb-3">
        <Sparkles className="w-5 h-5 text-amber-300" />
        <h3 className="text-base font-black uppercase font-mono tracking-wider text-amber-200">
          Top Examiner Insights for 100/100 Marks
        </h3>
      </div>
      <div className="space-y-3">
        {tips.map((tip, tIdx) => (
          <div
            key={tIdx}
            className="flex items-start gap-3 bg-white/5 border border-white/10 p-3.5 rounded-xl text-xs text-slate-200 leading-relaxed"
          >
            <span className="text-amber-400 font-bold font-mono text-sm shrink-0">#{tIdx + 1}</span>
            <span className="font-mono text-slate-100">{tip}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
