import React from "react";
import { BookOpen, CheckCircle2 } from "lucide-react";

interface MotherQuestionsChapterNavProps {
  chapters: string[];
  selectedChapter: string;
  onSelectChapter: (ch: string) => void;
  totalCount: number;
  filteredCount: number;
  masteredCount: number;
}

export const MotherQuestionsChapterNav: React.FC<MotherQuestionsChapterNavProps> = ({
  chapters,
  selectedChapter,
  onSelectChapter,
  totalCount,
  filteredCount,
  masteredCount,
}) => {
  const percentMastered = totalCount > 0 ? Math.round((masteredCount / totalCount) * 100) : 0;

  return (
    <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
      {/* Chapter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-1.5 text-xs text-slate-400 mr-1 font-medium">
          <BookOpen className="w-3.5 h-3.5 text-purple-400" />
          <span>Chapter:</span>
        </div>

        {/* All Pill */}
        <button
          onClick={() => onSelectChapter("all")}
          className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
            selectedChapter === "all"
              ? "bg-purple-600 text-white shadow-sm"
              : "bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700/60"
          }`}
        >
          All Chapters ({totalCount})
        </button>

        {/* Chapter Pills */}
        {chapters.map((ch) => (
          <button
            key={ch}
            onClick={() => onSelectChapter(ch)}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
              selectedChapter === ch
                ? "bg-purple-500/20 text-purple-200 border border-purple-500/50"
                : "bg-slate-800/80 hover:bg-slate-700 text-slate-400 border border-slate-700/50"
            }`}
          >
            {ch}
          </button>
        ))}
      </div>

      {/* Mastery Progress Indicator */}
      <div className="flex items-center gap-3 shrink-0 self-end md:self-auto">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{masteredCount}/{totalCount} Mastered</span>
        </div>
        <div className="w-24 h-2 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
          <div
            className="h-full bg-emerald-500 transition-all duration-300 rounded-full"
            style={{ width: `${percentMastered}%` }}
          />
        </div>
        <span className="text-[11px] font-bold text-slate-400">{percentMastered}%</span>
      </div>
    </div>
  );
};
