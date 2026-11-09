import React from "react";
import { Target, RefreshCw, Sparkles, ArrowRight } from "lucide-react";
import { PYQ8020AnalysisReport } from "./pyqReportTypes";

export interface PYQReportCard8020Props {
  pyq8020Report: PYQ8020AnalysisReport | null;
  loading8020: boolean;
  onOpenReport1_8020: () => void;
}

export const PYQReportCard8020: React.FC<PYQReportCard8020Props> = ({
  pyq8020Report,
  loading8020,
  onOpenReport1_8020,
}) => {
  return (
    <div className="bg-white border-2 border-amber-200 hover:border-amber-400 rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-5 shadow-xs hover:shadow-md transition-all text-left group">
      <div className="space-y-3.5">
        <div className="flex items-center justify-between">
          <div className="w-12 h-12 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
            <Target className="w-6 h-6" />
          </div>
          <span className="text-[9.5px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 font-mono border border-amber-300/60">
            Report 1 • 80/20 Rule
          </span>
        </div>

        <div className="space-y-1.5">
          <h4 className="text-base font-black text-slate-900 tracking-tight">
            Guaranteed Repeat Topics
          </h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            Extracts the top 20% high-yield concepts that historically yield ~80% of total exam marks with recurrence probabilities.
          </p>
        </div>

        <div className="pt-1 flex flex-wrap gap-1.5">
          <span className="text-[9.5px] bg-amber-50 text-amber-800 font-mono font-bold px-2 py-0.5 rounded-md border border-amber-200">
            🎯 Recurrence Radar
          </span>
          <span className="text-[9.5px] bg-slate-100 text-slate-700 font-mono font-semibold px-2 py-0.5 rounded-md">
            📥 PDF Downloadable
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={onOpenReport1_8020}
        disabled={loading8020}
        className="w-full py-3 rounded-2xl bg-[#0a3641] hover:bg-[#124e5d] text-[#c4f500] text-xs font-black font-mono uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer active:scale-98 disabled:opacity-50"
      >
        {loading8020 ? (
          <>
            <RefreshCw className="w-4 h-4 animate-spin text-[#c4f500]" />
            <span>Analyzing 80/20 Radar...</span>
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4 text-[#c4f500]" />
            <span>{pyq8020Report ? "View 80/20 Report" : "Generate 80/20 Report"}</span>
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </button>
    </div>
  );
};
