/**
 * SubtopicFilterBar.tsx
 * Ultra-clean Search & Filter Bar with Subject Pills, Mastery Status Tabs, and View Mode Toggle.
 */
import React from "react";
import { Target, Search, X, LayoutGrid, Rows } from "lucide-react";
import { MicroDiagnosticsData } from "./microTypes";

interface SubtopicFilterBarProps {
  microDiagnosticsData: MicroDiagnosticsData;
  microViewMode: "carousel" | "list";
  setMicroViewMode: (mode: "carousel" | "list") => void;
  microSearchQuery: string;
  setMicroSearchQuery: (query: string) => void;
  microSubjectFilter: string;
  setMicroSubjectFilter: (subject: string) => void;
  microMasteryFilter: "all" | "critical" | "gaps" | "practicing" | "mastered";
  setMicroMasteryFilter: (filter: "all" | "critical" | "gaps" | "practicing" | "mastered") => void;
}

const SUBJECT_LIST = [
  { id: "all", label: "All Subjects" },
  { id: "Mathematics", label: "Math" },
  { id: "Physics", label: "Physics" },
  { id: "Chemistry", label: "Chemistry" },
  { id: "Biology", label: "Biology" },
];

export const SubtopicFilterBar: React.FC<SubtopicFilterBarProps> = ({
  microDiagnosticsData,
  microViewMode,
  setMicroViewMode,
  microSearchQuery,
  setMicroSearchQuery,
  microSubjectFilter,
  setMicroSubjectFilter,
  microMasteryFilter,
  setMicroMasteryFilter,
}) => {
  const isCriticalActive = microMasteryFilter === "critical" || microMasteryFilter === "gaps";

  const masteryTabs = [
    {
      id: "all",
      label: "All",
      count: microDiagnosticsData?.allSubtopics?.length || 0,
      active: microMasteryFilter === "all",
    },
    {
      id: "critical",
      label: "Critical",
      count: microDiagnosticsData?.criticalGapsCount || 0,
      active: isCriticalActive,
    },
    {
      id: "practicing",
      label: "In Progress",
      count: microDiagnosticsData?.practicingCount || 0,
      active: microMasteryFilter === "practicing",
    },
    {
      id: "mastered",
      label: "Mastered",
      count: microDiagnosticsData?.masteredCount || 0,
      active: microMasteryFilter === "mastered",
    },
  ];

  return (
    <div className="space-y-3 text-left">
      {/* 1. Header Toolbar: Title, View Toggle & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-2.5 border-b border-slate-100">
        <div className="flex items-center justify-between w-full sm:w-auto gap-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#796AEF]/10 border border-[#796AEF]/20 text-[#796AEF] flex items-center justify-center shrink-0">
              <Target className="w-4 h-4 text-[#796AEF]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-xs sm:text-sm font-bold text-slate-900 tracking-tight font-sans">
                  Sub-Topic Competency
                </h4>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200/70">
                  {microDiagnosticsData?.subtopics?.length || 0}
                </span>
              </div>
            </div>
          </div>

          {/* View Mode Toggle: Deck vs Grid */}
          <div className="flex items-center bg-slate-100/80 p-0.5 rounded-xl border border-slate-200/80 shrink-0">
            <button
              type="button"
              onClick={() => setMicroViewMode("carousel")}
              className={`min-h-[32px] px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                microViewMode === "carousel"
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
              onClick={() => setMicroViewMode("list")}
              className={`min-h-[32px] px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                microViewMode === "list"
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

        {/* Search Input with 44px min-touch hit area */}
        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            placeholder="Search sub-topic..."
            value={microSearchQuery}
            onChange={(e) => setMicroSearchQuery(e.target.value)}
            className="w-full pl-9 pr-8 py-2 text-xs bg-slate-50/80 border border-slate-200/80 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#796AEF] focus:border-[#796AEF] font-medium transition-all"
          />
          {microSearchQuery && (
            <button
              type="button"
              onClick={() => setMicroSearchQuery("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer p-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* 2. Filter Pills: Subject Pills & Mastery Status Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-0.5">
        {/* Subject Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {SUBJECT_LIST.map((subj) => (
            <button
              key={subj.id}
              type="button"
              onClick={() => setMicroSubjectFilter(subj.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 border min-h-[34px] active:scale-[0.98] ${
                microSubjectFilter.toLowerCase() === subj.id.toLowerCase()
                  ? "bg-[#796AEF] text-white border-[#796AEF] shadow-2xs"
                  : "bg-slate-50/80 text-slate-600 border-slate-200/70 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              {subj.label}
            </button>
          ))}
        </div>

        {/* Mastery Status Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {masteryTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMicroMasteryFilter(tab.id as any)}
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
