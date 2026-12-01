import React, { useState } from "react";
import { ChevronRight, ArrowRight, ShieldCheck, Zap, History, Sparkles } from "lucide-react";
import { ConceptMutationItem } from "../../types/examinerMutationTypes";

interface MutationEvolutionCardProps {
  item: ConceptMutationItem;
  index: number;
}

export const MutationEvolutionCard: React.FC<MutationEvolutionCardProps> = ({ item, index }) => {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div className="bg-slate-800/80 border border-slate-700/80 rounded-xl p-5 hover:border-amber-500/40 transition-all shadow-md">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-4 border-b border-slate-700/60">
        <div className="flex items-start sm:items-center gap-3">
          <span className="w-7 h-7 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-300 font-bold text-xs flex items-center justify-center shrink-0">
            #{index + 1}
          </span>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="text-base font-bold text-slate-100">{item.conceptName}</h4>
              <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-700 text-slate-300 border border-slate-600">
                {item.chapterName}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Recurrence: {item.recurrenceScore}
          </span>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-xs text-slate-400 hover:text-slate-200 px-2 py-1 rounded bg-slate-700/50 hover:bg-slate-700 transition cursor-pointer"
          >
            {isExpanded ? "Collapse" : "Expand"}
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="mt-4 space-y-4">
          {/* 3-Era Evolution Timeline */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {/* Era 1: 2015-2019 */}
            <div className="rounded-lg p-3 bg-slate-900/60 border border-slate-700/50 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-slate-400 mb-1.5">
                  <span className="flex items-center gap-1">
                    <History className="w-3.5 h-3.5 text-slate-500" />
                    {item.pastEraFormat.years}
                  </span>
                  <span className="text-[10px] uppercase font-bold text-slate-500">Past Era</span>
                </div>
                <div className="text-xs font-medium text-slate-300 mb-2">
                  {item.pastEraFormat.styleTitle}
                </div>
                <p className="text-xs text-slate-400 italic bg-slate-800/40 p-2.5 rounded border border-slate-700/30 leading-relaxed font-mono">
                  "{item.pastEraFormat.sampleQuestion}"
                </p>
              </div>
              <div className="mt-2.5 pt-2 border-t border-slate-800 text-[11px] text-slate-500 flex items-center gap-1">
                <span>Direct Plug & Chug</span>
              </div>
            </div>

            {/* Era 2: 2020-2023 */}
            <div className="rounded-lg p-3 bg-blue-950/20 border border-blue-800/40 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-blue-400 mb-1.5">
                  <span className="flex items-center gap-1">
                    <ArrowRight className="w-3.5 h-3.5 text-blue-400" />
                    {item.recentEraFormat.years}
                  </span>
                  <span className="text-[10px] uppercase font-bold text-blue-400/80">Recent Era</span>
                </div>
                <div className="text-xs font-medium text-blue-200 mb-2">
                  {item.recentEraFormat.styleTitle}
                </div>
                <p className="text-xs text-slate-300 italic bg-slate-900/60 p-2.5 rounded border border-blue-900/40 leading-relaxed font-mono">
                  "{item.recentEraFormat.sampleQuestion}"
                </p>
              </div>
              <div className="mt-2.5 pt-2 border-t border-blue-900/30 text-[11px] text-blue-400/80 flex items-center gap-1">
                <span>Story Word Problem</span>
              </div>
            </div>

            {/* Era 3: 2024-2026+ */}
            <div className="rounded-lg p-3 bg-amber-950/25 border border-amber-500/40 shadow-sm flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 bg-amber-500/5 rounded-bl-full pointer-events-none" />
              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-amber-300 mb-1.5">
                  <span className="flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    {item.latestMutationFormat.years}
                  </span>
                  <span className="text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    Latest Mutation
                  </span>
                </div>
                <div className="text-xs font-medium text-amber-200 mb-2">
                  {item.latestMutationFormat.styleTitle}
                </div>
                <p className="text-xs text-amber-100/90 italic bg-slate-900/80 p-2.5 rounded border border-amber-500/30 leading-relaxed font-mono">
                  "{item.latestMutationFormat.sampleQuestion}"
                </p>
              </div>
              <div className="mt-2.5 pt-2 border-t border-amber-900/30 text-[11px] text-amber-300/90 font-medium flex items-center gap-1">
                <span>Competency & Crossover</span>
              </div>
            </div>
          </div>

          {/* Mutation Mechanism & Defense Strategy */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            {/* Mutation Mechanism */}
            <div className="p-3.5 rounded-lg bg-slate-900/80 border border-rose-500/20">
              <div className="flex items-center gap-1.5 text-xs font-bold text-rose-300 mb-1.5">
                <Zap className="w-3.5 h-3.5 text-rose-400" />
                <span>Examiner Mutation Mechanism:</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {item.mutationMechanism}
              </p>
            </div>

            {/* Defense Strategy */}
            <div className="p-3.5 rounded-lg bg-slate-900/80 border border-emerald-500/20">
              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-300 mb-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Student Defense Strategy:</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {item.defenseStrategy}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
