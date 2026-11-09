import React from "react";
import { PredictedQuestionItem } from "../../types";
import { SectionFilter } from "./types";
import { PredictedQuestionCard } from "./PredictedQuestionCard";

interface PredictedPaperQuestionsTabProps {
  filteredQuestions: PredictedQuestionItem[];
  selectedSectionFilter: SectionFilter;
  setSelectedSectionFilter: (filter: SectionFilter) => void;
  expandedQuestionIds: Record<string, boolean>;
  showAllSolutions: boolean;
  toggleQuestionExpand: (id: string) => void;
}

export const PredictedPaperQuestionsTab: React.FC<PredictedPaperQuestionsTabProps> = ({
  filteredQuestions,
  selectedSectionFilter,
  setSelectedSectionFilter,
  expandedQuestionIds,
  showAllSolutions,
  toggleQuestionExpand,
}) => {
  return (
    <div className="space-y-4">
      {/* Section Filters Header */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div>
          <h3 className="text-base font-black text-slate-900 tracking-tight">
            Predicted Question Set ({filteredQuestions.length} Questions Shown)
          </h3>
          <p className="text-xs text-slate-500">
            Click on any question to inspect step-wise marking scheme & danger warnings.
          </p>
        </div>

        <div className="flex items-center gap-1.5 bg-slate-200/70 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => setSelectedSectionFilter("all")}
            className={`px-3 py-1 rounded-lg text-xs font-bold font-mono transition-all cursor-pointer ${
              selectedSectionFilter === "all" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            All Sections
          </button>
          <button
            type="button"
            onClick={() => setSelectedSectionFilter("A")}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold font-mono transition-all cursor-pointer ${
              selectedSectionFilter === "A" ? "bg-blue-600 text-white shadow-xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Sec A (1M)
          </button>
          <button
            type="button"
            onClick={() => setSelectedSectionFilter("B")}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold font-mono transition-all cursor-pointer ${
              selectedSectionFilter === "B" ? "bg-teal-600 text-white shadow-xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Sec B (2M)
          </button>
          <button
            type="button"
            onClick={() => setSelectedSectionFilter("C")}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold font-mono transition-all cursor-pointer ${
              selectedSectionFilter === "C" ? "bg-amber-600 text-white shadow-xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Sec C (3M)
          </button>
          <button
            type="button"
            onClick={() => setSelectedSectionFilter("D")}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold font-mono transition-all cursor-pointer ${
              selectedSectionFilter === "D" ? "bg-purple-600 text-white shadow-xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Sec D (5M)
          </button>
          <button
            type="button"
            onClick={() => setSelectedSectionFilter("E")}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold font-mono transition-all cursor-pointer ${
              selectedSectionFilter === "E" ? "bg-emerald-600 text-white shadow-xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Sec E (4M)
          </button>
        </div>
      </div>

      {/* Question Cards List */}
      <div className="space-y-3.5">
        {filteredQuestions.map((q) => {
          const isExpanded = expandedQuestionIds[q.id] || showAllSolutions;
          return (
            <PredictedQuestionCard
              key={q.id}
              question={q}
              isExpanded={isExpanded}
              onToggleExpand={() => toggleQuestionExpand(q.id)}
            />
          );
        })}
      </div>
    </div>
  );
};
