import React from "react";
import { Flame, RefreshCw, ArrowRight } from "lucide-react";
import { AIPredictedPaperReport } from "./pyqReportTypes";

export interface PYQReportCardPredictedPaperProps {
  predictedPaperReport: AIPredictedPaperReport | null;
  loadingPredictedPaper: boolean;
  onOpenReport3_PredictedPaper: () => void;
}

export const PYQReportCardPredictedPaper: React.FC<PYQReportCardPredictedPaperProps> = ({
  predictedPaperReport,
  loadingPredictedPaper,
  onOpenReport3_PredictedPaper,
}) => {
  return (
    <div className="bg-white border-2 border-rose-200 hover:border-rose-400 rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-5 shadow-xs hover:shadow-md transition-all text-left group">
      <div className="space-y-3.5">
        <div className="flex items-center justify-between">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-rose-500 to-amber-500 text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
            <Flame className="w-6 h-6" />
          </div>
          <span className="text-[9.5px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-rose-100 text-rose-900 font-mono border border-rose-300/60">
            Report 3 • 2026 Paper
          </span>
        </div>

        <div className="space-y-1.5">
          <h4 className="text-base font-black text-slate-900 tracking-tight">
            2026 AI Predicted Board Paper
          </h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            Full-length predicted board question paper with official step-wise marking (+0.5M, +1M) and evaluator common pitfall alerts.
          </p>
        </div>

        <div className="pt-1 flex flex-wrap gap-1.5">
          <span className="text-[9.5px] bg-rose-50 text-rose-800 font-mono font-bold px-2 py-0.5 rounded-md border border-rose-200">
            ✍️ Step Marking (+0.5M)
          </span>
          <span className="text-[9.5px] bg-slate-100 text-slate-700 font-mono font-semibold px-2 py-0.5 rounded-md">
            ⚠️ Evaluator Traps
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={onOpenReport3_PredictedPaper}
        disabled={loadingPredictedPaper}
        className="w-full py-3 rounded-2xl bg-gradient-to-r from-rose-950 to-[#0a3641] hover:from-rose-900 hover:to-[#124e5d] text-amber-300 text-xs font-black font-mono uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer active:scale-98 disabled:opacity-50"
      >
        {loadingPredictedPaper ? (
          <>
            <RefreshCw className="w-4 h-4 animate-spin text-amber-300" />
            <span>Synthesizing 2026 Paper...</span>
          </>
        ) : (
          <>
            <Flame className="w-4 h-4 text-amber-300" />
            <span>{predictedPaperReport ? "View 2026 Paper" : "Generate 2026 Paper"}</span>
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </button>
    </div>
  );
};
