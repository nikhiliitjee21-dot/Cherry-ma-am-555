/**
 * PopularTemplatesDeck.tsx
 * Interactive category explorer and search deck for Popular Physics Numerical Simulation Templates.
 * Sourced from HC Verma, Irodov, NCERT, JEE Main & NEET.
 * Strict < 230 LOC.
 */
import React, { useState, useMemo } from "react";
import { Search, Sparkles, BookOpen, ChevronRight, X } from "lucide-react";
import {
  POPULAR_NUMERICAL_TEMPLATES,
  POPULAR_TEMPLATE_CATEGORIES,
  PopularNumericalTemplate,
  PhysicsTemplateCategory,
} from "./popularTemplatesData";
import { filterTemplatesByGrade, formatStandardGrade } from "../gradeFilterHelper";

interface PopularTemplatesDeckProps {
  studentGrade?: string;
  onSelectTemplate: (template: PopularNumericalTemplate) => void;
  isSolving?: boolean;
  selectedTemplateId?: string | null;
}

export const PopularTemplatesDeck: React.FC<PopularTemplatesDeckProps> = ({
  studentGrade = "Class 8",
  onSelectTemplate,
  isSolving = false,
  selectedTemplateId = null,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<PhysicsTemplateCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const displayGrade = formatStandardGrade(studentGrade);

  // Strict Grade Filter: Only templates matching the student's class standard are surfaced
  const gradeAllowedTemplates = useMemo(() => {
    return filterTemplatesByGrade(POPULAR_NUMERICAL_TEMPLATES, studentGrade);
  }, [studentGrade]);

  const filteredTemplates = useMemo(() => {
    return gradeAllowedTemplates.filter((tpl) => {
      const matchesCategory =
        selectedCategory === "all" || tpl.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        tpl.title.toLowerCase().includes(q) ||
        tpl.source.toLowerCase().includes(q) ||
        tpl.categoryLabel.toLowerCase().includes(q) ||
        tpl.problemText.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [gradeAllowedTemplates, selectedCategory, searchQuery]);

  const getDifficultyBadge = (diff: PopularNumericalTemplate["difficulty"]) => {
    if (diff === "JEE Advanced") {
      return "bg-rose-50 text-rose-700 border-rose-200/80";
    }
    if (diff === "JEE Main / NEET") {
      return "bg-indigo-50 text-[#796AEF] border-indigo-200/80";
    }
    return "bg-emerald-50 text-emerald-700 border-emerald-200/80";
  };

  return (
    <div className="w-full space-y-3 select-none text-left">
      {/* 1. Header with Count */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
          <BookOpen className="w-4 h-4 text-[#796AEF]" />
          <span>📚 {displayGrade} Physics Numerical Templates</span>
        </div>
        <span className="text-[10px] font-bold text-[#796AEF] bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-100 shrink-0">
          {gradeAllowedTemplates.length} Presets
        </span>
      </div>

      {/* 2. Compact Search Filter Bar */}
      <div className="relative">
        <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={`Search ${displayGrade} numericals, laws, formulas...`}
          className="w-full pl-8.5 pr-8 py-2 rounded-xl bg-white border border-slate-200 text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#796AEF] transition-all shadow-3xs"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* 3. Horizontal Category Pills Filter Strip */}
      <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-0.5">
        {POPULAR_TEMPLATE_CATEGORIES.map((cat) => {
          const count =
            cat.id === "all"
              ? gradeAllowedTemplates.length
              : gradeAllowedTemplates.filter((t) => t.category === cat.id).length;
          const isActive = selectedCategory === cat.id;

          // Hide empty categories for that grade standard
          if (count === 0 && cat.id !== "all") return null;

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold shrink-0 transition-all flex items-center gap-1.5 cursor-pointer active:scale-95 ${
                isActive
                  ? "bg-[#796AEF] text-white shadow-xs"
                  : "bg-white text-slate-600 border border-slate-200/90 hover:bg-slate-50"
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
              <span
                className={`text-[9.5px] px-1.5 py-0.2 rounded-full font-mono ${
                  isActive ? "bg-white/20 text-white" : "bg-slate-100 text-slate-500"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* 4. Filtered Templates Cards Deck */}
      <div className="space-y-2.5">
        {filteredTemplates.length === 0 ? (
          <div className="p-6 text-center bg-white rounded-2xl border border-slate-200/80 space-y-1">
            <p className="text-xs font-semibold text-slate-600">No matching templates found</p>
            <p className="text-[10.5px] text-slate-400">
              Try searching a different term or select &quot;All Topics&quot;.
            </p>
          </div>
        ) : (
          filteredTemplates.map((tpl) => {
            const isSelected = selectedTemplateId === tpl.id;
            return (
              <div
                key={tpl.id}
                onClick={() => !isSolving && onSelectTemplate(tpl)}
                className={`w-full p-3 sm:p-3.5 rounded-2xl border transition-all text-left group cursor-pointer shadow-3xs active:scale-[0.99] space-y-2 ${
                  isSelected
                    ? "bg-indigo-50/60 border-[#796AEF] ring-1 ring-[#796AEF]"
                    : "bg-white border-slate-200/90 hover:border-[#796AEF]/60 hover:bg-slate-50/60"
                } ${isSolving ? "opacity-60 pointer-events-none" : ""}`}
              >
                {/* Top Row: Title + Source + Difficulty Badge */}
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-slate-900 group-hover:text-[#796AEF] transition-colors leading-snug">
                      {tpl.title}
                    </h4>
                    <div className="flex items-center gap-1.5 flex-wrap mt-0.5">
                      <span className="text-[10px] font-semibold text-slate-500">
                        {tpl.source}
                      </span>
                      <span className="text-[10px] text-slate-300">•</span>
                      <span className="text-[10px] font-medium text-slate-500">
                        {tpl.categoryLabel}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`px-2 py-0.5 rounded-md text-[9px] font-bold border shrink-0 ${getDifficultyBadge(
                      tpl.difficulty
                    )}`}
                  >
                    {tpl.difficulty}
                  </span>
                </div>

                {/* Problem Statement Snippet */}
                <p className="text-[11px] text-slate-600 line-clamp-2 leading-relaxed">
                  {tpl.problemText}
                </p>

                {/* Given Variables Tags */}
                <div className="flex items-center gap-1.5 flex-wrap">
                  {Object.entries(tpl.givenParameters).map(([k, v], gIdx) => (
                    <span
                      key={`${tpl.id}-param-${k}-${gIdx}`}
                      className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 text-[9.5px] font-mono font-medium border border-slate-200/60"
                    >
                      {k} = {v}
                    </span>
                  ))}
                </div>

                {/* Bottom Row: Key Formula + 1-Tap Simulate Button */}
                <div className="pt-1.5 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div className="min-w-0 flex items-center gap-1 text-[10px] font-mono text-indigo-700 bg-indigo-50/80 px-2 py-0.5 rounded-md border border-indigo-100/80 truncate">
                    <span className="font-sans font-semibold text-[9px] text-[#796AEF]">
                      Eq:
                    </span>
                    <span className="truncate">{tpl.keyFormula}</span>
                  </div>

                  <button
                    type="button"
                    disabled={isSolving}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#796AEF] hover:bg-[#6858e0] text-white text-[10.5px] font-bold shadow-3xs transition-all shrink-0 cursor-pointer active:scale-95"
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>Auto-Simulate</span>
                    <ChevronRight className="w-3 h-3 -mr-0.5" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default PopularTemplatesDeck;
