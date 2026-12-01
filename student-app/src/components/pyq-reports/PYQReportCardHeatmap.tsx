import React from "react";
import { TrendingUp, RefreshCw, Sparkles, ArrowRight } from "lucide-react";
import { PYQWeightageHeatmapReport } from "./pyqReportTypes";

export interface PYQReportCardHeatmapProps {
  heatmapReport: PYQWeightageHeatmapReport | null;
  loadingHeatmap: boolean;
  onOpenReport2_Heatmap: () => void;
}

export const PYQReportCardHeatmap: React.FC<PYQReportCardHeatmapProps> = ({
  heatmapReport,
  loadingHeatmap,
  onOpenReport2_Heatmap,
}) => {
  return (
    <div className="bg-white border-2 border-cyan-200 hover:border-cyan-400 rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-5 shadow-xs hover:shadow-md transition-all text-left group">
      <div className="space-y-3.5">
        <div className="flex items-center justify-between">
          <div className="w-12 h-12 rounded-2xl bg-cyan-500 text-slate-950 flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
            <TrendingUp className="w-6 h-6" />
          </div>
          <span className="text-[9.5px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-cyan-100 text-cyan-900 font-mono border border-cyan-300/60">
            Report 2 • Blueprint
          </span>
        </div>

        <div className="space-y-1.5">
          <h4 className="text-base font-black text-slate-900 tracking-tight">
            Marking Weightage Heatmap
          </h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            Chapter-wise distribution across Section A (1M), B (2M), C (3M), D (5M), & E (Case Studies) with 3-Hour Exam Time Strategy.
          </p>
        </div>

        <div className="pt-1 flex flex-wrap gap-1.5">
          <span className="text-[9.5px] bg-cyan-50 text-cyan-800 font-mono font-bold px-2 py-0.5 rounded-md border border-cyan-200">
            📊 Section Marks Map
          </span>
          <span className="text-[9.5px] bg-slate-100 text-slate-700 font-mono font-semibold px-2 py-0.5 rounded-md">
            ⏱️ 3-Hr Time Plan
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={onOpenReport2_Heatmap}
        disabled={loadingHeatmap}
        className="w-full py-3 rounded-2xl bg-[#0a3641] hover:bg-[#124e5d] text-cyan-300 text-xs font-black font-mono uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer active:scale-98 disabled:opacity-50"
      >
        {loadingHeatmap ? (
          <>
            <RefreshCw className="w-4 h-4 animate-spin text-cyan-300" />
            <span>Computing Heatmap...</span>
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4 text-cyan-300" />
            <span>{heatmapReport ? "View Heatmap Report" : "Generate Heatmap"}</span>
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </button>
    </div>
  );
};
