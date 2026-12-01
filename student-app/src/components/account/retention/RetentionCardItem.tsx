/**
 * RetentionCardItem.tsx
 * Ultra-clean Spaced Repetition Card with retention decay meter, Leitner intervals,
 * KaTeX formula chips, and 44px min-touch action triggers.
 */
import React from "react";
import { Brain, CheckCircle, Sparkles, AlertTriangle } from "lucide-react";
import { renderKaTeXHtmlSafe } from "../../../utils/whiteboardPdfCompiler";
import { RetentionComputedItem } from "./retentionTypes";

export interface RetentionCardItemProps {
  item: RetentionComputedItem;
  isEnglish: boolean;
  retentionViewMode: "carousel" | "list";
  onOpenFlashcard: (item: RetentionComputedItem) => void;
  onDiscussWithCherry?: (topicDetails: {
    topic: string;
    question?: string;
    answer?: string;
    hint?: string;
    conceptTested?: string;
    subject?: string;
  }) => void;
  onEnterClassroom?: () => void;
}

export const RetentionCardItem: React.FC<RetentionCardItemProps> = ({
  item,
  retentionViewMode,
  onOpenFlashcard,
  onDiscussWithCherry,
  onEnterClassroom,
}) => {
  const isCritical = item.urgency === "critical";
  const isStable = item.urgency === "stable";

  const badgeClasses = isCritical
    ? "bg-rose-50 text-rose-700 border-rose-200/80"
    : isStable
      ? "bg-emerald-50 text-emerald-700 border-emerald-200/80"
      : "bg-amber-50 text-amber-700 border-amber-200/80";

  const barColor = isCritical
    ? "bg-rose-500"
    : isStable
      ? "bg-emerald-500"
      : "bg-amber-500";

  const borderStyle = isCritical
    ? "border-rose-200/90 hover:border-rose-300"
    : isStable
      ? "border-emerald-200/90 hover:border-emerald-300"
      : "border-amber-200/90 hover:border-amber-300";

  const urgencyLabel = isCritical
    ? "Due Today"
    : isStable
      ? "Safe Memory"
      : "Review Soon";

  return (
    <div
      className={`rounded-2xl border p-3.5 sm:p-4 transition-all flex flex-col justify-between space-y-3 relative overflow-hidden bg-white shadow-xs hover:shadow-sm ${borderStyle} ${
        retentionViewMode === "carousel"
          ? "w-[85vw] sm:w-[340px] shrink-0 snap-center"
          : "w-full"
      }`}
    >
      {/* 1. Header: Subject chip, Chapter & Urgency Badge */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider bg-[#796AEF]/10 text-[#796AEF] px-2 py-0.5 rounded-md border border-[#796AEF]/20 shrink-0">
              {item.subject}
            </span>
            <span className="text-[10.5px] font-mono text-slate-400 font-medium truncate">
              {item.chapter}
            </span>
          </div>

          <span
            className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border shrink-0 ${badgeClasses}`}
          >
            {urgencyLabel}
          </span>
        </div>

        <h5 className="text-xs sm:text-[13px] font-bold text-slate-900 tracking-tight leading-snug line-clamp-2">
          {item.topicName}
        </h5>

        {item.trapTag && (
          <div className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-amber-800 bg-amber-50/80 border border-amber-200/70 px-2 py-0.5 rounded-md">
            <AlertTriangle className="w-3 h-3 text-amber-600 shrink-0" />
            <span className="truncate">Trap: {item.trapTag}</span>
          </div>
        )}
      </div>

      {/* 2. Retention Meter & Spaced Intervals */}
      <div className="bg-slate-50/80 p-2.5 rounded-xl border border-slate-100 space-y-1.5">
        <div className="flex items-center justify-between text-[10px] font-medium text-slate-400">
          <span>Retention Health</span>
          <strong
            className={`font-mono font-bold ${
              isCritical
                ? "text-rose-600"
                : isStable
                  ? "text-emerald-700"
                  : "text-amber-600"
            }`}
          >
            {item.currentRetention}%
          </strong>
        </div>

        <div className="w-full bg-slate-200/70 h-1.5 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-300 ${barColor}`}
            style={{ width: `${item.currentRetention}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-[9.5px] font-mono text-slate-500 pt-1 border-t border-slate-200/50">
          <span>Studied: {item.lastStudiedDaysAgo}d ago</span>
          <span>Interval: {item.repetitionCount}/5</span>
          <span>Next: Day {item.nextReviewDays}</span>
        </div>
      </div>

      {/* 3. KaTeX Formula Anchor if available */}
      {item.formulaKatex && (
        <div className="flex items-center gap-2 overflow-x-auto py-1 px-2.5 bg-slate-50/80 rounded-xl border border-slate-200/60 text-[11px] font-mono scrollbar-none">
          <span className="text-[10px] font-bold text-[#796AEF] shrink-0 font-sans">
            ∑
          </span>
          <span
            className="truncate"
            dangerouslySetInnerHTML={{
              __html: renderKaTeXHtmlSafe(item.formulaKatex),
            }}
          />
        </div>
      )}

      {/* 4. Memory Anchors (Top 2 points) */}
      {item.keyPoints && item.keyPoints.length > 0 && (
        <div className="space-y-1 bg-slate-50/80 p-2 rounded-xl border border-slate-100 text-[11px] text-slate-700">
          {item.keyPoints.slice(0, 2).map((kp, kpIdx) => (
            <div key={kpIdx} className="flex items-start gap-1.5 truncate">
              <CheckCircle className="w-3 h-3 text-emerald-600 shrink-0 mt-0.5" />
              <span className="truncate leading-snug">{kp}</span>
            </div>
          ))}
        </div>
      )}

      {/* 5. Action Buttons: 44px min-touch hitboxes */}
      <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-100">
        <button
          type="button"
          onClick={() => onOpenFlashcard(item)}
          className="min-h-[44px] px-3 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer border border-slate-200/80 shadow-2xs active:scale-[0.98]"
        >
          <Brain className="w-3.5 h-3.5 text-[#796AEF]" />
          <span>Flashcard</span>
        </button>

        <button
          type="button"
          onClick={() => {
            if (onDiscussWithCherry) {
              const trapNote = item.trapTag
                ? ` (Focus on overcoming trap: "${item.trapTag}")`
                : "";
              onDiscussWithCherry({
                topic: item.topicName,
                subject: item.subject,
                conceptTested: item.topicName,
                hint: item.flashcardAnswer,
                question: `Cherry Ma'am, please give me a quick 3-minute spaced-repetition memory booster on ${item.topicName} on the blackboard!${trapNote} Concept: "${item.flashcardPrompt}"`,
              });
            } else if (onEnterClassroom) {
              onEnterClassroom();
            }
          }}
          className="min-h-[44px] px-3 py-2 rounded-xl bg-[#796AEF] hover:bg-[#6857DE] text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-2xs cursor-pointer active:scale-[0.98]"
        >
          <Sparkles className="w-3.5 h-3.5 text-white" />
          <span>Revision 🚀</span>
        </button>
      </div>
    </div>
  );
};
