/**
 * LabNumericalSolutionDrawer.tsx
 * Interactive Card / Drawer showing Step-by-Step Mathematical Derivation and FBD Breakdown.
 * Strict < 230 LOC.
 */
import React from "react";
import { ParsedNumericalResult } from "../../../types/numericalParserTypes";
import { CheckCircle2, ChevronDown, ChevronUp, Layers, HelpCircle, X } from "lucide-react";
import { FormattedObservationText } from "../observation/cleanMathFormatter";

interface LabNumericalSolutionDrawerProps {
  parsedResult: ParsedNumericalResult | null;
  isOpen: boolean;
  onToggle: () => void;
  onDismiss?: () => void;
  onOpenClassroomWithTopic?: (topic: string) => void;
}

export const LabNumericalSolutionDrawer: React.FC<LabNumericalSolutionDrawerProps> = ({
  parsedResult,
  isOpen,
  onToggle,
  onDismiss,
  onOpenClassroomWithTopic,
}) => {
  if (!parsedResult) return null;

  return (
    <div
      id="lab-numerical-solution-card"
      className="w-full bg-white border border-slate-200/90 rounded-2xl shadow-2xs overflow-hidden text-left select-none transition-all scroll-mt-20"
    >
      {/* Collapsible Header with Toggle & Dismiss Button */}
      <div className="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 bg-slate-50/80 hover:bg-slate-100/60 transition-colors">
        <button
          type="button"
          onClick={onToggle}
          className="flex-1 flex items-center justify-between gap-2 min-w-0 cursor-pointer text-left"
        >
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-6 h-6 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-600 shrink-0">
              <CheckCircle2 className="w-3.5 h-3.5" />
            </div>
            <div className="min-w-0 text-left">
              <span className="text-xs font-bold text-slate-800 block truncate">
                {parsedResult.detectedScenario}
              </span>
              <span className="text-[10px] text-slate-500 truncate block">
                Result: {parsedResult.finalAnswer.value} ({parsedResult.finalAnswer.label})
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0 text-slate-400 mr-1">
            <span className="text-[10px] font-semibold text-[#796AEF]">
              {isOpen ? "Hide Math" : "View Derivation"}
            </span>
            {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </div>
        </button>

        {/* Small Close / Dismiss Button */}
        {onDismiss && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDismiss();
            }}
            className="p-1 rounded-lg hover:bg-slate-200/80 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer shrink-0"
            title="Dismiss derivation card"
            aria-label="Dismiss derivation card"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Expanded Solution Body */}
      {isOpen && (
        <div className="p-3.5 space-y-3 border-t border-slate-100 text-xs">
          {/* Givens Badges */}
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
              Identified Numerical Givens:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {parsedResult.extractedParams.map((param, pIdx) => (
                <div
                  key={`${param.key || "param"}-${pIdx}`}
                  className="px-2 py-1 rounded-lg bg-indigo-50/70 border border-indigo-100 flex items-center gap-1 text-[10.5px]"
                >
                  <span className="font-semibold text-slate-600">{param.label}:</span>
                  <span className="font-mono font-bold text-[#796AEF]">
                    {param.value} {param.unit}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* FBD Force Equations breakdown */}
          {parsedResult.fbdForces?.length > 0 && (
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                <Layers className="w-3 h-3 text-[#796AEF]" />
                <span>Free Body Diagram (FBD) Equations:</span>
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {parsedResult.fbdForces.map((obj, i) => (
                  <div key={i} className="p-2 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                    <span className="text-[10.5px] font-bold text-slate-800">{obj.objectName}:</span>
                    <div className="space-y-0.5">
                      {obj.forces.map((f, j) => (
                        <div key={j} className="flex items-center justify-between text-[10px] text-slate-600">
                          <span>{f.name} ({f.direction}):</span>
                          <FormattedObservationText text={f.magnitude} className="font-bold text-slate-800" />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step-by-Step Derivation */}
          <div className="space-y-2">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
              Step-by-Step Mathematical Derivation:
            </span>
            <div className="space-y-2">
              {parsedResult.stepByStepSolution.map((step) => (
                <div
                  key={step.stepNumber}
                  className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1 text-left"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-slate-800">
                      Step {step.stepNumber}: {step.title}
                    </span>
                    {step.calculatedValue && (
                      <span className="text-[10px] font-mono font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md border border-emerald-200">
                        {step.calculatedValue}
                      </span>
                    )}
                  </div>
                  <p className="text-[10.5px] text-slate-600">{step.explanation}</p>
                  <div className="p-2 rounded-lg bg-slate-900 text-amber-300 text-xs overflow-x-auto">
                    <FormattedObservationText text={step.formulaLatex} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Final Key Takeaway */}
          <div className="p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-200/80 flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <span className="text-[11px] font-bold text-emerald-800 block">
                Conclusion: {parsedResult.finalAnswer.value}
              </span>
              <p className="text-[10px] text-emerald-700 leading-relaxed mt-0.5">
                {parsedResult.finalAnswer.keyTakeaway}
              </p>
            </div>
          </div>

          {/* Ask Cherry to teach this */}
          {onOpenClassroomWithTopic && (
            <button
              type="button"
              onClick={() => onOpenClassroomWithTopic(parsedResult.detectedScenario)}
              className="w-full py-2 rounded-xl bg-indigo-50 border border-indigo-200/70 hover:bg-indigo-100/60 text-[#796AEF] text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Ask Cherry Ma&apos;am to Explain this Problem on Blackboard</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};
