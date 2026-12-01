/**
 * QuizSubjectSelector.tsx
 * Dedicated Step 1 Subject & Syllabus Selection Screen
 * Mobile-first touch cards (>= 48px), clean brand styling (#796AEF), strict < 180 LOC.
 */
import React from "react";
import { Sparkles, GraduationCap, CheckCircle2 } from "lucide-react";

interface QuizSubjectSelectorProps {
  selectedSubject: string;
  setSelectedSubject: (subj: string) => void;
  grade: string;
  totalTopics: number;
  selectedCount: number;
  onContinue?: () => void;
}

interface SubjectMeta {
  name: string;
  icon: string;
  desc: string;
  tag: string;
}

const SUBJECT_LIST: SubjectMeta[] = [
  { name: "Science", icon: "🔬", desc: "Physics, Chem & Bio Combined", tag: "Core STEM" },
  { name: "Physics", icon: "⚡", desc: "Optics, Motion, Electricity & Energy", tag: "Concepts & Laws" },
  { name: "Chemistry", icon: "🧪", desc: "Reactions, Acids, Metals & Compounds", tag: "Formulae & Labs" },
  { name: "Biology", icon: "🧬", desc: "Life Processes, Genetics & Systems", tag: "Theory & Diagrams" },
  { name: "Mathematics", icon: "📐", desc: "Algebra, Trigonometry & Geometry", tag: "Numerical Drill" },
  { name: "General", icon: "📚", desc: "Comprehensive Aptitude & Review", tag: "All-Round" },
];

export const QuizSubjectSelector: React.FC<QuizSubjectSelectorProps> = ({
  selectedSubject,
  setSelectedSubject,
  grade,
  totalTopics,
  selectedCount,
  onContinue,
}) => {
  return (
    <div className="space-y-3.5 text-left select-none">
      {/* 1. Step Header & Context Card */}
      <div className="bg-white p-3 sm:p-4 rounded-2xl border border-slate-200/80 shadow-2xs space-y-1.5 sm:space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-[#796AEF] shrink-0">
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#796AEF]" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#796AEF] block">
                Step 1 of 3 · Subject Choice
              </span>
              <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 tracking-tight truncate">
                Select Your Target Subject
              </h4>
            </div>
          </div>

          {/* Grade Badge */}
          <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-700 text-[10.5px] sm:text-[11px] font-bold shrink-0">
            <GraduationCap className="w-3.5 h-3.5 text-[#796AEF]" />
            <span>{grade || "Class 10"}</span>
          </div>
        </div>

        <p className="text-[11px] sm:text-xs text-slate-500 font-medium leading-relaxed">
          Choose which subject syllabus you want to test. In Step 2, you can select specific topics or formulas.
        </p>
      </div>

      {/* 2. Interactive Subject Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5">
        {SUBJECT_LIST.map((subj) => {
          const isSelected = selectedSubject.toLowerCase() === subj.name.toLowerCase();

          return (
            <button
              key={subj.name}
              type="button"
              onClick={() => {
                setSelectedSubject(subj.name);
              }}
              className={`min-h-[60px] sm:min-h-[64px] p-3 sm:p-3.5 rounded-2xl border text-left transition-all duration-150 cursor-pointer active:scale-[0.98] flex items-center justify-between gap-2.5 sm:gap-3 ${
                isSelected
                  ? "border-[#796AEF] bg-indigo-50/70 shadow-xs ring-1 ring-[#796AEF]/30"
                  : "border-slate-200/80 bg-white hover:bg-slate-50/80 text-slate-800 shadow-2xs"
              }`}
            >
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                {/* Icon Container */}
                <div
                  className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center text-base sm:text-lg shrink-0 transition-colors ${
                    isSelected ? "bg-white shadow-xs" : "bg-slate-100"
                  }`}
                >
                  <span>{subj.icon}</span>
                </div>

                {/* Subject Details */}
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <h5 className={`text-xs sm:text-[13.5px] font-extrabold truncate ${isSelected ? "text-[#796AEF]" : "text-slate-900"}`}>
                      {subj.name}
                    </h5>
                    <span className="text-[9px] sm:text-[9.5px] font-mono font-semibold text-slate-400 bg-slate-100 px-1.5 py-0.2 rounded">
                      {subj.tag}
                    </span>
                  </div>
                  <p className="text-[10.5px] sm:text-[11px] text-slate-500 font-medium truncate mt-0.5">
                    {subj.desc}
                  </p>
                </div>
              </div>

              {/* Selection Checkmark */}
              <div className="shrink-0">
                {isSelected ? (
                  <CheckCircle2 className="w-5 h-5 text-[#796AEF] fill-indigo-100" />
                ) : (
                  <div className="w-4 h-4 rounded-full border-2 border-slate-300" />
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* 3. Syllabus Status Summary */}
      <div className="bg-slate-50 border border-slate-200/70 rounded-xl px-3 py-2 flex items-center justify-between text-[10.5px] sm:text-[11px] font-mono text-slate-600">
        <span>Selected: <strong className="text-[#796AEF]">{selectedSubject}</strong></span>
        <span>{totalTopics} Topics Available</span>
      </div>
    </div>
  );
};

export default QuizSubjectSelector;
