/**
 * QuizTopicSourceToggle.tsx
 * Clean segmented control to switch between Classroom Syllabus and Chapter Upload
 * Mobile-first touch targets >= 44px, strict < 75 LOC.
 */
import React from "react";
import { BookOpen, UploadCloud, Check } from "lucide-react";

export type QuizTopicSource = "syllabus" | "upload";

interface QuizTopicSourceToggleProps {
  topicSource: QuizTopicSource;
  onSourceChange: (source: QuizTopicSource) => void;
  hasCustomUpload?: boolean;
}

export const QuizTopicSourceToggle: React.FC<QuizTopicSourceToggleProps> = ({
  topicSource,
  onSourceChange,
  hasCustomUpload = false,
}) => {
  return (
    <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-2xl border border-slate-200/80 select-none">
      <button
        type="button"
        onClick={() => onSourceChange("syllabus")}
        className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-[0.99] ${
          topicSource === "syllabus"
            ? "bg-white text-slate-900 shadow-xs ring-1 ring-slate-200/80 font-black"
            : "text-slate-600 hover:text-slate-900"
        }`}
      >
        <BookOpen className={`w-3.5 h-3.5 ${topicSource === "syllabus" ? "text-[#796AEF]" : "text-slate-400"}`} />
        <span>Class Syllabus</span>
      </button>

      <button
        type="button"
        onClick={() => onSourceChange("upload")}
        className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-[0.99] relative ${
          topicSource === "upload"
            ? "bg-[#796AEF] text-white shadow-xs font-black"
            : "text-slate-600 hover:text-slate-900"
        }`}
      >
        <UploadCloud className="w-3.5 h-3.5" />
        <span>Upload Chapter / Notes</span>
        {hasCustomUpload && (
          <span className="w-2 h-2 rounded-full bg-emerald-400 absolute top-2 right-2 ring-2 ring-white" />
        )}
      </button>
    </div>
  );
};

export default QuizTopicSourceToggle;
