import React from "react";
import { Lightbulb, CheckCircle2 } from "lucide-react";
import { renderKatexNode } from "../katexUtils";
import { renderKatexCached } from "../../mathRenderer/katexCache";

export interface FormulaCardItem {
  title: string;
  formulaLatex: string;
  variables?: string;
  tip?: string;
  unit?: string;
}

export interface InfographicFormulaMatrixProps {
  cards?: FormulaCardItem[];
  formulaLatex?: string;
  variablesExplanation?: string;
  mostImportantInsight?: string;
  insightPoints?: string[];
  unit?: string;
  numericalPatterns?: Array<{ formulaLatex: string }>;
  deductiveTakeaway?: string;
  renderKatex?: (latex: string, displayMode?: boolean) => React.ReactNode;
}

export const InfographicFormulaMatrix: React.FC<InfographicFormulaMatrixProps> = ({
  cards,
  formulaLatex,
  variablesExplanation,
  mostImportantInsight,
  insightPoints,
  unit,
  numericalPatterns,
  deductiveTakeaway,
  renderKatex = renderKatexNode,
}) => {
  const safeKatex = (latex: string, displayMode = false): React.ReactNode => {
    if (!latex) return null;
    if (React.isValidElement(latex)) return latex;
    if (typeof latex === "string" && (latex.includes("<span class=\"katex") || latex.includes("<math"))) {
      return (
        <span
          className={displayMode ? "katex-display-wrapper block overflow-x-auto my-0.5" : "katex-inline-wrapper inline-block"}
          dangerouslySetInnerHTML={{ __html: latex }}
        />
      );
    }
    const res = renderKatex(latex, displayMode);
    if (React.isValidElement(res)) return res;
    if (typeof res === "string") {
      const html = res.includes("<span") || res.includes("<math") ? res : renderKatexCached(res, displayMode);
      return (
        <span
          className={displayMode ? "katex-display-wrapper block overflow-x-auto my-0.5" : "katex-inline-wrapper inline-block"}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    }
    return res;
  };

  // If multi-card format (e.g. Maths Coordinate Geometry 4 forms)
  if (cards && cards.length > 0) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {cards.map((card, idx) => (
          <div
            key={idx}
            className="p-3 rounded-xl bg-white border border-slate-200/90 shadow-2xs flex flex-col justify-between gap-2 hover:border-indigo-300 transition-colors"
          >
            <div>
              <span className="text-[10px] font-mono font-bold uppercase text-slate-500 tracking-wider">
                {card.title}
              </span>
              <div className="my-2 p-2 rounded-lg bg-sky-50/70 border border-sky-100 text-center font-bold text-sm text-sky-950 shadow-3xs overflow-x-auto">
                {safeKatex(card.formulaLatex, true)}
              </div>
              {card.variables && (
                <p className="text-[10.5px] text-slate-600 leading-snug">
                  {card.variables}
                </p>
              )}
            </div>

            {card.tip && (
              <div className="pt-1.5 border-t border-slate-100 flex items-start gap-1.5 text-[10.5px] text-amber-800 bg-amber-50/60 p-1.5 rounded-md border border-amber-200/60">
                <Lightbulb className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                <span className="leading-tight">{card.tip}</span>
              </div>
            )}
          </div>
        ))}
      </div>
    );
  }

  // Single large formula layout (e.g. Physics Turning Moment M = F x d)
  return (
    <div className="p-3.5 rounded-xl bg-white border border-slate-200/90 shadow-2xs space-y-3">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-3 rounded-xl bg-gradient-to-r from-emerald-50/80 via-teal-50/50 to-sky-50/80 border border-emerald-200/80">
        <div className="text-center sm:text-left space-y-1">
          <div className="text-base sm:text-lg font-black text-emerald-950">
            {formulaLatex && safeKatex(formulaLatex, true)}
          </div>
          {variablesExplanation && (
            <p className="text-xs text-slate-700 font-medium">
              {variablesExplanation}
            </p>
          )}
        </div>

        {unit && (
          <div className="shrink-0 px-3 py-1.5 rounded-lg bg-white border border-emerald-200 shadow-3xs text-center">
            <span className="text-[9.5px] font-mono font-bold uppercase text-slate-500 block">
              SI UNIT
            </span>
            <span className="text-xs font-bold text-emerald-800">{unit}</span>
          </div>
        )}
      </div>

      {/* Numerical Derivations & Patterns */}
      {numericalPatterns && numericalPatterns.length > 0 && (
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-bold">
            Numerical Patterns:
          </span>
          {numericalPatterns.map((pat, i) => (
            <span
              key={i}
              className="px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200 text-xs font-mono font-bold text-slate-800 shadow-3xs"
            >
              {safeKatex(pat.formulaLatex)}
            </span>
          ))}
        </div>
      )}

      {/* Most Important Insight Box */}
      {mostImportantInsight && (
        <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-200/80 flex items-start gap-2 text-xs text-amber-950 font-medium">
          <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5 fill-amber-500/20" />
          <div className="space-y-1">
            <span className="font-bold text-amber-900 block">{mostImportantInsight}</span>
            {insightPoints && (
              <ul className="space-y-0.5 text-[11px] text-amber-900/90 pl-1">
                {insightPoints.map((pt, i) => (
                  <li key={i} className="flex items-start gap-1">
                    <span className="w-1 h-1 rounded-full bg-amber-500 shrink-0 mt-1.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {/* Deductive Takeaway */}
      {deductiveTakeaway && (
        <div className="flex items-center gap-2 text-xs text-emerald-900 bg-emerald-50/70 p-2 rounded-lg border border-emerald-200/70">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span className="font-semibold">{deductiveTakeaway}</span>
        </div>
      )}
    </div>
  );
};
