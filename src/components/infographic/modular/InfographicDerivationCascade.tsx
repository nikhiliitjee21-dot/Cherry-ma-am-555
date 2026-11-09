import React from "react";
import { ArrowDown, CheckCircle2, Bookmark, Sparkles } from "lucide-react";
import { renderKatexNode } from "../katexUtils";

export interface DerivationStepItem {
  label?: string;
  equation: string;
  note?: string;
  eqNumber?: string;
}

export interface InfographicDerivationCascadeProps {
  title?: string;
  startEquation?: { label: string; equation: string };
  steps: DerivationStepItem[];
  finalFormula: {
    primary: string;
    alternate?: string;
    eqNumber?: string;
  };
  compactSummary?: Array<{ formula: string; condition?: string }>;
  specialCase?: {
    badge: string;
    title: string;
    formula: string;
    explanation?: string;
  };
  renderKatex?: (latex: string, displayMode?: boolean) => React.ReactNode;
}

/**
 * Precision Step-by-Step Mathematical & Physics Derivation Cascade
 * Matching Reference 2 (Section Formula) & Reference 3 (Prism Key Derivation)
 */
export const InfographicDerivationCascade: React.FC<InfographicDerivationCascadeProps> = ({
  title = "KEY DERIVATION",
  startEquation,
  steps,
  finalFormula,
  compactSummary,
  specialCase,
  renderKatex = renderKatexNode,
}) => {
  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-3 text-left my-2">
      {/* 1. Main Derivation Flow (Left/Center 7-8 cols) */}
      <div className="md:col-span-7 bg-white rounded-xl border border-sky-200/90 p-3 sm:p-4 shadow-2xs space-y-2.5">
        {/* Header Pill */}
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-black uppercase tracking-wider text-white bg-[#0284C7] px-2.5 py-1 rounded-md shadow-3xs font-sans">
            {title}
          </span>
          <span className="text-[10px] font-mono text-slate-400 font-bold">
            AXIOMATIC PROOF
          </span>
        </div>

        {/* Start Equation */}
        {startEquation && (
          <div className="space-y-1">
            <span className="text-[10.5px] font-bold text-slate-700 block">
              {startEquation.label}:
            </span>
            <div className="p-2 rounded-lg bg-sky-50/70 border border-sky-100 text-center font-bold text-sm text-sky-950 shadow-3xs">
              {renderKatex(startEquation.equation, true)}
            </div>
          </div>
        )}

        {/* Sequential Derivation Steps with Arrows */}
        <div className="space-y-2 pt-1">
          {steps.map((step, idx) => (
            <div key={idx} className="space-y-1">
              {/* Arrow downwards */}
              <div className="flex justify-center my-0.5">
                <ArrowDown className="w-3.5 h-3.5 text-sky-600 animate-bounce-subtle" />
              </div>

              {step.label && (
                <span className="text-[10px] font-semibold text-slate-600 block pl-1">
                  {step.label}:
                </span>
              )}

              <div className="flex items-center justify-between gap-2 p-1.5 px-3 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 text-xs font-mono font-medium shadow-3xs">
                <div className="overflow-x-auto flex-1 text-center font-bold">
                  {renderKatex(step.equation, false)}
                </div>
                {step.eqNumber && (
                  <span className="text-[10px] font-mono text-slate-400 shrink-0">
                    {step.eqNumber}
                  </span>
                )}
              </div>

              {step.note && (
                <p className="text-[9.5px] text-slate-500 italic pl-2">
                  {step.note}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Final Boxed Formula (The Hallmark of Reference Posters) */}
        <div className="pt-2 border-t border-sky-100 space-y-1">
          <div className="flex justify-center my-0.5">
            <ArrowDown className="w-4 h-4 text-[#0284C7]" />
          </div>

          <div className="p-2.5 rounded-xl bg-white border-2 border-sky-500 shadow-xs text-center space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-black uppercase tracking-wider text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-200">
                GOVERNING RELATION
              </span>
              {finalFormula.eqNumber && (
                <span className="text-[10px] font-mono text-slate-400">
                  {finalFormula.eqNumber}
                </span>
              )}
            </div>

            <div className="text-sm sm:text-base font-black text-slate-900 py-1 overflow-x-auto">
              {renderKatex(finalFormula.primary, true)}
            </div>

            {finalFormula.alternate && (
              <div className="text-xs font-bold text-sky-800 pt-1 border-t border-dashed border-sky-200">
                <span className="text-slate-400 font-normal mr-2">or</span>
                {renderKatex(finalFormula.alternate, false)}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 2. Compact Summary & Special Cases (Right 4-5 cols) */}
      <div className="md:col-span-5 flex flex-col justify-between gap-2.5">
        {/* Compact Formula Summary Card */}
        {compactSummary && compactSummary.length > 0 && (
          <div className="p-3 rounded-xl bg-white border border-slate-200/90 shadow-2xs space-y-2">
            <div className="flex items-center gap-1.5 text-[10.5px] font-black uppercase text-[#0B2545] tracking-wider">
              <Bookmark className="w-3.5 h-3.5 text-[#0B2545]" />
              <span>COMPACT FORMULA SUMMARY</span>
            </div>
            <ul className="space-y-1.5 divide-y divide-slate-100 text-xs">
              {compactSummary.map((item, cIdx) => (
                <li key={cIdx} className="pt-1.5 first:pt-0 flex items-center justify-between gap-2">
                  <div className="font-mono font-bold text-slate-800 overflow-x-auto">
                    {renderKatex(item.formula, false)}
                  </div>
                  {item.condition && (
                    <span className="text-[9.5px] font-medium text-slate-500 bg-slate-50 px-1.5 py-0.5 rounded shrink-0">
                      {item.condition}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Special Case / Small Angle Approximation Card */}
        {specialCase && (
          <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 shadow-2xs space-y-1.5">
            <span className="text-[9px] font-black uppercase tracking-wider text-amber-900 bg-amber-200/80 px-2 py-0.5 rounded inline-block font-sans">
              {specialCase.badge}
            </span>
            <span className="text-[11px] font-black text-amber-950 block">
              {specialCase.title}
            </span>
            <div className="p-2 bg-white rounded-lg border border-amber-300 text-center font-bold text-amber-950 shadow-3xs overflow-x-auto">
              {renderKatex(specialCase.formula, true)}
            </div>
            {specialCase.explanation && (
              <p className="text-[10px] text-amber-900/90 leading-tight">
                {specialCase.explanation}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
