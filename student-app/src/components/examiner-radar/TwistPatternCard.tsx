import React from "react";
import { Key, Shuffle, AlertTriangle, CheckCircle2 } from "lucide-react";
import { ExaminerTwistPattern } from "../../types/examinerMutationTypes";

interface TwistPatternCardProps {
  twist: ExaminerTwistPattern;
}

export const TwistPatternCard: React.FC<TwistPatternCardProps> = ({ twist }) => {
  return (
    <div className="bg-slate-800/80 border border-slate-700/80 rounded-xl p-5 hover:border-amber-500/40 transition-all shadow-md">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3.5 border-b border-slate-700/60">
        <div className="flex items-center gap-3">
          <span className="w-8 h-8 rounded-xl bg-orange-500/15 border border-orange-500/30 text-orange-400 font-extrabold text-sm flex items-center justify-center shrink-0 shadow-inner">
            T{twist.twistNumber}
          </span>
          <div>
            <h4 className="text-base font-bold text-slate-100 flex items-center gap-2">
              {twist.patternName}
            </h4>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-700 text-slate-300 border border-slate-600">
                {twist.categoryTag}
              </span>
            </div>
          </div>
        </div>

        <div className="shrink-0">
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 flex items-center gap-1.5">
            <Shuffle className="w-3.5 h-3.5 text-amber-400" />
            {twist.frequencyInRecentBoards}
          </span>
        </div>
      </div>

      <div className="mt-4 space-y-3.5">
        {/* How Examiner Twists NCERT */}
        <div className="p-3.5 rounded-lg bg-slate-900/70 border border-slate-700/50">
          <div className="flex items-center gap-1.5 text-xs font-bold text-amber-400 mb-1.5">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
            <span>How Paper-Setters Twist Standard NCERT:</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            {twist.howExaminerTwistsNCERT}
          </p>
        </div>

        {/* Classic Example Snippet */}
        <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800 font-mono text-xs">
          <div className="text-[11px] font-semibold text-slate-400 mb-1 flex items-center gap-1.5">
            <span>Classic Exam Formulation Snippet:</span>
          </div>
          <div className="text-slate-200 italic pl-2 border-l-2 border-slate-600 py-1">
            "{twist.classicExampleSnippet}"
          </div>
        </div>

        {/* Neutralization Cheat Code */}
        <div className="p-3.5 rounded-lg bg-gradient-to-r from-emerald-950/30 to-teal-950/20 border border-emerald-500/30">
          <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-300 mb-1.5">
            <Key className="w-3.5 h-3.5 text-emerald-400" />
            <span>Examiner-Busting Neutralization Rule:</span>
          </div>
          <p className="text-xs font-medium text-emerald-200/90 leading-relaxed flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span>{twist.neutralizationCheatCode}</span>
          </p>
        </div>
      </div>
    </div>
  );
};
