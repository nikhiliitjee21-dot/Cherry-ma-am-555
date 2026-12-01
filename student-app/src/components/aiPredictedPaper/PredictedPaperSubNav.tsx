import React from "react";
import { Eye, EyeOff } from "lucide-react";
import { PredictedPaperTab } from "./types";

interface PredictedPaperSubNavProps {
  activeTab: PredictedPaperTab;
  setActiveTab: (tab: PredictedPaperTab) => void;
  questionsCount: number;
  showAllSolutions: boolean;
  handleToggleAllSolutions: () => void;
}

export const PredictedPaperSubNav: React.FC<PredictedPaperSubNavProps> = ({
  activeTab,
  setActiveTab,
  questionsCount,
  showAllSolutions,
  handleToggleAllSolutions,
}) => {
  return (
    <div className="px-5 py-2.5 sm:px-8 bg-slate-100/80 border-b border-slate-200/80 flex items-center justify-between gap-3 flex-wrap text-xs shrink-0">
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => setActiveTab("questions")}
          className={`px-3 py-1.5 rounded-xl font-bold font-mono transition-all cursor-pointer ${
            activeTab === "questions"
              ? "bg-slate-900 text-white shadow-xs"
              : "text-slate-600 hover:text-slate-900 bg-white"
          }`}
        >
          📄 Predicted Paper ({questionsCount} Qs)
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("instructions")}
          className={`px-3 py-1.5 rounded-xl font-bold font-mono transition-all cursor-pointer ${
            activeTab === "instructions"
              ? "bg-slate-900 text-white shadow-xs"
              : "text-slate-600 hover:text-slate-900 bg-white"
          }`}
        >
          📋 General Instructions
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("tips")}
          className={`px-3 py-1.5 rounded-xl font-bold font-mono transition-all cursor-pointer ${
            activeTab === "tips"
              ? "bg-slate-900 text-white shadow-xs"
              : "text-slate-600 hover:text-slate-900 bg-white"
          }`}
        >
          💡 High-Score Pro-Tips
        </button>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleToggleAllSolutions}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-300/80 text-slate-800 font-bold text-xs font-mono hover:bg-slate-50 transition-all cursor-pointer shadow-2xs"
        >
          {showAllSolutions ? (
            <EyeOff className="w-3.5 h-3.5 text-rose-600" />
          ) : (
            <Eye className="w-3.5 h-3.5 text-indigo-600" />
          )}
          <span>{showAllSolutions ? "Hide Solutions (Practice Mode)" : "Reveal All Solutions & Marking"}</span>
        </button>
      </div>
    </div>
  );
};
