import React from "react";
import { 
  Check, ChevronDown, ChevronUp, Flame, TrendingUp, Sparkles, 
  Layers, BookOpen, AlertTriangle, ShieldCheck 
} from "lucide-react";
import { PYQRepeatTopic } from "../../types";
import { MathRenderer } from "../MathRenderer";

interface PYQ8020TopicCardProps {
  topic: PYQRepeatTopic;
  isExpanded: boolean;
  isMastered: boolean;
  onToggleExpand: () => void;
  onToggleMastered: (e: React.MouseEvent) => void;
}

export const PYQ8020TopicCard: React.FC<PYQ8020TopicCardProps> = ({
  topic,
  isExpanded,
  isMastered,
  onToggleExpand,
  onToggleMastered,
}) => {
  return (
    <div
      className={`rounded-2xl transition-all duration-200 border ${
        isMastered
          ? "bg-slate-900/60 border-emerald-500/40"
          : topic.priorityTier === "guaranteed"
          ? "bg-slate-900/90 border-amber-500/30 hover:border-amber-500/60"
          : "bg-slate-900/80 border-slate-700/80 hover:border-slate-600"
      } overflow-hidden shadow-lg`}
    >
      {/* Topic Card Header */}
      <div 
        onClick={onToggleExpand}
        className="p-4 sm:p-5 flex items-start justify-between gap-3 cursor-pointer select-none"
      >
        <div className="flex items-start gap-3.5 flex-1">
          <button
            onClick={onToggleMastered}
            title={isMastered ? "Mark as Incomplete" : "Mark as Mastered"}
            className={`mt-0.5 w-6 h-6 rounded-full flex items-center justify-center transition-all cursor-pointer ${
              isMastered
                ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/30"
                : "border-2 border-slate-600 hover:border-emerald-400 text-transparent"
            }`}
          >
            <Check className="w-3.5 h-3.5 stroke-[3]" />
          </button>

          <div className="space-y-1.5 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700">
                {topic.chapterName}
              </span>

              {topic.priorityTier === "guaranteed" ? (
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center gap-1">
                  <Flame className="w-3 h-3 text-amber-400" />
                  {topic.recurrenceFrequency}
                </span>
              ) : topic.priorityTier === "high" ? (
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3 text-emerald-400" />
                  {topic.recurrenceFrequency}
                </span>
              ) : (
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-sky-500/20 text-sky-300 border border-sky-500/40">
                  {topic.recurrenceFrequency}
                </span>
              )}

              <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-purple-500/20 text-purple-300 border border-purple-500/30">
                {topic.marksWeightage}
              </span>
            </div>

            <h3 className={`text-base sm:text-lg font-bold tracking-tight ${isMastered ? "line-through text-slate-400" : "text-white"}`}>
              {topic.topicName}
            </h3>

            {/* Year timeline pills */}
            <div className="flex items-center gap-1.5 flex-wrap pt-1">
              <span className="text-[10px] uppercase font-semibold text-slate-400">
                Appeared In:
              </span>
              {topic.yearsAppeared.map((yr, yIdx) => (
                <span 
                  key={`pyq-yr-${yr}-${yIdx}`} 
                  className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-slate-800 text-slate-300 border border-slate-700/60"
                >
                  {yr}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleExpand();
            }}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
          >
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Expanded In-Depth Socratic Guidance & Traps */}
      {isExpanded && (
        <div className="px-5 pb-5 pt-2 border-t border-slate-800/80 space-y-4 bg-slate-950/40 animate-fade-in">
          {/* Master Formula / Theorem Box */}
          {topic.masterFormulaOrTheoremLatex && (
            <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-700/70 space-y-1">
              <div className="text-[10px] font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                <Sparkles className="w-3 h-3" />
                Master Formula / Core Theorem
              </div>
              <div className="text-sm font-semibold text-white py-1">
                <MathRenderer text={`$$${topic.masterFormulaOrTheoremLatex}$$`} />
              </div>
            </div>
          )}

          {/* Question Evolution Summary */}
          <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1">
            <div className="text-[10px] font-bold uppercase tracking-wider text-sky-400 flex items-center gap-1.5">
              <Layers className="w-3 h-3" />
              10-Year Question Evolution & Rotation Trend
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {topic.questionEvolutionSummary}
            </p>
          </div>

          {/* Representative Board Question */}
          <div className="p-3.5 rounded-xl bg-purple-950/20 border border-purple-800/40 space-y-1">
            <div className="text-[10px] font-bold uppercase tracking-wider text-purple-300 flex items-center gap-1.5">
              <BookOpen className="w-3 h-3" />
              Representative Board PYQ
            </div>
            <p className="text-xs sm:text-sm text-purple-200/90 font-medium italic">
              "{topic.samplePYQSnippet}"
            </p>
          </div>

          {/* 2-Column: Danger Traps & Step-Marking Scoring Strategy */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">
            {/* Danger Traps */}
            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-800/40 space-y-2">
              <div className="text-[10px] font-bold uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" />
                ⚠️ Danger Traps (Where 90% Students Lose Marks)
              </div>
              <ul className="space-y-1.5 text-xs text-rose-200/90">
                {topic.dangerTraps.map((trap, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-rose-400 font-bold">•</span>
                    <span>{trap}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 100/100 Step-Marking Strategy */}
            <div className="p-3.5 rounded-xl bg-emerald-950/20 border border-emerald-800/40 space-y-2">
              <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                🎯 100/100 Step-Marking Strategy
              </div>
              <ul className="space-y-1.5 text-xs text-emerald-200/90">
                {topic.stepByStepApproach.map((step, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
