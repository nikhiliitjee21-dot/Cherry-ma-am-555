/**
 * CurriculumBlindspotTracker.tsx
 * Modular orchestrator for Syllabus Radar, official board blueprints, marks locking, and blindspot tracking.
 * Domain: Student Study Tools
 */
import React from "react";
import { Compass } from "lucide-react";
import { CurriculumBlindspotTrackerProps } from "../../../components/curriculum/curriculumTypes";
import { useCurriculumBlindspot } from "../../../components/curriculum/useCurriculumBlindspot";
import { CurriculumHeroBanner } from "../../../components/curriculum/CurriculumHeroBanner";
import { TopYieldBlindspotAlert } from "../../../components/curriculum/TopYieldBlindspotAlert";
import { CurriculumFiltersBar } from "../../../components/curriculum/CurriculumFiltersBar";
import { ChapterAccordionItem } from "../../../components/curriculum/ChapterAccordionItem";
import { CurriculumMotivationFooter } from "../../../components/curriculum/CurriculumMotivationFooter";

export type { CurriculumBlindspotTrackerProps };

export const CurriculumBlindspotTracker: React.FC<CurriculumBlindspotTrackerProps> = ({
  studentGrade = 12,
  pastSessions = [],
  quizAttempts = [],
  snapshots = [],
  mediumOfLearning,
  isEnglish,
  onDiscussWithCherry,
  onEnterClassroom,
}) => {
  const isEng = isEnglish ?? (mediumOfLearning === "English");

  const {
    selectedBoard,
    setSelectedBoard,
    selectedGrade,
    setSelectedGrade,
    selectedSubject,
    setSelectedSubject,
    selectedStatusFilter,
    setSelectedStatusFilter,
    searchQuery,
    setSearchQuery,
    expandedChapterIds,
    toggleChapter,
    computedCurriculum,
    topYieldBlindspot,
  } = useCurriculumBlindspot({
    studentGrade,
    pastSessions,
    quizAttempts,
    snapshots,
  });

  return (
    <div className="space-y-4 sm:space-y-5 animate-fade-in text-left w-full max-w-full overflow-hidden">
      {/* High-level syllabus coverage radar & 4-metric bento cards */}
      <CurriculumHeroBanner
        selectedBoard={selectedBoard}
        selectedGrade={selectedGrade}
        computedCurriculum={computedCurriculum}
        isEng={isEng}
      />

      {/* Recommended Sprint: Highest Yield Blindspot Alert */}
      {topYieldBlindspot && (
        <TopYieldBlindspotAlert
          topYieldBlindspot={topYieldBlindspot}
          isEng={isEng}
          onDiscussWithCherry={onDiscussWithCherry}
          onEnterClassroom={onEnterClassroom}
        />
      )}

      {/* Filter & Control Bar */}
      <CurriculumFiltersBar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedBoard={selectedBoard}
        setSelectedBoard={setSelectedBoard}
        selectedGrade={selectedGrade}
        setSelectedGrade={setSelectedGrade}
        selectedSubject={selectedSubject}
        setSelectedSubject={setSelectedSubject}
        selectedStatusFilter={selectedStatusFilter}
        setSelectedStatusFilter={setSelectedStatusFilter}
        computedCurriculum={computedCurriculum}
        isEng={isEng}
      />

      {/* Chapters & Subtopics Interactive Tree */}
      <div className="space-y-4">
        {computedCurriculum.chapters.length > 0 ? (
          computedCurriculum.chapters.map((ch) => (
            <ChapterAccordionItem
              key={ch.id}
              chapter={ch}
              isExpanded={expandedChapterIds[ch.id] ?? false}
              onToggle={() => toggleChapter(ch.id)}
              isEng={isEng}
              onDiscussWithCherry={onDiscussWithCherry}
              onEnterClassroom={onEnterClassroom}
            />
          ))
        ) : (
          <div className="p-8 text-center bg-white rounded-2xl border border-dashed border-slate-200/80 space-y-3">
            <Compass className="w-8 h-8 text-slate-300 mx-auto" />
            <div className="space-y-1">
              <h4 className="text-xs font-bold text-slate-700">
                {isEng
                  ? "No chapters found for this filter"
                  : "चयनित फ़िल्टर के लिए कोई अध्याय नहीं मिला"}
              </h4>
              <p className="text-[11px] text-slate-400 font-mono">
                {isEng
                  ? "Try resetting filters or adjusting search terms."
                  : "फ़िल्टर रीसेट करें या सर्च टर्म बदलें।"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedSubject("all");
                setSelectedStatusFilter("all");
              }}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-mono font-bold border border-slate-200/80 transition-all cursor-pointer shadow-2xs"
            >
              {isEng ? "Reset Filters" : "फ़िल्टर रीसेट करें"}
            </button>
          </div>
        )}
      </div>

      {/* Why Curriculum & Blindspot Mapping Matters */}
      <CurriculumMotivationFooter isEng={isEng} />
    </div>
  );
};

export default CurriculumBlindspotTracker;
