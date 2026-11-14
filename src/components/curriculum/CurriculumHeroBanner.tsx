/**
 * CurriculumHeroBanner.tsx
 * Displays the high-level syllabus coverage radar and 4-metric bento grid.
 */
import React from "react";
import { Compass, Target, Award, AlertTriangle, CheckCircle2 } from "lucide-react";
import { BoardType, ComputedCurriculum } from "./curriculumTypes";

interface CurriculumHeroBannerProps {
  selectedBoard: BoardType;
  selectedGrade: number;
  computedCurriculum: ComputedCurriculum;
  isEng: boolean;
}

export const CurriculumHeroBanner: React.FC<CurriculumHeroBannerProps> = ({
  selectedBoard,
  selectedGrade,
  computedCurriculum,
  isEng,
}) => {
  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 text-slate-900 shadow-xs relative overflow-hidden space-y-4 text-left">
      {/* Top Info Header - Unboxed Typographic Hierarchy */}
      <div className="space-y-1">
        <div className="flex items-center gap-2 flex-wrap text-xs text-slate-500 font-medium">
          <span className="flex items-center gap-1.5 font-bold text-[#796AEF]">
            <Compass className="w-3.5 h-3.5" />
            <span>Syllabus Radar</span>
          </span>
          <span aria-hidden="true">·</span>
          <span>{selectedBoard} Blueprint</span>
          <span aria-hidden="true">·</span>
          <span>{selectedGrade === 0 ? "All Classes" : `Class ${selectedGrade}`}</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight font-sans">
              Syllabus Coverage, Marks Lock &amp; Blindspots
            </h3>
            <p className="text-xs text-slate-500 font-medium leading-relaxed max-w-2xl mt-0.5">
              {isEng
                ? "Track untouched theorems, formulas, and chapters to maximize your board exam score."
                : "बोर्ड परीक्षा में 100% स्कोर के लिए अनछुए प्रमेय, सूत्र और चैप्टर्स ट्रैक करें।"}
            </p>
          </div>
          {computedCurriculum.isRealTelemetry ? (
            <span className="inline-flex items-center gap-1.5 text-[10.5px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200/90 shadow-2xs shrink-0 self-start sm:self-auto">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              {isEng
                ? `Live Telemetry • ${computedCurriculum.totalQuizQuestionsAnalyzed || 0} Questions`
                : `लाइव टेलीमेट्री • ${computedCurriculum.totalQuizQuestionsAnalyzed || 0} प्रश्न`}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-[10.5px] font-mono font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg border border-slate-200 shadow-2xs shrink-0 self-start sm:self-auto">
              {isEng ? "📊 Standard Board Blueprint" : "📊 मानक बोर्ड ब्लूप्रिंट"}
            </span>
          )}
        </div>
      </div>

      {/* 4 Metric Bento Cards - Grid 2x2 on Mobile, 4x1 on Desktop */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 pt-2 border-t border-slate-100">
        {/* Syllabus Done */}
        <div className="bg-slate-50/70 border border-slate-200/70 rounded-xl p-3 text-left space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-slate-500">
              Syllabus Done
            </span>
            <Target className="w-3.5 h-3.5 text-[#796AEF]" />
          </div>
          <div className="text-2xl font-bold text-[#796AEF] font-sans tracking-tight">
            {computedCurriculum.overallSyllabusPercent}%
          </div>
          <span className="text-[11px] text-slate-500 font-medium block">
            {isEng ? "Overall Coverage" : "पाठ्यक्रम पूर्ण"}
          </span>
        </div>

        {/* Board Marks */}
        <div className="bg-emerald-50/40 border border-emerald-200/60 rounded-xl p-3 text-left space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-emerald-700">
              Board Marks
            </span>
            <Award className="w-3.5 h-3.5 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold text-emerald-700 font-sans tracking-tight">
            {computedCurriculum.lockedCurriculumMarks}{" "}
            <span className="text-xs font-normal text-emerald-600/80">
              / {computedCurriculum.totalCurriculumMarks}
            </span>
          </div>
          <span className="text-[11px] text-emerald-700 font-medium block">
            {isEng ? "Marks Locked" : "सुरक्षित अंक"}
          </span>
        </div>

        {/* Blindspots */}
        <div className="bg-rose-50/40 border border-rose-200/60 rounded-xl p-3 text-left space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-rose-600">
              Blindspots
            </span>
            <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
          </div>
          <div className="text-2xl font-bold text-rose-600 font-sans tracking-tight">
            {computedCurriculum.blindspotCount}
          </div>
          <span className="text-[11px] text-rose-600 font-medium block">
            {isEng ? "Untouched Topics" : "छूटे विषय"}
          </span>
        </div>

        {/* Mastered */}
        <div className="bg-amber-50/40 border border-amber-200/60 rounded-xl p-3 text-left space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-amber-700">
              Mastered
            </span>
            <CheckCircle2 className="w-3.5 h-3.5 text-amber-600" />
          </div>
          <div className="text-2xl font-bold text-amber-700 font-sans tracking-tight">
            {computedCurriculum.masteredCount}
          </div>
          <span className="text-[11px] text-amber-700 font-medium block">
            {isEng ? "Exam Ready" : "पक्का तैयार"}
          </span>
        </div>
      </div>
    </div>
  );
};
