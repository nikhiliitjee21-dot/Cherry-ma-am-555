import React from "react";
import { Zap } from "lucide-react";
import { AgilityQuadrant, StaminaAnalyticsData } from "./agilityTypes";

export interface AgilityQueueFilterBarProps {
  isEnglish: boolean;
  staminaAnalyticsData: StaminaAnalyticsData;
  staminaViewMode: "carousel" | "list";
  setStaminaViewMode: (mode: "carousel" | "list") => void;
  staminaActiveSubject: string;
  setStaminaActiveSubject: (subject: string) => void;
  staminaQuadrantFilter: "all" | AgilityQuadrant;
  setStaminaQuadrantFilter: (filter: "all" | AgilityQuadrant) => void;
}

const SUBJECT_LIST = [
  "all",
  "Mathematics",
  "Physics",
  "Chemistry",
  "Biology",
];

export const AgilityQueueFilterBar: React.FC<AgilityQueueFilterBarProps> = ({
  isEnglish,
  staminaAnalyticsData,
  staminaViewMode,
  setStaminaViewMode,
  staminaActiveSubject,
  setStaminaActiveSubject,
  staminaQuadrantFilter,
  setStaminaQuadrantFilter,
}) => {
  const quadrantTabs = [
    {
      key: "all",
      label: isEnglish ? "All" : "सभी (All)",
      count: staminaAnalyticsData.allTopics.length,
    },
    {
      key: "flow",
      label: "⚡ Flow (Q1)",
      count: staminaAnalyticsData.flowCount,
    },
    {
      key: "overthink",
      label: "⏱️ Overthinking (Q2)",
      count: staminaAnalyticsData.overthinkCount,
    },
    {
      key: "rushing",
      label: "⚠️ Rushing (Q3)",
      count: staminaAnalyticsData.rushingCount,
    },
    {
      key: "roadblock",
      label: "🔴 Roadblocks (Q4)",
      count: staminaAnalyticsData.roadblockCount,
    },
  ];

  return (
    <>
      {/* Filter Bar with Mobile Carousel/Grid Mode Toggle */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3.5 border-b border-slate-200/80">
        <div className="flex items-center justify-between w-full lg:w-auto">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-indigo-50 text-[#796AEF] border border-indigo-100/90 flex items-center justify-center shrink-0 shadow-2xs">
              <Zap className="w-3.5 h-3.5 text-[#796AEF]" />
            </span>
            <div>
              <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-900">
                {isEnglish
                  ? `Agility Queue • Topic Speed Practice (${staminaAnalyticsData.topics.length})`
                  : `Agility Queue • विषयवार गति व अभ्यास (${staminaAnalyticsData.topics.length})`}
              </h4>
              <span className="text-[10px] text-slate-500 font-medium hidden sm:inline">
                {isEnglish
                  ? "Learn shortcuts with a 45-second timer and turn hesitation into flow state"
                  : "45-सेकंड टाइमर के साथ शॉर्टकट सीखें और संकोच को फ़्लो स्टेट में बदलें"}
              </span>
            </div>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center bg-slate-100/90 p-0.5 rounded-xl border border-slate-200/80 shrink-0">
            <button
              type="button"
              onClick={() => setStaminaViewMode("carousel")}
              className={`px-2.5 py-1 rounded-lg text-[10.5px] font-mono font-bold transition-all cursor-pointer ${
                staminaViewMode === "carousel"
                  ? "bg-[#796AEF] text-white shadow-2xs font-bold"
                  : "text-slate-500 hover:text-slate-800"
              }`}
              title="Horizontal Swipe Deck"
            >
              🎴 Deck
            </button>
            <button
              type="button"
              onClick={() => setStaminaViewMode("list")}
              className={`px-2.5 py-1 rounded-lg text-[10.5px] font-mono font-bold transition-all cursor-pointer ${
                staminaViewMode === "list"
                  ? "bg-[#796AEF] text-white shadow-2xs font-bold"
                  : "text-slate-500 hover:text-slate-800"
              }`}
              title="Grid List"
            >
              📋 Grid
            </button>
          </div>
        </div>

        {/* Subject Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {SUBJECT_LIST.map((subj) => (
            <button
              key={subj}
              type="button"
              onClick={() => setStaminaActiveSubject(subj)}
              className={`min-h-[44px] sm:min-h-[36px] px-3.5 py-2 rounded-xl text-xs sm:text-[10.5px] font-mono font-bold transition-all cursor-pointer shrink-0 border flex items-center justify-center ${
                staminaActiveSubject === subj
                  ? "bg-[#796AEF] text-white border-[#796AEF] shadow-2xs font-bold"
                  : "bg-slate-50 text-slate-600 border-slate-200/80 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              {subj === "all" ? (isEnglish ? "🌐 All Subjects" : "🌐 सभी विषय") : subj}
            </button>
          ))}
        </div>
      </div>

      {/* Quadrant Filter Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
        {quadrantTabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setStaminaQuadrantFilter(tab.key as any)}
            className={`min-h-[44px] sm:min-h-[36px] px-3.5 py-2 rounded-xl text-xs sm:text-[10.5px] font-mono font-bold transition-all cursor-pointer shrink-0 border flex items-center justify-center ${
              staminaQuadrantFilter === tab.key
                ? "bg-[#796AEF] text-white border-[#796AEF] shadow-2xs font-bold"
                : "bg-slate-50 text-slate-600 border-slate-200/80 hover:bg-white"
            }`}
          >
            <span>{tab.label}</span>
            <span className="ml-1 text-[10px] opacity-90">({tab.count})</span>
          </button>
        ))}
      </div>
    </>
  );
};
