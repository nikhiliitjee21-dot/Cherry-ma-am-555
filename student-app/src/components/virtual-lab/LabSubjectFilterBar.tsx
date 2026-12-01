import React from "react";
import { SlidersHorizontal, Trash2, Sparkles, CheckCircle2 } from "lucide-react";
import { LabSubject, LabExperiment } from "./labTypes";
import { isExperimentMatchingGrade, formatStandardGrade } from "./gradeFilterHelper";

interface LabSubjectFilterBarProps {
  studentGrade?: string;
  selectedSubject: LabSubject;
  onSelectSubject: (subj: LabSubject) => void;
  experiments: LabExperiment[];
  activeExpId: string;
  onSelectExperiment: (exp: LabExperiment) => void;
  onDeleteCustomExperiment?: (id: string) => void;
}

const BASE_FILTERS: { key: LabSubject; label: string; icon: string }[] = [
  { key: "all", label: "All", icon: "📚" },
  { key: "physics", label: "Physics", icon: "⚛️" },
  { key: "chemistry", label: "Chemistry", icon: "🧪" },
  { key: "biology", label: "Biology", icon: "🧬" },
  { key: "mathematics", label: "Maths", icon: "📐" },
];

export const LabSubjectFilterBar: React.FC<LabSubjectFilterBarProps> = ({
  studentGrade = "Class 8",
  selectedSubject,
  onSelectSubject,
  experiments,
  activeExpId,
  onSelectExperiment,
  onDeleteCustomExperiment,
}) => {
  const displayGrade = formatStandardGrade(studentGrade);
  const customCount = experiments.filter((e) => e.isCustomAISim).length;

  const subjectFilters = React.useMemo(() => {
    if (customCount > 0) {
      return [
        ...BASE_FILTERS,
        { key: "custom" as LabSubject, label: `My AI Labs (${customCount})`, icon: "✨" },
      ];
    }
    return BASE_FILTERS;
  }, [customCount]);

  // Strict Class Standard Isolation: Double-lock filter by studentGrade and subject
  const filteredExperiments = React.useMemo(() => {
    return experiments.filter((exp) => {
      if (!isExperimentMatchingGrade(exp, studentGrade)) return false;
      if (selectedSubject === "all") return true;
      if (selectedSubject === "custom") return Boolean(exp.isCustomAISim);
      return exp.subject.toLowerCase() === selectedSubject.toLowerCase();
    });
  }, [experiments, studentGrade, selectedSubject]);

  return (
    <div className="w-full space-y-2 select-none shrink-0">
      {/* Row 1: Grade Badge & Subject Filters Strip */}
      <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-0.5">
        {/* Strict Grade Badge */}
        <div
          title={`${displayGrade} NCERT Curriculum Standard Labs`}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 text-[#796AEF] border border-indigo-200/70 text-xs font-bold shrink-0 shadow-3xs"
        >
          <span>🎓</span>
          <span>{displayGrade}</span>
          <span className="text-[10px] text-[#796AEF] bg-white px-1.5 py-0.2 rounded-full border border-indigo-200 font-extrabold shadow-3xs">
            {filteredExperiments.length}
          </span>
        </div>

        {/* Subject Filter Chips */}
        {subjectFilters.map((f) => {
          const isActive = selectedSubject === f.key;
          return (
            <button
              key={f.key}
              type="button"
              onClick={() => onSelectSubject(f.key)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer flex items-center gap-1.5 shrink-0 active:scale-95 min-h-[34px] ${
                isActive
                  ? "bg-[#796AEF] text-white shadow-xs"
                  : "bg-white border border-slate-200/80 text-slate-700 hover:text-slate-900 hover:border-indigo-200 font-semibold shadow-3xs"
              }`}
            >
              <span>{f.icon}</span>
              <span>{f.label}</span>
            </button>
          );
        })}

        {/* Class Filter Locked Indicator */}
        <div
          title={`All experiments locked strictly to ${displayGrade} syllabus`}
          className="p-1.5 rounded-xl bg-white border border-slate-200/80 text-slate-400 shrink-0 shadow-3xs ml-auto flex items-center gap-1"
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-[#796AEF]" />
        </div>
      </div>

      {/* Row 2: Horizontal Preset & Custom Experiment Carousel */}
      <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-0.5 scroll-smooth">
        {filteredExperiments.length === 0 ? (
          <div className="py-2.5 px-3.5 text-xs text-slate-600 bg-white rounded-2xl border border-slate-200/90 shadow-3xs flex items-center justify-between gap-3 w-full">
            <div className="flex items-center gap-2 min-w-0">
              <Sparkles className="w-3.5 h-3.5 text-[#796AEF] shrink-0" />
              <span className="truncate">
                No {selectedSubject !== "all" ? selectedSubject : ""} labs for {displayGrade}
              </span>
            </div>
            {selectedSubject !== "all" && (
              <button
                type="button"
                onClick={() => onSelectSubject("all")}
                className="px-2.5 py-1 text-[11px] font-bold text-[#796AEF] bg-indigo-50 hover:bg-indigo-100 rounded-lg cursor-pointer transition-colors shrink-0"
              >
                Show All ({experiments.length})
              </button>
            )}
          </div>
        ) : (
          filteredExperiments.map((exp) => {
            const isActive = activeExpId === exp.id;
            const displayTitle = exp.title.includes(":") ? exp.title.split(":")[0] : exp.title;
            return (
              <div
                key={exp.id}
                className={`px-3 py-2 rounded-2xl text-xs font-bold transition-all duration-200 flex items-center gap-2 shrink-0 whitespace-nowrap min-h-[42px] ${
                  isActive
                    ? "bg-indigo-50 border-2 border-[#796AEF] text-[#796AEF] shadow-xs ring-2 ring-[#796AEF]/15"
                    : "bg-white border border-slate-200/80 text-slate-800 hover:border-indigo-200 hover:shadow-2xs font-semibold shadow-3xs"
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectExperiment(exp)}
                  className="flex items-center gap-1.5 cursor-pointer text-left"
                >
                  <span className="text-sm">{exp.icon}</span>
                  <span className="leading-snug">{displayTitle}</span>
                  {isActive && (
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#796AEF] shrink-0 ml-0.5" />
                  )}
                  {exp.isCustomAISim && (
                    <span className="px-1.5 py-0.2 rounded-md bg-[#EEF2FF] text-[#796AEF] border border-[#796AEF]/30 text-[9px] font-black">
                      AI
                    </span>
                  )}
                </button>

                {exp.isCustomAISim && onDeleteCustomExperiment && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteCustomExperiment(exp.id);
                    }}
                    className="p-1 text-slate-400 hover:text-red-500 transition-colors cursor-pointer rounded-md hover:bg-red-50"
                    title="Remove custom simulation"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default LabSubjectFilterBar;
