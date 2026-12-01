/**
 * RetentionQueueFilterBar.tsx
 * Ultra-clean Filter Bar with Subject Pills, Urgency Status Tabs, and Deck/Grid View Toggle.
 */
import React from "react";
import { Hourglass, Rows, LayoutGrid } from "lucide-react";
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
  { id: "all", label: "All Subjects" },
  { id: "Mathematics", label: "Math" },
  { id: "Physics", label: "Physics" },
  { id: "Chemistry", label: "Chemistry" },
  { id: "Biology", label: "Biology" },
];

export const RetentionQueueFilterBar: React.FC<RetentionQueueFilterBarProps> = ({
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
      label: "All",
      count: retentionEngineData?.allItems?.length || 0,
      active: retentionFilterUrgency === "all",
    },
    {
      key: "critical",
      label: "Due Today",
      count: retentionEngineData?.criticalCount || 0,
      active: retentionFilterUrgency === "critical",
    },
    {
      key: "warning",
      label: "Review Soon",
      count: retentionEngineData?.warningCount || 0,
      active: retentionFilterUrgency === "warning",
    },
    {
      key: "stable",
      label: "Safe Memory",
      count: retentionEngineData?.stableCount || 0,
      active: retentionFilterUrgency === "stable",
    },
  ];

  return (
    <div className="space-y-3 text-left">
      {/* 1. Header Toolbar: Title & View Mode Toggle */}
      <div className="flex items-center justify-between gap-2.5 pb-2.5 border-b border-slate-100 flex-wrap">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-[#796AEF]/10 border border-[#796AEF]/20 text-[#796AEF] flex items-center justify-center shrink-0">
            <Hourglass className="w-4 h-4 text-[#796AEF]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 tracking-tight font-sans">
                Spaced Review Queue
              </h4>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200/70">
                {retentionEngineData?.items?.length || 0} Cards
              </span>
            </div>
          </div>
        </div>

        {/* View Mode Toggle: Deck vs Grid */}
        <div className="flex items-center bg-slate-100/80 p-0.5 rounded-xl border border-slate-200/80 shrink-0">
          <button
            type="button"
            onClick={() => setRetentionViewMode("carousel")}
            className={`min-h-[32px] px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              retentionViewMode === "carousel"
                ? "bg-white text-[#796AEF] border border-slate-200/80 shadow-2xs font-bold"
                : "text-slate-500 hover:text-slate-800"
            }`}
            title="Horizontal Deck"
          >
            <Rows className="w-3.5 h-3.5" />
            <span>Deck</span>
          </button>
          <button
            type="button"
            onClick={() => setRetentionViewMode("list")}
            className={`min-h-[32px] px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              retentionViewMode === "list"
                ? "bg-white text-[#796AEF] border border-slate-200/80 shadow-2xs font-bold"
                : "text-slate-500 hover:text-slate-800"
            }`}
            title="Vertical Grid"
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>Grid</span>
          </button>
        </div>
      </div>

      {/* 2. Filter Pills: Subject Pills & Urgency Status Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-0.5">
        {/* Subject Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {SUBJECT_LIST.map((subj) => (
            <button
              key={subj.id}
              type="button"
              onClick={() => setRetentionActiveSubject(subj.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 border min-h-[34px] active:scale-[0.98] ${
                retentionActiveSubject.toLowerCase() === subj.id.toLowerCase()
                  ? "bg-[#796AEF] text-white border-[#796AEF] shadow-2xs"
                  : "bg-slate-50/80 text-slate-600 border-slate-200/70 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              {subj.label}
            </button>
          ))}
        </div>

        {/* Urgency Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {urgencyTabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setRetentionFilterUrgency(tab.key as any)}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 border flex items-center gap-1.5 min-h-[34px] active:scale-[0.98] ${
                tab.active
                  ? "bg-[#796AEF] text-white border-[#796AEF] shadow-2xs"
                  : "bg-slate-50/80 text-slate-600 border-slate-200/70 hover:bg-white hover:text-slate-900"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono font-bold ${
                  tab.active
                    ? "bg-white/20 text-white"
                    : "bg-slate-200/80 text-slate-700"
                }`}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
