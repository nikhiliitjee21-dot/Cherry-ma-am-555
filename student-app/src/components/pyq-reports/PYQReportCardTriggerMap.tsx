import React from "react";
import { Zap, RefreshCw, Sparkles, ArrowRight } from "lucide-react";
import { TriggerToActionReport } from "../../types/triggerToActionTypes";

export interface PYQReportCardTriggerMapProps {
  triggerReport: TriggerToActionReport | null;
  loadingTriggerMap: boolean;
  onOpenReport4_TriggerMap: () => void;
}

export const PYQReportCardTriggerMap: React.FC<PYQReportCardTriggerMapProps> = ({
  triggerReport,
  loadingTriggerMap,
  onOpenReport4_TriggerMap,
}) => {
  return (
    <div className="bg-white border-2 border-amber-200 hover:border-amber-400 rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-5 shadow-xs hover:shadow-md transition-all text-left group">
      <div className="space-y-3.5">
        <div className="flex items-center justify-between">
          <div className="w-12 h-12 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
            <Zap className="w-6 h-6 fill-slate-950/20" />
          </div>
          <span className="text-[9.5px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 font-mono border border-amber-300/60">
            Tool 2 • Cheat Code
          </span>
        </div>

        <div className="space-y-1.5">
          <h4 className="text-base font-black text-slate-900 tracking-tight flex items-center gap-1.5">
            Trigger-to-Action Map
          </h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            Eliminates "how to start" confusion. Spot recurring question trigger phrases and get the exact first line, diagram & formula.
          </p>
        </div>

        <div className="pt-1 flex flex-wrap gap-1.5">
          <span className="text-[9.5px] bg-amber-50 text-amber-800 font-mono font-bold px-2 py-0.5 rounded-md border border-amber-200">
            ⚡ 4-Column Table
          </span>
          <span className="text-[9.5px] bg-slate-100 text-slate-700 font-mono font-semibold px-2 py-0.5 rounded-md">
            📐 First Line & Diagram
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={onOpenReport4_TriggerMap}
        disabled={loadingTriggerMap}
        className="w-full py-3 rounded-2xl bg-[#0a3641] hover:bg-[#124e5d] text-[#c4f500] text-xs font-black font-mono uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer active:scale-98 disabled:opacity-50"
      >
        {loadingTriggerMap ? (
          <>
            <RefreshCw className="w-4 h-4 animate-spin text-[#c4f500]" />
            <span>Synthesizing Cheat Codes...</span>
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4 text-[#c4f500]" />
            <span>{triggerReport ? "Open Cheat Code Map" : "Generate Cheat Codes"}</span>
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </button>
    </div>
  );
};
