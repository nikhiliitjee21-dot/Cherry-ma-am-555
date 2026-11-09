/**
 * chalkCardHelper.tsx
 * Helper to dispatch mathematical formulas and chemical reactions to
 * specialized high-contrast chalkboard cards with KaTeX / mhchem formatting.
 *
 * Strict < 90 LOC, 100% modular.
 */
import React from "react";
import { ChalkFormulaCard } from "./ChalkFormulaCard";
import { ChalkReactionCard } from "./ChalkReactionCard";
import { extractPredictionPoll } from "../board/predictionPollParser";
import { ChalkPredictionPollCard } from "../board/ChalkPredictionPollCard";
import {
  splitFormulaAndExplanation,
  isChemicalEquation,
  isMathematicalFormula,
} from "./formulaDetector";
import { renderSpotlightedContent } from "./chalkSentenceSpotlight";

export function renderChalkPollWrapper(
  textPart: string,
  keyPrefix: string,
  activeHighlightedText?: string,
  isLight: boolean = false,
  recursiveRender?: (text: string, prefix: string) => React.ReactNode
): React.ReactNode | null {
  const pollResult = extractPredictionPoll(textPart);
  if (!pollResult.hasPoll || !pollResult.pollData) return null;

  return (
    <div className="flex flex-col space-y-3 mt-1 w-full select-text">
      {pollResult.beforeText.trim() && recursiveRender && (
        recursiveRender(pollResult.beforeText, `${keyPrefix}-pre-poll`)
      )}
      <ChalkPredictionPollCard poll={pollResult.pollData} isLight={isLight} />
      {pollResult.afterText.trim() && recursiveRender && (
        recursiveRender(pollResult.afterText, `${keyPrefix}-post-poll`)
      )}
    </div>
  );
}

export function checkAndRenderMathOrChemCard(
  content: string,
  rawLabel: string,
  displayTitle: string,
  keyPrefix: string,
  isHighlighted: boolean,
  isLight: boolean
): React.ReactNode | null {
  if (!content || !content.trim()) return null;

  // If content contains composite markdown (**bold**, multiple bullet items, or rich labels),
  // do NOT intercept as a single standalone formula card. Let ChalkPlainTextRenderer render it cleanly as a rich card!
  const hasCompositeMarkdown = /\*\*|__|\*\s+\*\*|(?:^|\n)\s*[-*•]/.test(content);
  if (hasCompositeMarkdown) {
    return null;
  }

  const isReactionLabel = /^(chemical\s*reaction|reaction|chemical\s*equation|balanced\s*equation|balanced\s*chemical\s*equation|abhikriya|rasayanik\s*abhikriya|अभिक्रिया|रासायनिक\s*अभिक्रिया|रासायनिक\s*समीकरण)$/i.test(rawLabel);
  const isFormulaLabel = /^(formula|equation|step|steps|working|method|सूत्र|समीकरण)$/i.test(rawLabel);

  // If rawLabel is specified and is NOT a formula or reaction label (e.g. Definition, Distinction, Example, Note),
  // preserve it as a structured definition card rather than forcing it into a ChalkFormulaCard!
  if (rawLabel && !isFormulaLabel && !isReactionLabel) {
    return null;
  }

  const parsed = splitFormulaAndExplanation(content);
  const isChem = isReactionLabel || parsed.isReaction || isChemicalEquation(content);
  const isMath = isFormulaLabel || isMathematicalFormula(parsed.formula) || isMathematicalFormula(content);

  if (isChem) {
    return (
      <ChalkReactionCard
        reaction={parsed.formula}
        labelTitle={displayTitle || "Chemical Reaction / रासायनिक अभिक्रिया"}
        explanation={parsed.explanation}
        isHighlighted={isHighlighted}
        isLight={isLight}
        keyPrefix={keyPrefix}
      />
    );
  }

  if (isMath) {
    return (
      <ChalkFormulaCard
        formula={parsed.formula}
        labelTitle={displayTitle || "Formula / सूत्र"}
        explanation={parsed.explanation}
        isHighlighted={isHighlighted}
        isLight={isLight}
        keyPrefix={keyPrefix}
      />
    );
  }

  return null;
}

/**
 * Splits run-on concatenated sub-items (e.g. from "* **Cosine" or "$* **" or newlines)
 */
export function splitConcatenatedSubItems(content: string): string[] {
  if (!content) return [];
  const parts = content.split(/(?:\$?\s*\*\s+\*\*|\n\s*[-*•]?\s*\*\*)/g);
  if (parts.length <= 1) return [content];
  return parts
    .map((p, idx) => {
      let clean = p.trim();
      if (idx > 0 && !clean.startsWith("**")) {
        clean = `**${clean}`;
      }
      return clean;
    })
    .filter(Boolean);
}

export function renderChalkDefinitionCard(params: {
  lineIndex: number;
  indent?: string;
  theme: any;
  displayTitle: string;
  content: string;
  keyPrefix: string;
  isHighlighted?: boolean;
  activeHighlightedText?: string;
  isDecodingActive?: boolean;
  isLight: boolean;
  renderInline: (text: string, key: string, isLight: boolean) => React.ReactNode;
}): React.ReactNode {
  const {
    lineIndex,
    indent = "",
    theme,
    displayTitle,
    content,
    keyPrefix,
    activeHighlightedText,
    isDecodingActive = false,
    isLight,
    renderInline,
  } = params;
  const subItems = splitConcatenatedSubItems(content);

  return (
    <div
      key={`${keyPrefix}-card-${lineIndex}`}
      className="relative text-left py-1 my-1 transition-all duration-200 select-text"
      style={{
        paddingLeft: `${indent.length * 6 + (indent ? 4 : 0)}px`,
      }}
    >
      <div className="flex items-baseline gap-2">
        <span
          className="font-bold tracking-wide text-[13px] sm:text-[14px] select-none shrink-0 font-sans"
          style={{ color: theme.color }}
        >
          {theme.emoji} {displayTitle}:
        </span>
        <div
          className={
            isLight
              ? "flex-1 text-slate-800 text-[14px] sm:text-[14.5px] leading-relaxed font-normal"
              : "flex-1 text-zinc-100 text-[14px] sm:text-[14.5px] leading-relaxed antialiased"
          }
        >
          {subItems.length > 1 ? (
            <div className="space-y-1 pt-0.5">
              {subItems.map((sub, sIdx) => (
                <div key={sIdx} className="flex items-start gap-1.5">
                  <span className="text-amber-400 font-bold select-none text-xs mt-0.5">•</span>
                  <div className="flex-1">
                    {renderSpotlightedContent({
                      text: sub,
                      keyPrefix: `${keyPrefix}-sub-${lineIndex}-${sIdx}`,
                      activeHighlightedText,
                      isDecodingActive,
                      isLight,
                      renderInline,
                    })}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            renderSpotlightedContent({
              text: content,
              keyPrefix: `${keyPrefix}-def-${lineIndex}`,
              activeHighlightedText,
              isDecodingActive,
              isLight,
              renderInline,
            })
          )}
        </div>
      </div>
    </div>
  );
}
