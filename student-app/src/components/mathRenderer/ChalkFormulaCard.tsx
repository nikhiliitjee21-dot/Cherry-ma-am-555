/**
 * ChalkFormulaCard.tsx
 * High-contrast chalkboard display card for mathematical formulas,
 * laws, derivations, and symbol glossaries.
 *
 * Strict < 160 LOC, 100% modular.
 */
import React from "react";
import { renderKatexCached } from "./katexCache";
import { formatMathFormulaToLatex } from "./formulaDetector";
import { renderInlineLineContent } from "./mathInlineParser";

interface ChalkFormulaCardProps {
  formula: string;
  labelTitle?: string;
  explanation?: string;
  isHighlighted?: boolean;
  isLight?: boolean;
  keyPrefix?: string;
}

export const ChalkFormulaCard: React.FC<ChalkFormulaCardProps> = ({
  formula,
  labelTitle = "Golden Formula / मुख्य सूत्र",
  explanation,
  isHighlighted = false,
  isLight = false,
  keyPrefix = "formula-card"
}) => {
  const normalizedFormula = formatMathFormulaToLatex(formula);
  let mathHtml = "";
  let hasError = false;

  try {
    mathHtml = renderKatexCached(normalizedFormula, true);
    if (!mathHtml || mathHtml.includes("katex-error")) {
      hasError = true;
    }
  } catch (err) {
    hasError = true;
    console.error("[ChalkFormulaCard] KaTeX render error:", err);
  }

  return (
    <div className={`my-3 py-2.5 px-3 sm:px-4 rounded-2xl text-center font-mono w-full overflow-x-auto select-text transition-all ${
      isLight
        ? "bg-amber-50/60 border border-amber-300/60 shadow-2xs"
        : "bg-amber-400/5 border border-amber-400/25 shadow-[0_0_12px_rgba(252,211,77,0.06)]"
    }`}>
      {hasError ? (
        <div className="text-center w-full space-y-1 text-[14px]">
          {renderInlineLineContent(formula, `${keyPrefix}-fallback`, isLight)}
        </div>
      ) : (
        <div
          className={`font-mono text-[16px] sm:text-[18px] select-all leading-normal py-1 ${
            isLight
              ? "text-slate-900 font-semibold"
              : "text-[#FCD34D] drop-shadow-[0_0_8px_rgba(252,211,77,0.18)]"
          }`}
          dangerouslySetInnerHTML={{ __html: mathHtml }}
        />
      )}

      {/* Optional short explanation line if present */}
      {explanation && (
        <div
          className={`mt-1 text-center text-[13px] sm:text-[14px] leading-relaxed ${
            isLight ? "text-slate-600" : "text-zinc-300"
          }`}
        >
          {renderInlineLineContent(explanation, `${keyPrefix}-expl`, isLight)}
        </div>
      )}
    </div>
  );
};
