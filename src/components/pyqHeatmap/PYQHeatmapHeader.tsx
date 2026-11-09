import React from "react";
import { BarChart3, RefreshCw, Copy, Check, Download, X } from "lucide-react";
import { PYQWeightageHeatmapReport } from "../../types";

interface PYQHeatmapHeaderProps {
  report: PYQWeightageHeatmapReport | null;
  isLoading: boolean;
  onRefreshOrReanalyze?: () => void;
  copied: boolean;
  onCopySummary: () => void;
  onPrint: () => void;
  onClose: () => void;
}

export const PYQHeatmapHeader: React.FC<PYQHeatmapHeaderProps> = ({
  report,
  isLoading,
  onRefreshOrReanalyze,
  copied,
  onCopySummary,
  onPrint,
  onClose,
}) => {
  return (
    <div className="px-5 py-4 sm:px-8 sm:py-5 border-b border-slate-100 bg-gradient-to-r from-slate-900 via-[#0a3641] to-slate-900 text-white flex items-center justify-between gap-3 shrink-0">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-cyan-400 to-emerald-400 p-0.5 flex items-center justify-center shadow-lg shadow-cyan-500/20 shrink-0">
          <div className="w-full h-full bg-[#0a3641] rounded-[14px] flex items-center justify-center">
            <BarChart3 className="w-5 h-5 text-cyan-300" />
          </div>
        </div>
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-cyan-400 text-slate-950 font-mono tracking-wider">
              Report 2: Weightage Heatmap
            </span>
            <span className="text-[10px] font-bold text-cyan-200/90 font-mono bg-white/10 px-2 py-0.5 rounded-full">
              10-Year Trend Analysis (2016–2026)
            </span>
          </div>
          <h2 className="text-base sm:text-xl font-black tracking-tight flex items-center gap-2 mt-0.5">
            <span>{report?.subject || "Subject"} Marking Weightage & Section Heatmap</span>
          </h2>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {onRefreshOrReanalyze && (
          <button
            type="button"
            onClick={onRefreshOrReanalyze}
            disabled={isLoading}
            title="Re-analyze 10-Yr Blueprint"
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin text-cyan-300" : ""}`} />
          </button>
        )}
        <button
          type="button"
          onClick={onCopySummary}
          title="Copy Summary"
          className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
        </button>
        <button
          type="button"
          onClick={onPrint}
          title="Print or Save PDF"
          className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-xs font-mono transition-all cursor-pointer shadow-sm"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Download PDF</span>
        </button>
        <button
          type="button"
          onClick={onClose}
          className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer ml-1"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
