/**
 * ChalkReactionCard.tsx
 * High-fidelity chalkboard display card for balanced chemical reactions,
 * stoichiometric equations, and state indicators.
 *
 * Strict < 160 LOC, 100% modular.
 */
import React from "react";
import { renderKatexCached } from "./katexCache";
import { formatChemicalReactionToLatex } from "./formulaDetector";
import { renderInlineLineContent } from "./mathInlineParser";

interface ChalkReactionCardProps {
  reaction: string;
  labelTitle?: string;
  explanation?: string;
  isHighlighted?: boolean;
  isLight?: boolean;
  keyPrefix?: string;
}

export const ChalkReactionCard: React.FC<ChalkReactionCardProps> = ({
  reaction,
  labelTitle = "Chemical Reaction / रासायनिक अभिक्रिया",
  explanation,
  isHighlighted = false,
  isLight = false,
  keyPrefix = "chem-card"
}) => {
  const formattedCe = formatChemicalReactionToLatex(reaction);
  let chemHtml = "";
  let hasError = false;

  try {
    chemHtml = renderKatexCached(formattedCe, true);
  } catch (err) {
    hasError = true;
    console.error("[ChalkReactionCard] KaTeX mhchem render error:", err);
  }

  return (
    <div className="my-2.5 sm:my-3 py-0.5 text-center font-mono w-full overflow-x-auto select-text">
      {hasError ? (
        <code className="text-emerald-300 font-mono text-sm">{reaction}</code>
      ) : (
        <div
          className={`font-mono text-[16px] sm:text-[18px] select-all leading-normal py-1 ${
            isLight
              ? "text-slate-900 font-semibold"
              : "text-emerald-300 drop-shadow-[0_0_8px_rgba(52,211,153,0.18)]"
          }`}
          dangerouslySetInnerHTML={{ __html: chemHtml }}
        />
      )}

      {/* Reaction Conditions / Observables / Precipitates */}
      {explanation && (
        <div
          className={`mt-1 text-center text-[13px] sm:text-[14px] leading-relaxed ${
            isLight ? "text-slate-600" : "text-zinc-300"
          }`}
        >
          {renderInlineLineContent(explanation, `${keyPrefix}-exp`, isLight)}
        </div>
      )}
    </div>
  );
};
