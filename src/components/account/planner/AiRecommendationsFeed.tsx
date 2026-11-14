/**
 * AiRecommendationsFeed.tsx
 * Intelligent AI Recommendations Feed synthesized from:
 * 1. 7-Layer Solo Quiz stumbles & trap tags (Blindspots)
 * 2. Ebbinghaus Spaced Repetition decay alerts (<70% recall)
 * 3. Cognitive quadrant speed drills & prerequisite gaps
 * Provides 1-Click "Adopt to My Plan" action loop.
 */
import React, { useState } from "react";
import {
  Sparkles,
  AlertTriangle,
  Clock,
  Zap,
  BookOpen,
  Check,
  Plus,
  ArrowRight,
  ExternalLink,
  Brain,
} from "lucide-react";
import {
  AiPlanRecommendation,
  StudentCustomTask,
} from "./plannerCoverageTypes";

interface AiRecommendationsFeedProps {
  aiRecommendations: AiPlanRecommendation[];
  customTasks: StudentCustomTask[];
  onAdopt: (rec: AiPlanRecommendation, targetDay?: number) => void;
  onDiscussWithCherry?: (topicDetails: {
    topic: string;
    subject?: string;
    question?: string;
    answer?: string;
    hint?: string;
  }) => void;
  onOpenSpeedSprint?: () => void;
  onEnterClassroom?: () => void;
  activeDayIndex: number;
  isEnglish?: boolean;
}

const DAY_NAMES_EN = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const DAY_NAMES_HI = ["सोमवार", "मंगलवार", "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार", "रविवार"];

export const AiRecommendationsFeed: React.FC<AiRecommendationsFeedProps> = ({
  aiRecommendations,
  customTasks,
  onAdopt,
  onDiscussWithCherry,
  onOpenSpeedSprint,
  onEnterClassroom,
  activeDayIndex,
  isEnglish = false,
}) => {
  const [selectedDaysMap, setSelectedDaysMap] = useState<Record<string, number>>({});
  const [recentlyAdoptedIds, setRecentlyAdoptedIds] = useState<Record<string, boolean>>({});

  const dayNames = isEnglish ? DAY_NAMES_EN : DAY_NAMES_HI;

  const handleSelectDay = (recId: string, dayIdx: number) => {
    setSelectedDaysMap((prev) => ({ ...prev, [recId]: dayIdx }));
  };

  const handleAdopt = (rec: AiPlanRecommendation) => {
    const targetDay = selectedDaysMap[rec.id] !== undefined ? selectedDaysMap[rec.id] : rec.suggestedDay;
    onAdopt(rec, targetDay);
    setRecentlyAdoptedIds((prev) => ({ ...prev, [rec.id]: true }));
    setTimeout(() => {
      setRecentlyAdoptedIds((prev) => ({ ...prev, [rec.id]: false }));
    }, 4000);
  };

  if (!aiRecommendations || aiRecommendations.length === 0) return null;

  return (
    <div className="bg-gradient-to-br from-indigo-50/40 via-white to-purple-50/20 border border-indigo-100/90 rounded-2xl p-4 sm:p-5 shadow-2xs space-y-3.5 text-left">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-indigo-100/70">
        <div className="space-y-0.5">
          <div className="flex items-center gap-1.5 text-xs text-[#796AEF] font-bold">
            <Sparkles className="w-3.5 h-3.5 text-[#796AEF] animate-pulse" />
            <span>{isEnglish ? "AI Diagnostic Recommendations" : "AI डायग्नोस्टिक अध्ययन सुझाव"}</span>
          </div>
          <h4 className="text-sm sm:text-base font-extrabold text-slate-900 tracking-tight font-sans">
            {isEnglish
              ? "Synthesized from Solo Quiz Telemetry & Memory Retention"
              : "क्विज़ गलतियों व विस्मृति वक्र से स्वचालित रूप से तैयार सुझाव"}
          </h4>
        </div>

        <span className="text-[10.5px] font-mono font-bold px-2.5 py-1 rounded-full bg-indigo-50 text-[#796AEF] border border-indigo-200/80 shrink-0 self-start sm:self-auto shadow-2xs">
          ⚡ {aiRecommendations.length} {isEnglish ? "Priority Actions" : "प्राथमिक कार्य"}
        </span>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {aiRecommendations.map((rec) => {
          const currentTargetDay = selectedDaysMap[rec.id] !== undefined ? selectedDaysMap[rec.id] : rec.suggestedDay;
          const isAlreadyAdopted = customTasks.some(
            (t) => t.topic.toLowerCase() === rec.topicName.toLowerCase() && t.targetDay === currentTargetDay
          ) || !!recentlyAdoptedIds[rec.id];

          const isCritical = rec.urgency === "critical";
          const isHigh = rec.urgency === "high";

          return (
            <div
              key={rec.id}
              className={`p-3.5 rounded-xl border transition-all flex flex-col justify-between space-y-3 bg-white shadow-2xs ${
                isCritical
                  ? "border-rose-200 hover:border-rose-300"
                  : isHigh
                  ? "border-amber-200 hover:border-amber-300"
                  : "border-indigo-200 hover:border-indigo-300"
              }`}
            >
              {/* Top Meta info */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.2 rounded text-[9.5px] font-mono font-bold border ${
                      isCritical
                        ? "bg-rose-50 text-rose-700 border-rose-200"
                        : isHigh
                        ? "bg-amber-50 text-amber-700 border-amber-200"
                        : "bg-indigo-50 text-indigo-700 border-indigo-200"
                    }`}
                  >
                    {rec.category === "blindspot_remedy" ? (
                      <>
                        <AlertTriangle className="w-2.5 h-2.5" />
                        <span>{isEnglish ? "Blindspot Remedy" : "कमज़ोरी निवारण"}</span>
                      </>
                    ) : rec.category === "ebbinghaus_revision" ? (
                      <>
                        <Clock className="w-2.5 h-2.5" />
                        <span>{isEnglish ? "Decay Alert" : "विस्मृति चेतावनी"}</span>
                      </>
                    ) : rec.category === "speed_drill" ? (
                      <>
                        <Zap className="w-2.5 h-2.5" />
                        <span>{isEnglish ? "Speed Booster" : "स्पीड बूस्टर"}</span>
                      </>
                    ) : (
                      <>
                        <BookOpen className="w-2.5 h-2.5" />
                        <span>{isEnglish ? "Next Pillar" : "अगला अध्याय"}</span>
                      </>
                    )}
                  </span>

                  <span className="text-[10px] font-mono text-slate-500 font-semibold truncate">
                    • {rec.chapter}
                  </span>
                </div>

                <h5 className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                  {rec.topicName}
                </h5>

                {rec.trapTag && (
                  <div className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-rose-700 bg-rose-50/90 border border-rose-200/80 px-2 py-0.5 rounded-md">
                    <span>⚠️ Trap: {rec.trapTag}</span>
                  </div>
                )}

                {rec.retentionScore !== undefined && (
                  <div className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-amber-700 bg-amber-50/90 border border-amber-200/80 px-2 py-0.5 rounded-md">
                    <span>📉 Retention: {rec.retentionScore}% (Decaying)</span>
                  </div>
                )}

                <p className="text-[11px] text-slate-600 font-sans leading-relaxed">
                  {rec.reason}
                </p>
              </div>

              {/* Bottom Target Day Selector & 1-Click Action */}
              <div className="pt-2 border-t border-slate-100 space-y-2">
                <div className="flex items-center justify-between gap-1.5 flex-wrap">
                  <div className="flex items-center gap-1 text-[10.5px] font-mono font-bold text-slate-500">
                    <span>{isEnglish ? "Schedule on: " : "दिन: "}</span>
                    <select
                      value={currentTargetDay}
                      onChange={(e) => handleSelectDay(rec.id, Number(e.target.value))}
                      className="px-2 py-0.5 bg-slate-50 border border-slate-200 rounded text-xs font-mono font-bold text-slate-800 focus:outline-hidden"
                    >
                      {dayNames.map((name, dIdx) => (
                        <option key={dIdx} value={dIdx}>
                          {name} {dIdx === activeDayIndex ? `(${isEnglish ? "Current" : "वर्तमान"})` : ""}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* 1-Click Adopt Button */}
                  <button
                    type="button"
                    onClick={() => handleAdopt(rec)}
                    disabled={isAlreadyAdopted}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold font-mono transition-all flex items-center gap-1.5 shadow-2xs active:scale-95 cursor-pointer ${
                      isAlreadyAdopted
                        ? "bg-emerald-50 text-emerald-800 border border-emerald-200 cursor-default"
                        : "bg-[#067A5B] hover:bg-[#056E52] text-white"
                    }`}
                  >
                    {isAlreadyAdopted ? (
                      <>
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                        <span>{isEnglish ? "Adopted ✓" : "शामिल किया ✓"}</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" />
                        <span>{isEnglish ? "Adopt to Plan" : "प्लान में जोड़ें 📥"}</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Direct Action Link (e.g. Ask Ma'am or Speed Sprint) */}
                <div className="flex items-center justify-between text-[10.5px] pt-1 border-t border-slate-100/80">
                  <span className="text-slate-400 font-mono font-medium">
                    {isEnglish ? "Or practice right now:" : "या अभी अभ्यास करें:"}
                  </span>

                  {rec.actionPayload && onDiscussWithCherry ? (
                    <button
                      type="button"
                      onClick={() => onDiscussWithCherry(rec.actionPayload)}
                      className="text-[#796AEF] hover:text-indigo-800 font-bold font-mono flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span>{isEnglish ? "Ask Ma'am on Blackboard" : "मैम से ब्लैकबोर्ड पर पूछें 🚀"}</span>
                    </button>
                  ) : rec.category === "speed_drill" && onOpenSpeedSprint ? (
                    <button
                      type="button"
                      onClick={onOpenSpeedSprint}
                      className="text-emerald-700 hover:text-emerald-800 font-bold font-mono flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <Zap className="w-3 h-3" />
                      <span>{isEnglish ? "Launch Speed Sprint" : "स्पीड स्प्रिंट शुरू करें ⚡"}</span>
                    </button>
                  ) : null}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
