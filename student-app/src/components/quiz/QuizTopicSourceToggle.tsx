/**
 * QuizTopicSourceToggle.tsx
 * Goal-Oriented Action Cards: Quick Chapter Drill, Scan Notes/Paper, and Study Plan Sync.
 * Mobile-first touch targets >= 44px, accessible and modular.
 */
import React from "react";
import { Zap, UploadCloud, Target, Sparkles } from "lucide-react";

export type QuizTopicSource = "syllabus" | "upload" | "planner";

interface QuizTopicSourceToggleProps {
  topicSource: QuizTopicSource;
  onSourceChange: (source: QuizTopicSource) => void;
  hasCustomUpload?: boolean;
  plannerTaskCount?: number;
}

export const QuizTopicSourceToggle: React.FC<QuizTopicSourceToggleProps> = ({
  topicSource,
  onSourceChange,
  hasCustomUpload = false,
  plannerTaskCount = 0,
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-1.5 bg-slate-100/90 rounded-2xl border border-slate-200/80 select-none">
      {/* 1. Quick Chapter Drill */}
      <button
        type="button"
        onClick={() => onSourceChange("syllabus")}
        className={`min-h-[52px] p-2.5 rounded-xl text-left transition-all flex items-center sm:flex-col sm:items-start justify-between sm:justify-center gap-1.5 cursor-pointer active:scale-[0.98] ${
          topicSource === "syllabus"
            ? "bg-white text-slate-900 shadow-sm ring-1 ring-slate-200/80"
            : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
        }`}
      >
        <div className="flex items-center gap-2">
          <div
            className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
              topicSource === "syllabus"
                ? "bg-[#796AEF] text-white"
                : "bg-slate-200/80 text-slate-600"
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
          </div>
          <div>
            <div className="text-xs font-black tracking-tight leading-tight flex items-center gap-1">
              <span>Quick Drill</span>
              {topicSource === "syllabus" && (
                <span className="w-1.5 h-1.5 rounded-full bg-[#796AEF]" />
              )}
            </div>
            <p className="text-[10px] text-slate-500 font-medium leading-tight">
              Curriculum & Chapter Chips
            </p>
          </div>
        </div>
      </button>

      {/* 2. Scan Notes / Exam Paper */}
      <button
        type="button"
        onClick={() => onSourceChange("upload")}
        className={`min-h-[52px] p-2.5 rounded-xl text-left transition-all flex items-center sm:flex-col sm:items-start justify-between sm:justify-center gap-1.5 cursor-pointer active:scale-[0.98] relative ${
          topicSource === "upload"
            ? "bg-white text-slate-900 shadow-sm ring-1 ring-slate-200/80"
            : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
        }`}
      >
        <div className="flex items-center gap-2">
          <div
            className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
              topicSource === "upload"
                ? "bg-[#796AEF] text-white"
                : "bg-slate-200/80 text-slate-600"
            }`}
          >
            <UploadCloud className="w-3.5 h-3.5" />
          </div>
          <div>
            <div className="text-xs font-black tracking-tight leading-tight flex items-center gap-1">
              <span>Scan Notes / Paper</span>
              {hasCustomUpload && (
                <span className="w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-white" />
              )}
            </div>
            <p className="text-[10px] text-slate-500 font-medium leading-tight">
              {hasCustomUpload ? "Notes Loaded 📖" : "Upload PDF or Class Notes"}
            </p>
          </div>
        </div>
      </button>

      {/* 3. Sync from Study Plan */}
      <button
        type="button"
        onClick={() => onSourceChange("planner")}
        className={`min-h-[52px] p-2.5 rounded-xl text-left transition-all flex items-center sm:flex-col sm:items-start justify-between sm:justify-center gap-1.5 cursor-pointer active:scale-[0.98] ${
          topicSource === "planner"
            ? "bg-white text-slate-900 shadow-sm ring-1 ring-slate-200/80"
            : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
        }`}
      >
        <div className="flex items-center gap-2">
          <div
            className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
              topicSource === "planner"
                ? "bg-amber-500 text-white"
                : "bg-slate-200/80 text-slate-600"
            }`}
          >
            <Target className="w-3.5 h-3.5" />
          </div>
          <div>
            <div className="text-xs font-black tracking-tight leading-tight flex items-center gap-1">
              <span>Sync Study Plan</span>
              {plannerTaskCount > 0 && (
                <span className="px-1.5 py-0.2 rounded-full bg-amber-100 text-amber-800 text-[9px] font-bold">
                  {plannerTaskCount}
                </span>
              )}
            </div>
            <p className="text-[10px] text-slate-500 font-medium leading-tight">
              Today's Revision Goals
            </p>
          </div>
        </div>
      </button>
    </div>
  );
};

export default QuizTopicSourceToggle;
