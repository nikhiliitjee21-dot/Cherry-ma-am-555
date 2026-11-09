import React from "react";
import { Hourglass } from "lucide-react";
import { RetentionEngineData, UrgencyLevel } from "./retentionTypes";

export interface RetentionQueueFilterBarProps {
  isEnglish: boolean;
  retentionEngineData: RetentionEngineData;
  retentionViewMode: "carousel" | "list";
  setRetentionViewMode: (mode: "carousel" | "list") => void;
  retentionActiveSubject: string;
  setRetentionActiveSubject: (subject: string) => void;
  retentionFilterUrgency: UrgencyLevel;
  setRetentionFilterUrgency: (urgency: UrgencyLevel) => void;
}

const SUBJECT_LIST = [
  "all",
  "Mathematics",
  "Physics",
  "Chemistry",
  "Biology",
];

export const RetentionQueueFilterBar: React.FC<RetentionQueueFilterBarProps> = ({
  isEnglish,
  retentionEngineData,
  retentionViewMode,
  setRetentionViewMode,
  retentionActiveSubject,
  setRetentionActiveSubject,
  retentionFilterUrgency,
  setRetentionFilterUrgency,
}) => {
  const urgencyTabs = [
    {
      key: "all",
      label: isEnglish ? "All Topics" : "सभी टॉपिक्स (All)",
      count: retentionEngineData.allItems.length,
    },
    {
      key: "critical",
      label: isEnglish ? "🔴 Due Today (<50%)" : "🔴 आज देय (<50%)",
      count: retentionEngineData.criticalCount,
    },
    {
      key: "warning",
      label: isEnglish ? "🟡 Review Soon (50-72%)" : "🟡 जल्द दोहराएं (50-72%)",
      count: retentionEngineData.warningCount,
    },
    {
      key: "stable",
      label: isEnglish ? "🟢 Stable (73%+)" : "🟢 स्थिर (73%+)",
      count: retentionEngineData.stableCount,
    },
  ];

  return (
    <>
      {/* Filter Bar with Mobile Carousel/Grid Mode Toggle */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3.5 border-b border-slate-200/80">
        <div className="flex items-center justify-between w-full lg:w-auto">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-indigo-50 text-[#796AEF] border border-indigo-100/90 flex items-center justify-center shrink-0 shadow-2xs">
              <Hourglass className="w-3.5 h-3.5 text-[#796AEF]" />
            </span>
            <div>
              <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-900">
                {isEnglish
                  ? `Spaced Review Queue (${retentionEngineData.items.length})`
                  : `Spaced Review Queue • दोहराव कतार (${retentionEngineData.items.length})`}
              </h4>
              <span className="text-[10px] text-slate-500 font-medium hidden sm:inline">
                {isEnglish
                  ? "Reinforce key formulas & definitions before memory fades"
                  : "विस्मृति होने से पहले मुख्य सूत्र व परिभाषाओं को सुदृढ़ करें"}
              </span>
            </div>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center bg-slate-100/90 p-0.5 rounded-xl border border-slate-200/80 shrink-0">
            <button
              type="button"
              onClick={() => setRetentionViewMode("carousel")}
              className={`px-2.5 py-1 rounded-lg text-[10.5px] font-mono font-bold transition-all cursor-pointer ${
                retentionViewMode === "carousel"
                  ? "bg-[#796AEF] text-white shadow-2xs font-bold"
                  : "text-slate-500 hover:text-slate-800"
              }`}
              title="Horizontal Swipe Deck"
            >
              🎴 Deck
            </button>
            <button
              type="button"
              onClick={() => setRetentionViewMode("list")}
              className={`px-2.5 py-1 rounded-lg text-[10.5px] font-mono font-bold transition-all cursor-pointer ${
                retentionViewMode === "list"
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
              onClick={() => setRetentionActiveSubject(subj)}
              className={`min-h-[44px] sm:min-h-[36px] px-3.5 py-2 rounded-xl text-xs sm:text-[10.5px] font-mono font-bold transition-all cursor-pointer shrink-0 border flex items-center justify-center ${
                retentionActiveSubject === subj
                  ? "bg-[#796AEF] text-white border-[#796AEF] shadow-2xs font-bold"
                  : "bg-slate-50 text-slate-600 border-slate-200/80 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              {subj === "all" ? (isEnglish ? "🌐 All Subjects" : "🌐 सभी विषय") : subj}
            </button>
          ))}
        </div>
      </div>

      {/* Urgency Filter Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
        {urgencyTabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setRetentionFilterUrgency(tab.key as any)}
            className={`min-h-[44px] sm:min-h-[36px] px-3.5 py-2 rounded-xl text-xs sm:text-[10.5px] font-mono font-bold transition-all cursor-pointer shrink-0 border flex items-center justify-center ${
              retentionFilterUrgency === tab.key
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
