/**
 * cleanMathFormatter.tsx
 * KaTeX-powered formatter for Cherry Ma'am Observation Card.
 * Eliminates raw LaTeX strings, unparsed slashes, and mathematical gibberish.
 * Strict < 140 LOC, 100% modular.
 */
import React, { useMemo } from "react";
import { renderKatexCached } from "../../mathRenderer/katexCache";

/**
 * Checks if a string contains raw LaTeX commands or math tokens.
 */
export function hasLatexMarkup(str: string): boolean {
  if (!str) return false;
  return /\\(frac|sqrt|times|cdot|implies|quad|text|sum|vec|alpha|beta|gamma|theta|omega|pi|Delta|mu|sigma)\b|[{}\^_\$=]/.test(str);
}

/**
 * Cleanly renders mixed prose and LaTeX math without raw backslash codes.
 */
export const FormattedObservationText: React.FC<{
  text: string;
  className?: string;
}> = ({ text, className = "" }) => {
  const htmlContent = useMemo(() => {
    if (!text) return "";

    // 1. If text already has $...$ or $$...$$ delimiters
    if (text.includes("$")) {
      return text.replace(/\$([^\$]+?)\$/g, (_, math) => {
        return renderKatexCached(math.trim(), false);
      });
    }

    // 2. If the entire string is a raw formula (starts with a formula pattern)
    if (/^[A-Za-z0-9_]+\s*=\s*[\s\S]+$/.test(text) && hasLatexMarkup(text)) {
      return renderKatexCached(text.trim(), false);
    }

    // 3. If mixed text contains raw LaTeX snippets without dollar signs
    // e.g. "Dekho beta! T = 2\pi\sqrt{m/k} formula se..."
    return text.replace(/([A-Za-z\\][A-Za-z0-9_\\^\{\}\*\+\-\/\(\)]*(=|<|>|\approx)[^,;\.\n]+)/g, (match) => {
      if (hasLatexMarkup(match)) {
        return renderKatexCached(match.trim(), false);
      }
      return match;
    });
  }, [text]);

  // If no math detected or rendered, render as plain React text to preserve safety
  if (!htmlContent.includes("katex")) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span
      className={`inline-block leading-relaxed ${className}`}
      dangerouslySetInnerHTML={{ __html: htmlContent }}
    />
  );
};

/**
 * Cleans text for SpeechSynthesis so Cherry Ma'am sounds like a natural Indian teacher,
 * converting LaTeX symbols to natural Hinglish words.
 */
export function cleanTextForSpeech(text: string): string {
  if (!text) return "";

  return text
    // Replace common LaTeX expressions with natural spoken Hindi/English
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, "$1 upon $2")
    .replace(/\\sqrt\{([^}]+)\}/g, "square root of $1")
    .replace(/\\times/g, " into ")
    .replace(/\\cdot/g, " into ")
    .replace(/\\implies/g, " implies ")
    .replace(/\\quad/g, " ")
    .replace(/\\theta/g, " theta ")
    .replace(/\\pi/g, " pi ")
    .replace(/\\mu/g, " mew ")
    .replace(/\\omega/g, " omega ")
    .replace(/\\Delta/g, " delta ")
    .replace(/\\text\{([^}]+)\}/g, "$1")
    .replace(/\\vec\{([^}]+)\}/g, "vector $1")
    .replace(/\\[a-zA-Z]+/g, "") // strip remaining latex commands
    .replace(/[\$\{\}\^\_]/g, "") // strip symbols
    .replace(/\s+/g, " ")
    .trim();
}
