import React from "react";
import { Target, Copy, Check, Download, X } from "lucide-react";
import { PYQ8020AnalysisReport } from "../../types";

interface PYQ8020HeaderProps {
  report: PYQ8020AnalysisReport | null;
  copied: boolean;
  onCopySummary: () => void;
  onPrint: () => void;
  onClose: () => void;
}

export const PYQ8020Header: React.FC<PYQ8020HeaderProps> = ({
  report,
  copied,
  onCopySummary,
  onPrint,
  onClose,
}) => {
  return (
    <div className="flex items-center justify-between px-5 sm:px-8 py-4 border-b border-slate-800 bg-slate-900/90 sticky top-0 z-20 backdrop-blur-md">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-emerald-400 p-0.5 flex items-center justify-center shadow-lg shadow-amber-500/20">
          <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center">
            <Target className="w-5 h-5 text-amber-400" />
          </div>
        </div>
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-bold tracking-wider uppercase px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
              80/20 Pareto Rule
            </span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              10-Yr PYQ Radar
            </span>
            <span className="text-xs text-slate-400">
              {report?.yearsSpan || "2016 – 2026"}
            </span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight flex items-center gap-2">
            Guaranteed Repeat Topics Report
            <span className="hidden sm:inline-block text-xs font-normal text-slate-400">
              • {report?.grade || "Class 10th"} {report?.subject || "Mathematics"} ({report?.board || "CBSE"})
            </span>
          </h2>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={onCopySummary}
          title="Copy Summary"
          className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all border border-slate-700 cursor-pointer"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
        </button>
        <button
          onClick={onPrint}
          title="Download / Print PDF"
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-lg shadow-emerald-600/30 transition-all border border-emerald-400/40 cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span className="hidden sm:inline">Print / Save PDF</span>
        </button>
        <button
          onClick={onClose}
          className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-all border border-slate-700 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
