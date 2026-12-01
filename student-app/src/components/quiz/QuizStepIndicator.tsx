/**
 * QuizStepIndicator.tsx
 * Clean 3-step progressive wizard indicator (1. Subject -> 2. Topics -> 3. Parameters)
 * Mobile-first touch targets >= 44px, strict < 100 LOC.
 */
import React from "react";
import { Check } from "lucide-react";

export type QuizWizardStep = 1 | 2 | 3;

interface QuizStepIndicatorProps {
  currentStep: QuizWizardStep;
  onSelectStep: (step: QuizWizardStep) => void;
  canNavigateToStep: (step: QuizWizardStep) => boolean;
}

const STEPS: Array<{ id: QuizWizardStep; label: string }> = [
  { id: 1, label: "Subject" },
  { id: 2, label: "Topics" },
  { id: 3, label: "Settings" },
];

export const QuizStepIndicator: React.FC<QuizStepIndicatorProps> = ({
  currentStep,
  onSelectStep,
  canNavigateToStep,
}) => {
  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-1.5 sm:p-2.5 shadow-2xs select-none">
      <div className="grid grid-cols-3 gap-1 sm:gap-1.5 items-center">
        {STEPS.map((step) => {
          const isActive = currentStep === step.id;
          const isPassed = currentStep > step.id;
          const isClickable = canNavigateToStep(step.id);

          return (
            <button
              key={step.id}
              type="button"
              disabled={!isClickable}
              onClick={() => isClickable && onSelectStep(step.id)}
              className={`min-h-[42px] sm:min-h-[44px] px-1.5 sm:px-2 py-1.5 rounded-xl flex items-center justify-center gap-1 sm:gap-1.5 transition-all text-[11px] sm:text-xs font-bold active:scale-95 ${
                isActive
                  ? "bg-[#796AEF] text-white shadow-xs font-extrabold ring-1 ring-indigo-200"
                  : isPassed
                  ? "bg-emerald-50 text-emerald-800 border border-emerald-200/70 hover:bg-emerald-100/70 cursor-pointer"
                  : "bg-slate-50 text-slate-400 border border-slate-200/50 cursor-not-allowed opacity-75"
              }`}
            >
              {/* Step number badge or check icon */}
              <div
                className={`w-5 h-5 rounded-full flex items-center justify-center text-[10.5px] sm:text-[11px] font-mono font-black shrink-0 ${
                  isActive
                    ? "bg-white text-[#796AEF]"
                    : isPassed
                    ? "bg-emerald-600 text-white"
                    : "bg-slate-200 text-slate-500"
                }`}
              >
                {isPassed ? <Check className="w-3 h-3 stroke-[3]" /> : step.id}
              </div>

              {/* Step Label */}
              <span className="truncate tracking-tight">{step.label}</span>
            </button>
          );
        })}
      </div>

      {/* Micro progress line */}
      <div className="w-full bg-slate-100 h-1 rounded-full mt-1.5 sm:mt-2 overflow-hidden">
        <div
          className="h-full bg-[#796AEF] rounded-full transition-all duration-300 ease-out"
          style={{
            width: currentStep === 1 ? "33.3%" : currentStep === 2 ? "66.6%" : "100%",
          }}
        />
      </div>
    </div>
  );
};

export default QuizStepIndicator;
