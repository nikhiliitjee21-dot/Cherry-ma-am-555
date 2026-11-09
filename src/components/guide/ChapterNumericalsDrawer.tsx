import React, { useState } from "react";
import { X, BookOpen, Search, ArrowRight, Sparkles, FileText, CheckCircle2 } from "lucide-react";
import { CHAPTER_NUMERICALS_DATA, ChapterNumericalItem } from "./chapterNumericalsData";

interface ChapterNumericalsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeSubject?: string;
  activeDocumentName?: string;
  onSelectProblem: (problemText: string) => void;
}

export const ChapterNumericalsDrawer: React.FC<ChapterNumericalsDrawerProps> = ({
  isOpen,
  onClose,
  activeSubject = "Physics",
  activeDocumentName,
  onSelectProblem,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  if (!isOpen) return null;

  const normalizedSubject = (activeSubject || "Physics").toLowerCase();
  const filteredList = CHAPTER_NUMERICALS_DATA.filter((item) => {
    const itemSub = item.subject.toLowerCase();
    const matchesSubject =
      selectedCategory === "All"
        ? itemSub.includes(normalizedSubject) || (normalizedSubject.includes("math") && itemSub === "mathematics")
        : item.chapter === selectedCategory;

    if (!matchesSubject && selectedCategory === "All") {
      // Also match if user searched across subjects
      if (!searchQuery) return false;
    }

    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase();
    return (
      item.title.toLowerCase().includes(query) ||
      item.problemText.toLowerCase().includes(query) ||
      item.chapter.toLowerCase().includes(query)
    );
  });

  // Extract unique chapters
  const subjectChapters = Array.from(
    new Set(
      CHAPTER_NUMERICALS_DATA.filter((i) =>
        i.subject.toLowerCase().includes(normalizedSubject)
      ).map((i) => i.chapter)
    )
  );

  return (
    <div className="fixed inset-0 z-[9999999] bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-hidden font-sans">
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200/90 overflow-hidden flex flex-col max-h-[88vh] text-slate-800 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-700 via-[#796AEF] to-indigo-600 px-4 py-3.5 text-white flex items-center justify-between shrink-0 shadow-sm">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center text-base border border-white/30 shrink-0">
              <BookOpen className="w-4 h-4 text-white" />
            </div>
            <div className="min-w-0 text-left">
              <h3 className="text-sm font-bold text-white truncate flex items-center gap-1.5">
                <span>Chapter Numericals & Exercises</span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-full bg-white/20 text-white font-semibold">
                  NCERT
                </span>
              </h3>
              <p className="text-[11px] text-indigo-100 truncate">
                {activeSubject} • Select a problem to start step-by-step guidance
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 hover:bg-white/20 rounded-full text-white transition-colors cursor-pointer shrink-0"
            title="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Uploaded Document Banner (if active) */}
        {activeDocumentName && (
          <div className="bg-indigo-50/80 border-b border-indigo-100 px-4 py-2.5 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <FileText className="w-4 h-4 text-[#796AEF] shrink-0" />
              <div className="min-w-0 text-left">
                <p className="text-xs font-bold text-slate-800 truncate">
                  Active Document: {activeDocumentName}
                </p>
                <p className="text-[10px] text-slate-500 font-sans">
                  Syllabus textbook loaded in desk
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                onSelectProblem(`Please deconstruct the numericals from my active uploaded document (${activeDocumentName}). Break down Given, To Find, and provide guidance.`);
                onClose();
              }}
              className="px-2.5 py-1 bg-[#796AEF] hover:bg-indigo-700 active:scale-95 text-white rounded-lg text-[11px] font-bold shrink-0 cursor-pointer flex items-center gap-1 shadow-2xs transition-all"
            >
              <span>Guide Document</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        )}

        {/* Search & Filter Bar */}
        <div className="p-3 border-b border-slate-200/90 bg-slate-50/70 space-y-2 shrink-0">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search numerical by topic, formula, or concept..."
              className="w-full pl-8 pr-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs placeholder:text-slate-400 focus:outline-none focus:border-[#796AEF] transition-all"
            />
          </div>

          {/* Chapter Filter Pills */}
          {subjectChapters.length > 0 && (
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar text-xs">
              <button
                type="button"
                onClick={() => setSelectedCategory("All")}
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium shrink-0 cursor-pointer transition-colors ${
                  selectedCategory === "All"
                    ? "bg-[#796AEF] text-white font-bold"
                    : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                }`}
              >
                All Chapters
              </button>
              {subjectChapters.map((ch) => (
                <button
                  key={ch}
                  type="button"
                  onClick={() => setSelectedCategory(ch)}
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium shrink-0 cursor-pointer transition-colors truncate max-w-[180px] ${
                    selectedCategory === ch
                      ? "bg-[#796AEF] text-white font-bold"
                      : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                  }`}
                  title={ch}
                >
                  {ch}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Numericals List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2.5 bg-slate-50/50">
          {filteredList.length === 0 ? (
            <div className="text-center py-10 space-y-2">
              <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-400 mx-auto flex items-center justify-center text-lg">
                🔍
              </div>
              <p className="text-xs font-semibold text-slate-600">No numericals found matching your search</p>
              <p className="text-[11px] text-slate-400">Try searching with a different keyword or chapter name.</p>
            </div>
          ) : (
            filteredList.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-3.5 border border-slate-200/90 shadow-2xs hover:shadow-sm hover:border-indigo-200 transition-all text-left space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono font-bold text-indigo-600 uppercase tracking-wide block truncate">
                      {item.chapter}
                    </span>
                    <h4 className="text-xs font-bold text-slate-900 mt-0.5 line-clamp-1">
                      {item.title}
                    </h4>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold font-mono shrink-0 border ${
                      item.difficulty === "Exam-Favorite"
                        ? "bg-rose-50 text-rose-700 border-rose-200"
                        : item.difficulty === "Medium"
                        ? "bg-amber-50 text-amber-700 border-amber-200"
                        : "bg-emerald-50 text-emerald-700 border-emerald-200"
                    }`}
                  >
                    {item.difficulty}
                  </span>
                </div>

                <p className="text-xs text-slate-700 leading-relaxed font-sans bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  {item.problemText}
                </p>

                <div className="flex items-center justify-between gap-2 pt-1">
                  <span className="text-[10px] text-slate-500 font-mono truncate max-w-[65%]">
                    💡 {item.formulaHint}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectProblem(item.problemText);
                      onClose();
                    }}
                    className="px-3 py-1.5 bg-[#796AEF] hover:bg-indigo-700 active:scale-95 text-white rounded-xl text-xs font-bold shrink-0 cursor-pointer flex items-center gap-1 shadow-2xs transition-all"
                  >
                    <span>Guide Me</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
