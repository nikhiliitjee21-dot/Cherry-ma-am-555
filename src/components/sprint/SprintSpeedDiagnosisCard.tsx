/**
 * SprintSpeedDiagnosisCard.tsx
 * Post-submission speed analysis, 10-second mental shortcuts, and speed trap deconstruction.
 */
import React from "react";
import { CheckCircle2, XCircle, Timer, Sparkles, Zap, ShieldAlert } from "lucide-react";
import { ExamPacingProfile, SpeedQuestion } from "./sprintTypes";

interface SprintSpeedDiagnosisCardProps {
  isEng: boolean;
  activeQuestion: SpeedQuestion;
  activeProfile: ExamPacingProfile;
  selectedOptionIndex: number | null;
  elapsedSeconds: number;
  onDiscussWithCherry?: (params: {
    topic: string;
    subject: string;
    conceptTested?: string;
    hint?: string;
    question?: string;
  }) => void;
  onEnterClassroom?: () => void;
}

export const SprintSpeedDiagnosisCard: React.FC<SprintSpeedDiagnosisCardProps> = ({
  isEng,
  activeQuestion,
  activeProfile,
  selectedOptionIndex,
  elapsedSeconds,
  onDiscussWithCherry,
  onEnterClassroom,
}) => {
  const isCorrect = selectedOptionIndex === activeQuestion.correctIndex;
  const isWithinPace = elapsedSeconds <= activeQuestion.idealSeconds;

  return (
    <div className="p-3.5 sm:p-4 rounded-xl border space-y-3.5 animate-scale-up bg-slate-50/80 border-slate-200/80 text-left">
      {/* Speed Pacing Feedback Badge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3 border-b border-slate-200/70">
        <div className="flex flex-wrap items-center gap-2">
          {isCorrect ? (
            <span className="text-xs font-mono font-bold text-emerald-800 bg-emerald-100/80 border border-emerald-300 px-2.5 py-1 rounded-lg flex items-center gap-1.5 shadow-2xs">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
              <span>{isEng ? "Correct" : "सटीक"}</span>
            </span>
          ) : (
            <span className="text-xs font-mono font-bold text-rose-800 bg-rose-100/80 border border-rose-300 px-2.5 py-1 rounded-lg flex items-center gap-1.5 shadow-2xs">
              <XCircle className="w-3.5 h-3.5 text-rose-700" />
              <span>{isEng ? "Incorrect" : "गलत"}</span>
            </span>
          )}

          <span
            className={`text-xs font-mono font-bold px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-2xs ${
              isWithinPace
                ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                : "bg-rose-50 text-rose-800 border border-rose-200"
            }`}
          >
            <Timer className="w-3.5 h-3.5" />
            <span>
              {isEng
                ? `Pace: ${elapsedSeconds}s (Target: ${activeQuestion.idealSeconds}s)`
                : `समय: ${elapsedSeconds}s (लक्ष्य: ${activeQuestion.idealSeconds}s)`}
            </span>
          </span>
        </div>

        {/* Discuss With Cherry Button */}
        <button
          type="button"
          onClick={() => {
            if (onDiscussWithCherry) {
              onDiscussWithCherry({
                topic: activeQuestion.topic,
                subject: activeProfile.subject,
                conceptTested: activeQuestion.topic,
                hint:
                  !isEng && activeQuestion.hindiShortcutTip
                    ? activeQuestion.hindiShortcutTip
                    : activeQuestion.shortcutTip,
                question: `Cherry Ma'am, please demonstrate the 10-second mental shortcut on the chalkboard for this question: "${activeQuestion.questionText}"!`,
              });
            } else if (onEnterClassroom) {
              onEnterClassroom();
            }
          }}
          className="min-h-[44px] w-full sm:w-auto px-4 py-2 rounded-xl bg-[#796AEF] hover:bg-indigo-700 text-white font-mono text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs active:scale-95"
        >
          <Sparkles className="w-3.5 h-3.5 text-white" />
          <span>{isEng ? "Learn Shortcut on Chalkboard 🚀" : "ब्लैकबोर्ड पर शॉर्टकट सीखें 🚀"}</span>
        </button>
      </div>

      {/* The 10-Second Mental Shortcut Box */}
      <div className="p-3 bg-amber-50/80 border border-amber-200/80 rounded-xl space-y-1 text-left">
        <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-amber-900 flex items-center gap-1">
          <Zap className="w-3.5 h-3.5 text-amber-700" />
          <span>{isEng ? "10-Second Shortcut:" : "10-सेकंड शॉर्टकट:"}</span>
        </span>
        <p className="text-xs font-semibold text-amber-950 leading-relaxed">
          {!isEng && activeQuestion.hindiShortcutTip ? activeQuestion.hindiShortcutTip : activeQuestion.shortcutTip}
        </p>
        {!isEng && activeQuestion.hindiShortcutTip && (
          <p className="text-[11px] text-amber-900 font-medium font-sans">EN: {activeQuestion.shortcutTip}</p>
        )}
      </div>

      {/* The Time-Stealing Speed Trap Callout */}
      <div className="p-3 bg-rose-50/80 border border-rose-200/80 rounded-xl space-y-1 text-left">
        <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-rose-900 flex items-center gap-1">
          <ShieldAlert className="w-3.5 h-3.5 text-rose-700" />
          <span>{isEng ? "Time-Stealing Trap:" : "समय चुराने वाला ट्रैप:"}</span>
        </span>
        <p className="text-xs text-rose-900 font-medium leading-relaxed">
          {!isEng && activeQuestion.hindiSpeedTrap ? activeQuestion.hindiSpeedTrap : activeQuestion.speedTrap}
        </p>
      </div>

      {/* Complete Detailed Derivation */}
      <div className="p-3 bg-white border border-slate-200/80 rounded-xl space-y-1 text-left">
        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 block">
          {isEng ? "Step-by-Step Derivation:" : "चरणबद्ध हल:"}
        </span>
        <p className="text-xs text-slate-700 font-sans leading-relaxed">
          {!isEng && activeQuestion.hindiExplanation ? activeQuestion.hindiExplanation : activeQuestion.explanation}
        </p>
      </div>
    </div>
  );
};
