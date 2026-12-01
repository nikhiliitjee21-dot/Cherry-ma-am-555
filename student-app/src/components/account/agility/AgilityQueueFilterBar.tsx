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
      label: isEnglish ? "All" : "सभी",
      count: staminaAnalyticsData.allTopics.length,
    },
    {
      key: "flow",
      label: "⚡ Flow",
      count: staminaAnalyticsData.flowCount,
    },
    {
      key: "overthink",
      label: "⏱️ Overthink",
      count: staminaAnalyticsData.overthinkCount,
    },
    {
      key: "rushing",
      label: "⚠️ Rushing",
      count: staminaAnalyticsData.rushingCount,
    },
    {
      key: "roadblock",
      label: "🔴 Roadblock",
      count: staminaAnalyticsData.roadblockCount,
    },
  ];

  return (
    <>
      {/* Filter Bar with Mobile Carousel/Grid Mode Toggle */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3 border-b border-slate-200/80">
        <div className="flex items-center justify-between w-full lg:w-auto">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-indigo-50 text-[#796AEF] border border-indigo-100/90 flex items-center justify-center shrink-0 shadow-2xs">
              <Zap className="w-3.5 h-3.5 text-[#796AEF]" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-900">
                  {isEnglish ? "Topic Speed Queue" : "विषय गति अभ्यास कतार"}
                </h4>
                <span className="text-[10px] font-mono font-bold bg-indigo-50 text-[#796AEF] px-1.5 py-0.5 rounded-md border border-indigo-200/70">
                  {staminaAnalyticsData.topics.length}
                </span>
              </div>
              <span className="text-[11px] text-slate-500 font-medium">
                {isEnglish
                  ? "45-second rapid drill practice"
                  : "45-सेकंड त्वरित अभ्यास कतार"}
              </span>
            </div>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center bg-slate-100/90 p-0.5 rounded-xl border border-slate-200/80 shrink-0">
            <button
              type="button"
              onClick={() => setStaminaViewMode("carousel")}
              className={`min-h-[36px] sm:min-h-[30px] px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold transition-all cursor-pointer flex items-center gap-1 ${
                staminaViewMode === "carousel"
                  ? "bg-[#796AEF] text-white shadow-2xs font-bold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
              title="Horizontal Swipe Deck"
            >
              <span>🎴</span>
              <span>Deck</span>
            </button>
            <button
              type="button"
              onClick={() => setStaminaViewMode("list")}
              className={`min-h-[36px] sm:min-h-[30px] px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold transition-all cursor-pointer flex items-center gap-1 ${
                staminaViewMode === "list"
                  ? "bg-[#796AEF] text-white shadow-2xs font-bold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
              title="Grid List"
            >
              <span>📋</span>
              <span>Grid</span>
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
              className={`min-h-[40px] sm:min-h-[34px] px-3 py-1.5 rounded-xl text-xs sm:text-[11px] font-mono font-bold transition-all cursor-pointer shrink-0 border flex items-center justify-center ${
                staminaActiveSubject === subj
                  ? "bg-[#796AEF] text-white border-[#796AEF] shadow-2xs font-bold"
                  : "bg-slate-50 text-slate-700 border-slate-200/80 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              {subj === "all" ? (isEnglish ? "🌐 All" : "🌐 सभी") : subj}
            </button>
          ))}
        </div>
      </div>

      {/* Quadrant Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {quadrantTabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setStaminaQuadrantFilter(tab.key as any)}
            className={`min-h-[40px] sm:min-h-[34px] px-3 py-1.5 rounded-xl text-xs sm:text-[11px] font-mono font-bold transition-all cursor-pointer shrink-0 border flex items-center justify-center gap-1.5 ${
              staminaQuadrantFilter === tab.key
                ? "bg-[#796AEF] text-white border-[#796AEF] shadow-2xs font-bold"
                : "bg-slate-50 text-slate-700 border-slate-200/80 hover:bg-white"
            }`}
          >
            <span>{tab.label}</span>
            <span
              className={`text-[10px] px-1.5 py-0.2 rounded-md ${
                staminaQuadrantFilter === tab.key
                  ? "bg-white/25 text-white"
                  : "bg-slate-200/80 text-slate-700"
              }`}
            >
              {tab.count}
            </span>
          </button>
        ))}
      </div>
    </>
  );
};
