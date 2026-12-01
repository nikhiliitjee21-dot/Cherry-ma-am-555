import React from "react";
import { Gauge, Zap } from "lucide-react";
import { ClassifiedAgilityTopic } from "./agilityTypes";

export interface AgilityTopicCardProps {
  item: ClassifiedAgilityTopic;
  isEnglish: boolean;
  staminaViewMode: "carousel" | "list";
  onStartDrill: (item: ClassifiedAgilityTopic) => void;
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

export const AgilityTopicCard: React.FC<AgilityTopicCardProps> = ({
  item,
  isEnglish,
  staminaViewMode,
  onStartDrill,
  onDiscussWithCherry,
  onEnterClassroom,
}) => {
  const isOverthink = item.quadrant === "overthink";
  const isRushing = item.quadrant === "rushing";
  const isRoadblock = item.quadrant === "roadblock";

  return (
    <div
      className={`rounded-2xl border p-4 transition-all flex flex-col justify-between space-y-3 relative overflow-hidden bg-white shadow-2xs hover:shadow-xs ${
        staminaViewMode === "carousel"
          ? "w-[82vw] sm:w-[350px] shrink-0 snap-center"
          : ""
      } ${
        isRoadblock
          ? "border-rose-200/90 hover:border-rose-300"
          : isOverthink
            ? "border-sky-200/90 hover:border-sky-300"
            : isRushing
              ? "border-amber-200/90 hover:border-amber-300"
              : "border-emerald-200/90 hover:border-emerald-300"
      }`}
    >
      {/* Header */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md border border-slate-200/70 shrink-0">
              {item.subject}
            </span>
            <span className="text-[10.5px] font-mono text-slate-500 font-medium truncate">
              • {item.chapter}
            </span>
          </div>

          {/* Quadrant Badge */}
          <span
            className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md border shrink-0 ${item.quadrantColor}`}
          >
            {item.quadrantBadge}
          </span>
        </div>

        <h5 className="text-xs sm:text-sm font-bold text-slate-900 tracking-tight leading-snug">
          {item.topicName}
        </h5>
      </div>

      {/* Speed & Accuracy Benchmarks */}
      <div className="space-y-2">
        <div className="grid grid-cols-2 gap-2 text-xs font-mono">
          <div className="bg-slate-50/90 p-2.5 rounded-xl border border-slate-200/70 shadow-2xs">
            <span className="text-slate-500 block text-[10px] uppercase font-bold">
              {isEnglish ? "Your Speed" : "आपकी गति"}
            </span>
            <div className="flex items-baseline gap-1 mt-0.5">
              <strong className="text-slate-900 font-bold text-xs">{item.avgLatencySec}s</strong>
              <span className="text-[10px] text-slate-400">/ {item.benchmarkSec}s</span>
            </div>
          </div>
          <div className="bg-slate-50/90 p-2.5 rounded-xl border border-slate-200/70 shadow-2xs">
            <span className="text-slate-500 block text-[10px] uppercase font-bold">
              {isEnglish ? "Accuracy" : "सटीकता"}
            </span>
            <div className="mt-0.5">
              <strong
                className={`text-xs font-bold ${
                  item.accuracy >= 75 ? "text-emerald-700" : "text-rose-700"
                }`}
              >
                {item.accuracy}%
              </strong>
            </div>
          </div>
        </div>

        {/* Dominant Slip / Trap Tag */}
        {item.dominantSlip && item.dominantSlip !== "None (High Automaticity)" && (
          <div className="text-[10.5px] font-mono text-amber-900 bg-amber-50/80 px-2.5 py-1.5 rounded-xl border border-amber-200/70 flex items-center justify-between gap-1.5">
            <span className="flex items-center gap-1.5 truncate">
              <span className="shrink-0">⚠️</span>
              <span className="truncate">{item.dominantSlip}</span>
            </span>
            {item.totalSamples && item.totalSamples > 1 && (
              <span className="text-[9.5px] text-amber-700 bg-amber-100/70 px-1.5 py-0.5 rounded font-bold shrink-0">
                {item.totalSamples} Qs
              </span>
            )}
          </div>
        )}

        {/* Strategy */}
        <div className="text-[11px] font-mono text-slate-600 bg-slate-50/70 p-2 rounded-xl border border-slate-200/60 leading-snug">
          <strong className="text-slate-900 font-bold">
            {isEnglish ? "⚡ Strategy:" : "⚡ रणनीति:"}
          </strong>{" "}
          {item.speedStrategy}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-100">
        <button
          type="button"
          onClick={() => onStartDrill(item)}
          className="min-h-[44px] px-2.5 py-2 rounded-xl bg-slate-50 hover:bg-indigo-50/80 text-slate-700 hover:text-[#796AEF] border border-slate-200/80 hover:border-indigo-200/80 text-[11px] font-bold font-mono transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs active:scale-95"
        >
          <Gauge className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
          <span>{isEnglish ? "Start Drill" : "ड्रिल शुरू"}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            if (onDiscussWithCherry) {
              onDiscussWithCherry({
                topic: item.topicName,
                subject: item.subject,
                conceptTested: item.topicName,
                hint: item.speedStrategy,
                question: `Cherry Ma'am, please show me the fastest intuitive shortcut and blackboard derivation for ${item.topicName} so I can solve it in under 30 seconds!`,
              });
            } else if (onEnterClassroom) {
              onEnterClassroom();
            }
          }}
          className="min-h-[44px] px-2.5 py-2 rounded-xl bg-[#796AEF] hover:bg-indigo-700 text-white text-[11px] font-bold font-mono transition-all flex items-center justify-center gap-1.5 shadow-2xs cursor-pointer active:scale-95"
        >
          <Zap className="w-3.5 h-3.5 text-white shrink-0" />
          <span>{isEnglish ? "Shortcut 🚀" : "शॉर्टकट 🚀"}</span>
        </button>
      </div>
    </div>
  );
};
