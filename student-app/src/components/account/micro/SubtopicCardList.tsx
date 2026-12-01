/**
 * SubtopicCardList.tsx
 * Ultra-clean Sub-Topic Competency Card Deck / Grid with KaTeX formula chips and direct practice triggers.
 */
import React from "react";
import { Search, Sparkles, Zap } from "lucide-react";
import katex from "katex";
import { ProcessedSubtopic } from "./microTypes";

interface SubtopicCardListProps {
  subtopics: ProcessedSubtopic[];
  microViewMode: "carousel" | "list";
  setSelectedDrillSubtopic: (sub: ProcessedSubtopic) => void;
  onDiscussWithCherry?: (topicDetails: {
    topic: string;
    question?: string;
    answer?: string;
    hint?: string;
    conceptTested?: string;
    subject?: string;
  }) => void;
  onEnterClassroom?: () => void;
  onResetFilters: () => void;
}

export const SubtopicCardList: React.FC<SubtopicCardListProps> = ({
  subtopics,
  microViewMode,
  setSelectedDrillSubtopic,
  onDiscussWithCherry,
  onEnterClassroom,
  onResetFilters,
}) => {
  if (subtopics.length === 0) {
    return (
      <div className="p-8 text-center bg-slate-50/80 rounded-2xl border border-dashed border-slate-200/80 space-y-2 select-none">
        <p className="text-xs text-slate-500 font-medium">
          No sub-topics found matching your search or filters.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="text-xs font-bold text-[#796AEF] hover:underline cursor-pointer min-h-[36px] px-3 py-1.5 rounded-lg active:scale-95"
        >
          Reset All Filters
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-2.5 text-left">
      {microViewMode === "carousel" && (
        <div className="flex items-center justify-between text-[11px] font-medium text-slate-400 px-1">
          <span>Deck view • {subtopics.length} topics</span>
          <span className="text-[10px] font-mono text-slate-400">← Swipe →</span>
        </div>
      )}

      <div
        className={
          microViewMode === "carousel"
            ? "flex overflow-x-auto gap-3 pb-2 pt-0.5 snap-x snap-mandatory scrollbar-thin"
            : "grid grid-cols-1 md:grid-cols-2 gap-3"
        }
      >
        {subtopics.map((sub, sIdx) => {
          const isCritical = sub.masteryStatus === "critical";
          const isMastered = sub.masteryStatus === "mastered";

          const badgeClasses = isCritical
            ? "bg-rose-50 text-rose-700 border-rose-200/80"
            : isMastered
              ? "bg-emerald-50 text-emerald-700 border-emerald-200/80"
              : "bg-amber-50 text-amber-700 border-amber-200/80";

          const barColor = isCritical
            ? "bg-rose-500"
            : isMastered
              ? "bg-emerald-500"
              : "bg-amber-500";

          const borderStyle = isCritical
            ? "border-rose-200/90 hover:border-rose-300"
            : isMastered
              ? "border-emerald-200/90 hover:border-emerald-300"
              : "border-slate-200/80 hover:border-slate-300";

          const isPacingFast = sub.avgLatencySec <= sub.benchmarkLatencySec;

          return (
            <div
              key={`subtopic-${sIdx}-${sub.id || sIdx}`}
              className={`rounded-2xl border p-3.5 sm:p-4 transition-all flex flex-col justify-between space-y-3 relative overflow-hidden bg-white shadow-xs hover:shadow-sm ${borderStyle} ${
                microViewMode === "carousel"
                  ? "w-[85vw] sm:w-[340px] shrink-0 snap-center"
                  : "w-full"
              }`}
            >
              {/* Header: Subject badge & Chapter + Mastery Status */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider bg-[#796AEF]/10 text-[#796AEF] px-2 py-0.5 rounded-md border border-[#796AEF]/20 shrink-0">
                      {sub.subject}
                    </span>
                    <span className="text-[10.5px] font-mono text-slate-400 font-medium truncate">
                      {sub.chapter}
                    </span>
                  </div>

                  {/* Mastery Status Badge */}
                  <span
                    className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border shrink-0 ${badgeClasses}`}
                  >
                    {sub.masteryScore}%{" "}
                    {isCritical
                      ? "Gap"
                      : isMastered
                        ? "Mastered"
                        : "In Progress"}
                  </span>
                </div>

                <h5 className="text-xs sm:text-[13px] font-bold text-slate-900 tracking-tight leading-snug line-clamp-2">
                  {sub.name}
                </h5>
              </div>

              {/* Metrics: Accuracy + Pacing Meter */}
              <div className="grid grid-cols-2 gap-2 bg-slate-50/80 p-2.5 rounded-xl border border-slate-100">
                {/* Accuracy */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[10px] font-medium text-slate-400">
                    <span>Accuracy</span>
                    <span className="text-slate-900 font-bold font-mono">
                      {sub.accuracy}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-200/70 h-1.5 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${barColor}`}
                      style={{ width: `${sub.accuracy}%` }}
                    />
                  </div>
                </div>

                {/* Pacing Latency */}
                <div className="space-y-1 border-l border-slate-200/70 pl-2.5">
                  <div className="flex items-center justify-between text-[10px] font-medium text-slate-400">
                    <span>Pacing</span>
                    <span className="text-slate-900 font-bold font-mono">
                      {sub.avgLatencySec}s
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[9.5px] font-mono">
                    <span className="text-slate-400">Target: {sub.benchmarkLatencySec}s</span>
                    <span
                      className={`font-bold ${
                        isPacingFast ? "text-emerald-700" : "text-amber-700"
                      }`}
                    >
                      {isPacingFast ? "On Track" : "Lag"}
                    </span>
                  </div>
                </div>
              </div>

              {/* KaTeX Key Formulas / Rules */}
              {sub.keyFormulas && sub.keyFormulas.length > 0 && (
                <div className="flex items-center gap-2 overflow-x-auto py-1 px-2.5 bg-slate-50/80 rounded-xl border border-slate-200/60 text-[11px] font-mono scrollbar-none">
                  <span className="text-[10px] font-bold text-[#796AEF] shrink-0 font-sans">
                    ∑
                  </span>
                  <div className="flex items-center gap-2.5 min-w-0">
                    {sub.keyFormulas.slice(0, 2).map((formula, fIdx) => (
                      <span
                        key={fIdx}
                        className="truncate"
                        dangerouslySetInnerHTML={{
                          __html: katex.renderToString(formula, {
                            throwOnError: false,
                          }),
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Socratic Strategy Tip */}
              <div className="text-[11px] text-slate-700 bg-[#796AEF]/5 p-2 rounded-xl border border-[#796AEF]/15 flex items-center gap-1.5 font-medium leading-snug">
                <Sparkles className="w-3.5 h-3.5 text-[#796AEF] shrink-0" />
                <p className="truncate">
                  <strong className="text-slate-900 font-bold">Strategy:</strong>{" "}
                  {sub.prescriptionHint}
                </p>
              </div>

              {/* Action Buttons: 44px min-touch hitboxes */}
              <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setSelectedDrillSubtopic(sub)}
                  className="min-h-[44px] px-3 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-[0.98] border border-slate-200/80 shadow-2xs"
                >
                  <Search className="w-3.5 h-3.5 text-slate-500" />
                  <span>Review ({sub.recentQuestions?.length || 0})</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (onDiscussWithCherry) {
                      onDiscussWithCherry({
                        topic: sub.name,
                        subject: sub.subject,
                        conceptTested: sub.name,
                        hint: sub.prescriptionHint,
                        question: `Cherry Ma'am, please explain ${sub.name} step-by-step on the blackboard with a targeted problem to fix my calculation accuracy.`,
                      });
                    } else if (onEnterClassroom) {
                      onEnterClassroom();
                    }
                  }}
                  className="min-h-[44px] px-3 py-2 rounded-xl bg-[#796AEF] hover:bg-[#6857DE] text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-2xs cursor-pointer active:scale-[0.98]"
                >
                  <Zap className="w-3.5 h-3.5 text-white" />
                  <span>Practice</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
