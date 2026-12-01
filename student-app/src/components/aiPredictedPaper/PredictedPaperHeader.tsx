import React from "react";
import { Flame, RefreshCw, Copy, Check, Download, X } from "lucide-react";
import { AIPredictedPaperReport } from "../../types";

interface PredictedPaperHeaderProps {
  report: AIPredictedPaperReport | null;
  isLoading: boolean;
  onRefreshOrReanalyze?: () => void;
  handleCopyPaper: () => void;
  copied: boolean;
  handlePrint: () => void;
  onClose: () => void;
}

export const PredictedPaperHeader: React.FC<PredictedPaperHeaderProps> = ({
  report,
  isLoading,
  onRefreshOrReanalyze,
  handleCopyPaper,
  copied,
  handlePrint,
  onClose,
}) => {
  return (
    <div className="px-5 py-4 sm:px-8 sm:py-5 border-b border-slate-100 bg-gradient-to-r from-slate-950 via-[#182830] to-slate-950 text-white flex items-center justify-between gap-3 shrink-0">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-amber-400 via-rose-400 to-indigo-400 p-0.5 flex items-center justify-center shadow-lg shadow-amber-500/20 shrink-0">
          <div className="w-full h-full bg-[#0d2129] rounded-[14px] flex items-center justify-center">
            <Flame className="w-5 h-5 text-amber-300" />
          </div>
        </div>
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-gradient-to-r from-amber-400 to-rose-400 text-slate-950 font-mono tracking-wider">
              Report 3: AI Predicted Paper 2026
            </span>
            <span className="text-[10px] font-bold text-amber-200/90 font-mono bg-white/10 px-2 py-0.5 rounded-full">
              Official Blueprint & Step Marking
            </span>
          </div>
          <h2 className="text-base sm:text-xl font-black tracking-tight flex items-center gap-2 mt-0.5">
            <span>{report?.paperCode || "Predicted Board Examination Paper 2026"}</span>
          </h2>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {onRefreshOrReanalyze && (
          <button
            type="button"
            onClick={onRefreshOrReanalyze}
            disabled={isLoading}
            title="Re-predict Exam Paper"
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin text-amber-300" : ""}`} />
          </button>
        )}
        <button
          type="button"
          onClick={handleCopyPaper}
          title="Copy Question Paper"
          className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
        </button>
        <button
          type="button"
          onClick={handlePrint}
          title="Print or Save PDF"
          className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs font-mono transition-all cursor-pointer shadow-sm"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Download PDF</span>
        </button>
        <button
          type="button"
          onClick={onClose}
          className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer ml-1"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
