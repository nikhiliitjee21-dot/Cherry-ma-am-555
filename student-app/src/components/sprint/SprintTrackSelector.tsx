/**
 * SprintTrackSelector.tsx
 * Horizontal responsive grid to choose exam speed pacing track (Physics, Math, Chem, Bio).
 */
import React from "react";
import { Timer, Clock, ArrowRight } from "lucide-react";
import { ExamPacingProfile } from "./sprintTypes";
import { EXAM_PACING_DATA } from "./sprintData";

interface SprintTrackSelectorProps {
  isEng: boolean;
  selectedModuleId: string;
  handleSelectModule: (id: string) => void;
  activeProfile: ExamPacingProfile;
}

export const SprintTrackSelector: React.FC<SprintTrackSelectorProps> = ({
  isEng,
  selectedModuleId,
  handleSelectModule,
  activeProfile,
}) => {
  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 shadow-xs space-y-3 text-left">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
        <span className="text-xs font-mono font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
          <Timer className="w-3.5 h-3.5 text-[#796AEF]" />
          <span>{isEng ? "Speed Pacing Tracks" : "स्पीड पेसिंग ट्रैक्स"}</span>
        </span>
        <span className="text-[11px] font-mono text-[#796AEF] font-bold bg-indigo-50 px-2.5 py-0.5 rounded-md border border-indigo-200/70 self-start sm:self-auto">
          {isEng
            ? `Target Pace: ${activeProfile.targetSecondsPerQuestion}s / Q`
            : `लक्ष्य गति: ${activeProfile.targetSecondsPerQuestion}s / प्रश्न`}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {EXAM_PACING_DATA.map((mod) => {
          const isSelected = selectedModuleId === mod.id;
          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => handleSelectModule(mod.id)}
              className={`min-h-[104px] p-3.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-2.5 select-none ${
                isSelected
                  ? "bg-indigo-50/80 text-slate-900 border-[#796AEF] shadow-xs ring-2 ring-[#796AEF]/20"
                  : "bg-white hover:bg-slate-50 text-slate-800 border-slate-200/80 hover:border-indigo-300 shadow-2xs"
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-1.5">
                  <span
                    className={`text-[9.5px] font-mono font-bold px-2 py-0.5 rounded-md ${
                      isSelected
                        ? "bg-[#796AEF] text-white"
                        : "bg-slate-100 text-slate-700 border border-slate-200/70"
                    }`}
                  >
                    {mod.subject}
                  </span>
                  <span className="text-[10px] font-mono font-bold text-amber-700 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-amber-600" />
                    <span>{mod.targetSecondsPerQuestion}s pace</span>
                  </span>
                </div>

                <h4 className="text-xs sm:text-sm font-bold text-slate-900 line-clamp-1">
                  {!isEng && mod.hindiExamName ? mod.hindiExamName : mod.examName}
                </h4>

                <p className="text-[11px] font-medium text-slate-500 line-clamp-1">
                  {(isEng ? mod.description : mod.hindiDescription) || mod.description}
                </p>
              </div>

              <div className="flex items-center justify-between text-[10.5px] font-mono pt-1.5 border-t border-slate-100">
                <span className={isSelected ? "text-[#796AEF] font-bold" : "text-slate-500 font-medium"}>
                  {mod.questions.length} {isEng ? "Questions" : "प्रश्न"}
                </span>
                <span className={isSelected ? "text-[#796AEF] font-bold flex items-center gap-0.5" : "text-slate-400 font-medium flex items-center gap-0.5"}>
                  <span>{isEng ? "Select" : "चुनें"}</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
