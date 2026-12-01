import React from "react";
import { Radar, RefreshCw, Sparkles, ArrowRight } from "lucide-react";
import { ExaminerMutationReport } from "../../types/examinerMutationTypes";

export interface PYQReportCardMutationRadarProps {
  mutationReport: ExaminerMutationReport | null;
  loadingMutationRadar: boolean;
  onOpenReport6_MutationRadar: () => void;
}

export const PYQReportCardMutationRadar: React.FC<PYQReportCardMutationRadarProps> = ({
  mutationReport,
  loadingMutationRadar,
  onOpenReport6_MutationRadar,
}) => {
  return (
    <div className="bg-white border-2 border-amber-200 hover:border-amber-400 rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-5 shadow-xs hover:shadow-md transition-all text-left group">
      <div className="space-y-3.5">
        <div className="flex items-center justify-between">
          <div className="w-12 h-12 rounded-2xl bg-amber-600 text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
            <Radar className="w-6 h-6 fill-white/20" />
          </div>
          <span className="text-[9.5px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 font-mono border border-amber-300/60">
            Tool 4 • Mutation Radar
          </span>
        </div>

        <div className="space-y-1.5">
          <h4 className="text-base font-black text-slate-900 tracking-tight flex items-center gap-1.5">
            Examiner's Evolution & Mutation Radar
          </h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            Tracks how CBSE paper-setters mutate questions across 10 years (2015–2026+), top 5 NCERT twist patterns & 10 next-gen predictions.
          </p>
        </div>

        <div className="pt-1 flex flex-wrap gap-1.5">
          <span className="text-[9.5px] bg-amber-50 text-amber-800 font-mono font-bold px-2 py-0.5 rounded-md border border-amber-200">
            🔄 10-Yr Evolution
          </span>
          <span className="text-[9.5px] bg-orange-50 text-orange-800 font-mono font-bold px-2 py-0.5 rounded-md border border-orange-200">
            🌪️ Top 5 Twists
          </span>
          <span className="text-[9.5px] bg-emerald-50 text-emerald-800 font-mono font-semibold px-2 py-0.5 rounded-md border border-emerald-200">
            🔮 10 Next-Gen Questions
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={onOpenReport6_MutationRadar}
        disabled={loadingMutationRadar}
        className="w-full py-3 rounded-2xl bg-[#0a3641] hover:bg-[#124e5d] text-[#c4f500] text-xs font-black font-mono uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer active:scale-98 disabled:opacity-50"
      >
        {loadingMutationRadar ? (
          <>
            <RefreshCw className="w-4 h-4 animate-spin text-[#c4f500]" />
            <span>Scanning Mutation Vectors...</span>
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4 text-[#c4f500]" />
            <span>{mutationReport ? "Open Mutation Radar" : "Analyze Mutation Radar"}</span>
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </button>
    </div>
  );
};
