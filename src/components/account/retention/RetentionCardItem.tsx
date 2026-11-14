import React from "react";
import { Brain, CheckCircle, Sparkles } from "lucide-react";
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
  isEnglish,
  retentionViewMode,
  onOpenFlashcard,
  onDiscussWithCherry,
  onEnterClassroom,
}) => {
  const isCritical = item.urgency === "critical";
  const isStable = item.urgency === "stable";

  return (
    <div
      className={`rounded-2xl border p-4 transition-all flex flex-col justify-between space-y-3 relative overflow-hidden bg-white shadow-2xs hover:shadow-xs ${
        retentionViewMode === "carousel"
          ? "w-[85vw] sm:w-[360px] shrink-0 snap-center"
          : ""
      } ${
        isCritical
          ? "border-rose-200/90 hover:border-rose-300"
          : isStable
            ? "border-emerald-200/90 hover:border-emerald-300"
            : "border-amber-200/90 hover:border-amber-300"
      }`}
    >
      {/* Header */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-1.5 min-w-0 flex-wrap">
            <span className="text-[10px] font-mono font-black uppercase tracking-wider bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md border border-slate-200/70 shrink-0">
              {item.subject}
            </span>
            <span className="text-[10.5px] font-mono text-slate-500 font-bold truncate">
              • {item.chapter}
            </span>
            {item.isTelemetryCard && (
              <span className="text-[9.5px] font-mono font-bold bg-indigo-50 text-[#796AEF] border border-indigo-200/80 px-1.5 py-0.5 rounded flex items-center gap-1 shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-[#796AEF] animate-pulse" />
                <span>Quiz Telemetry</span>
              </span>
            )}
          </div>

          {/* Urgency Badge */}
          <span
            className={`text-[10px] font-mono font-black px-2 py-0.5 rounded-md border shrink-0 ${
              isCritical
                ? "bg-rose-50 text-rose-700 border-rose-200"
                : isStable
                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                  : "bg-amber-50 text-amber-700 border-amber-200"
            }`}
          >
            {item.urgencyLabel}
          </span>
        </div>

        <h5 className="text-xs sm:text-sm font-black text-slate-900 tracking-tight leading-snug">
          {item.topicName}
        </h5>

        {item.trapTag && (
          <div className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-amber-700 bg-amber-50/90 border border-amber-200/80 px-2 py-0.5 rounded-md">
            <span>⚠️ Trap: {item.trapTag}</span>
          </div>
        )}
      </div>

      {/* Retention Meter & Spaced Intervals */}
      <div className="bg-slate-50/90 p-2.5 rounded-xl border border-slate-200/70 space-y-1.5">
        <div className="flex items-center justify-between text-[10.5px] font-mono">
          <span className="text-slate-500 font-bold">
            {isEnglish ? "Estimated Retention:" : "अनुमानित याददाश्त:"}
          </span>
          <strong
            className={`font-black ${isCritical ? "text-rose-600" : isStable ? "text-emerald-700" : "text-amber-600"}`}
          >
            {item.currentRetention}%
          </strong>
        </div>

        <div className="w-full bg-slate-200/80 h-1.5 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all ${
              isCritical
                ? "bg-rose-500"
                : isStable
                  ? "bg-emerald-500"
                  : "bg-amber-500"
            }`}
            style={{
              width: `${item.currentRetention}%`,
            }}
          />
        </div>

        <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 pt-1 border-t border-slate-200/60 font-medium">
          <span>
            {isEnglish ? "Studied: " : "अध्ययन: "}
            <strong className="text-slate-700">{item.lastStudiedDaysAgo}d ago</strong>
          </span>
          <span>
            {isEnglish ? "Repetition: " : "दोहराव: "}
            <strong className="text-slate-700">{item.repetitionCount}/5</strong>
          </span>
          <span>
            {isEnglish ? "Next: " : "अगला: "}
            <strong className="text-slate-700">Day {item.nextReviewDays}</strong>
          </span>
        </div>
      </div>

      {/* KaTeX Formula preview if available */}
      {item.formulaKatex && (
        <div className="bg-amber-50/60 text-slate-800 p-2.5 rounded-xl border border-amber-200/60 text-[11px] font-mono overflow-x-auto shadow-2xs">
          <div className="text-[9px] font-mono text-amber-800 font-bold uppercase tracking-widest mb-0.5">
            ⚡ {isEnglish ? "Core Formula Anchor" : "मुख्य फॉर्मूला सूत्र"}
          </div>
          <span
            dangerouslySetInnerHTML={{
              __html: renderKaTeXHtmlSafe(item.formulaKatex),
            }}
          />
        </div>
      )}

      {/* Key Points Checklist */}
      <div className="space-y-1 bg-slate-50/80 p-2.5 rounded-xl border border-slate-200/60 text-[11px] text-slate-700">
        <span className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-wider block">
          📌 {isEnglish ? "Core Memory Anchors" : "मुख्य स्मृति बिंदु"}
        </span>
        {item.keyPoints.slice(0, 2).map((kp, kpIdx) => (
          <div key={kpIdx} className="flex items-start gap-1.5">
            <CheckCircle className="w-3 h-3 text-emerald-600 shrink-0 mt-0.5" />
            <span className="leading-snug">{kp}</span>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-200/70">
        <button
          type="button"
          onClick={() => onOpenFlashcard(item)}
          className="min-h-[44px] px-3 py-2 rounded-xl bg-slate-50 hover:bg-indigo-50/80 text-slate-700 hover:text-[#796AEF] border border-slate-200/80 hover:border-indigo-200/80 text-[11px] font-bold font-mono transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs active:scale-95"
        >
          <Brain className="w-3.5 h-3.5 text-indigo-500" />
          <span>{isEnglish ? "Flashcard" : "फ्लैशकार्ड"}</span>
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
          className="min-h-[44px] px-3 py-2 rounded-xl bg-[#796AEF] hover:bg-indigo-700 text-white text-[11px] font-bold tracking-wide font-mono transition-all flex items-center justify-center gap-1.5 shadow-2xs cursor-pointer active:scale-95"
        >
          <Sparkles className="w-3.5 h-3.5 text-white" />
          <span>{isEnglish ? "Start Revision 🚀" : "रिवीज़न शुरू 🚀"}</span>
        </button>
      </div>
    </div>
  );
};
