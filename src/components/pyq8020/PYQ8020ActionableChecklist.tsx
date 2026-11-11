import React from "react";
import { CheckSquare, Square, Target, Award, Sparkles } from "lucide-react";
import { ActionableQuestionType } from "../../types";

interface PYQ8020ActionableChecklistProps {
  checklist?: ActionableQuestionType[];
  masteredIds: Set<string>;
  onToggleMastered: (id: string) => void;
}

export const PYQ8020ActionableChecklist: React.FC<PYQ8020ActionableChecklistProps> = ({
  checklist = [],
  masteredIds,
  onToggleMastered,
}) => {
  if (!checklist || checklist.length === 0) {
    return (
      <div className="p-6 rounded-2xl bg-slate-800/40 border border-slate-700/60 text-center text-slate-400 text-xs">
        No actionable question checklist generated.
      </div>
    );
  }

  const masteredCount = checklist.filter((item) => masteredIds.has(item.id)).length;
  const progressPercent = Math.round((masteredCount / checklist.length) * 100);

  return (
    <div className="space-y-4 animate-fadeIn">
      {/* Banner & Progress */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-950/40 via-slate-900 to-purple-950/40 border border-indigo-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-left">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-indigo-500/20 text-[#796AEF]">
              <Target className="w-4 h-4" />
            </span>
            <h4 className="text-sm font-bold text-white tracking-wide">
              Actionable Blueprint: Essential Question Checklist
            </h4>
          </div>
          <p className="text-xs text-slate-300">
            Strict checklist of exact question archetypes that appear repeatedly. Tick each box as you master them to guarantee maximum board exam marks.
          </p>
        </div>

        {/* Progress Pill */}
        <div className="flex items-center gap-2 bg-slate-800/80 px-3.5 py-2 rounded-xl border border-slate-700/80 shrink-0">
          <div className="space-y-1 text-right">
            <div className="text-[11px] font-mono text-slate-300">
              Mastery: <strong>{masteredCount}</strong> / {checklist.length} ({progressPercent}%)
            </div>
            <div className="w-28 h-2 bg-slate-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#796AEF] to-emerald-400 transition-all duration-500 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Checklist Items */}
      <div className="space-y-2.5">
        {checklist.map((item, idx) => {
          const isMastered = masteredIds.has(item.id);

          return (
            <div
              key={item.id || `chk-${idx}`}
              onClick={() => onToggleMastered(item.id)}
              className={`p-3.5 sm:p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 text-left ${
                isMastered
                  ? "bg-emerald-950/20 border-emerald-500/40 opacity-90"
                  : "bg-slate-900/80 border-slate-700/70 hover:border-indigo-500/40 hover:bg-slate-850"
              }`}
            >
              {/* Checkbox Icon */}
              <button
                type="button"
                className="mt-0.5 text-slate-400 hover:text-white transition-colors cursor-pointer shrink-0"
              >
                {isMastered ? (
                  <CheckSquare className="w-5 h-5 text-emerald-400 fill-emerald-400/20" />
                ) : (
                  <Square className="w-5 h-5 text-slate-500 hover:text-slate-300" />
                )}
              </button>

              {/* Content */}
              <div className="flex-1 space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h5
                    className={`text-sm font-bold leading-snug transition-all ${
                      isMastered ? "text-emerald-200 line-through decoration-emerald-500/60" : "text-slate-100"
                    }`}
                  >
                    {item.questionType}
                  </h5>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-amber-500/15 border border-amber-500/30 text-amber-300">
                      {item.marksCategory || "+3M"}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-800 border border-slate-700 text-slate-400">
                      {item.chapterName}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400">
                  <Sparkles className="w-3 h-3 text-[#796AEF]" />
                  <span>{item.frequencyNote}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PYQ8020ActionableChecklist;
