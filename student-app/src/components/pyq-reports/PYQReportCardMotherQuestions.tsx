import React from "react";
import { Dna, RefreshCw, Sparkles, ArrowRight } from "lucide-react";
import { MotherQuestionsReport } from "../../types/motherQuestionTypes";

export interface PYQReportCardMotherQuestionsProps {
  motherQuestionsReport: MotherQuestionsReport | null;
  loadingMotherQuestions: boolean;
  onOpenReport5_MotherQuestions: () => void;
}

export const PYQReportCardMotherQuestions: React.FC<PYQReportCardMotherQuestionsProps> = ({
  motherQuestionsReport,
  loadingMotherQuestions,
  onOpenReport5_MotherQuestions,
}) => {
  return (
    <div className="bg-white border-2 border-purple-200 hover:border-purple-400 rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-5 shadow-xs hover:shadow-md transition-all text-left group">
      <div className="space-y-3.5">
        <div className="flex items-center justify-between">
          <div className="w-12 h-12 rounded-2xl bg-purple-600 text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
            <Dna className="w-6 h-6 fill-white/20" />
          </div>
          <span className="text-[9.5px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-purple-100 text-purple-900 font-mono border border-purple-300/60">
            Tool 3 • Master Blueprints
          </span>
        </div>

        <div className="space-y-1.5">
          <h4 className="text-base font-black text-slate-900 tracking-tight flex items-center gap-1.5">
            Mother Questions Synthesizer
          </h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            Eliminates 50 questions per chapter. Master 2-3 multi-concept Mother Questions to unlock all smaller board PYQs automatically.
          </p>
        </div>

        <div className="pt-1 flex flex-wrap gap-1.5">
          <span className="text-[9.5px] bg-purple-50 text-purple-800 font-mono font-bold px-2 py-0.5 rounded-md border border-purple-200">
            🧬 Multi-Concept Synthesis
          </span>
          <span className="text-[9.5px] bg-slate-100 text-slate-700 font-mono font-semibold px-2 py-0.5 rounded-md">
            ⚠️ The Exact Stuck Point
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={onOpenReport5_MotherQuestions}
        disabled={loadingMotherQuestions}
        className="w-full py-3 rounded-2xl bg-[#0a3641] hover:bg-[#124e5d] text-[#c4f500] text-xs font-black font-mono uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer active:scale-98 disabled:opacity-50"
      >
        {loadingMotherQuestions ? (
          <>
            <RefreshCw className="w-4 h-4 animate-spin text-[#c4f500]" />
            <span>Synthesizing Blueprints...</span>
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4 text-[#c4f500]" />
            <span>{motherQuestionsReport ? "Open Master Blueprints" : "Generate Blueprints"}</span>
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </button>
    </div>
  );
};
