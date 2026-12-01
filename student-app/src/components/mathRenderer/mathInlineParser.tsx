import React from "react";
import { renderKatexCached } from "./katexCache";
import { highlightSmartKeywords } from "./chalkKeywordHighlighter";
import { sanitizeLineText } from "./htmlTextCleaner";
import { isChemicalEquation, isMathematicalFormula, formatChemicalReactionToLatex, formatMathFormulaToLatex } from "./formulaDetector";

export const parseLineToSpans = (rawLine: string, lineKey: string, isLight: boolean = false) => {
  const line = sanitizeLineText(rawLine);
  // Tokenize by double asterisks (**...**), single asterisks (*...*), backticks (`...`), and double quotes ("...")
  const tokenRegex = /(\*\*.*?\*\*|\*.*?\*|`.*?`|"[^"]*")/g;
  const tokens = line.split(tokenRegex);

  return (
    <span key={lineKey} className="inline-wrap leading-relaxed select-text">
      {tokens.map((token, idx) => {
        if (token.startsWith("**") && token.endsWith("**") && token.length > 4) {
          const content = token.slice(2, -2).trim();
          return (
            <strong key={idx} className={isLight ? "font-bold text-[#008069] font-sans px-0.5" : "font-extrabold text-yellow-300 font-sans px-0.5"}>
              {content}
            </strong>
          );
        } else if (token.startsWith("*") && token.endsWith("*") && token.length > 2 && !token.startsWith("**")) {
          const content = token.slice(1, -1).trim();
          return (
            <strong key={idx} className={isLight ? "font-semibold text-emerald-900 font-sans px-0.5" : "font-semibold text-emerald-300 font-sans px-0.5"}>
              {content}
            </strong>
          );
        } else if (token.startsWith("`") && token.endsWith("`")) {
          const content = token.slice(1, -1);
          // If backticked content is a chemical reaction or math formula, render with KaTeX!
          if (isChemicalEquation(content)) {
            const formatted = formatChemicalReactionToLatex(content);
            const html = renderKatexCached(formatted, false);
            return (
              <span
                key={idx}
                className={isLight ? "inline-flex max-w-full overflow-x-auto align-middle px-1 py-0.5 mx-0.5 rounded bg-teal-50 border border-teal-300 font-mono text-teal-950 font-bold select-all text-[13px]" : "inline-flex max-w-full overflow-x-auto align-middle px-1 py-0.5 mx-0.5 rounded bg-teal-950/60 border border-teal-800/40 font-mono text-emerald-300 font-bold select-all text-[13px]"}
                dangerouslySetInnerHTML={{ __html: html }}
              />
            );
          } else if (isMathematicalFormula(content)) {
            const formatted = formatMathFormulaToLatex(content);
            const html = renderKatexCached(formatted, false);
            return (
              <span
                key={idx}
                className={isLight ? "inline-flex max-w-full overflow-x-auto align-middle px-1 py-0.5 mx-0.5 rounded bg-amber-50 border border-amber-300 font-mono text-amber-950 font-bold select-all text-[13px]" : "inline-flex max-w-full overflow-x-auto align-middle px-1 py-0.5 mx-0.5 rounded bg-amber-950/60 border border-amber-800/40 font-mono text-amber-300 font-bold select-all text-[13px]"}
                dangerouslySetInnerHTML={{ __html: html }}
              />
            );
          }
          return (
            <code key={idx} className={isLight ? "font-mono text-cyan-950 bg-cyan-50 border border-cyan-300 px-1.5 py-0.5 rounded text-[11px] mx-0.5 font-semibold" : "font-mono text-cyan-200 bg-cyan-950/70 border border-cyan-900/40 px-1.5 py-0.5 rounded text-[11px] mx-0.5"}>
              {content}
            </code>
          );
        } else if (token.startsWith('"') && token.endsWith('"')) {
          const content = token.slice(1, -1);
          return (
            <span key={idx} className={isLight ? "text-emerald-900 italic font-semibold pr-0.5" : "text-emerald-300 italic font-medium pr-0.5"}>
              "{content}"
            </span>
          );
        } else {
          // Split by punctuation brackets, mathematical operators (+, -, =, /), and punctuation marks
          const symRegex = /(\(|\)|\{|\}|\[|\]|=|\+|-|\/|:|;|,|\.)/g;
          const subparts = token.split(symRegex);
          return (
            <React.Fragment key={idx}>
              {subparts.map((sub, sIdx) => {
                const cleanSub = sub.replace(/\*/g, "");
                if (!cleanSub) return null;

                const isBracket = /^[(){}[\]]$/.test(cleanSub);
                const isOp = /^[=+-\/]$/.test(cleanSub);
                const isColonOrSemi = /^[:;]$/.test(cleanSub);
                const isCommaOrDot = /^[,.]$/.test(cleanSub);
                const isNumber = /^\d+$/.test(cleanSub.trim());

                if (isBracket) {
                  return (
                    <span key={sIdx} className={isLight ? "text-sky-800 font-bold font-mono px-0.5" : "text-sky-300 font-bold font-mono px-0.5 animate-pulse-slow"} style={isLight ? undefined : { textShadow: "0 0 3px rgba(125, 211, 252, 0.4)" }}>
                      {cleanSub}
                    </span>
                  );
                } else if (isOp) {
                  return (
                    <span key={sIdx} className={isLight ? "text-emerald-800 font-bold mx-0.5 font-mono inline-block" : "text-rose-400 font-bold mx-1 font-mono hover:scale-105 inline-block"} style={isLight ? undefined : { textShadow: "0 0 3px rgba(244, 114, 182, 0.4)" }}>
                      {cleanSub}
                    </span>
                  );
                } else if (isColonOrSemi) {
                  return (
                    <span key={sIdx} className={isLight ? "text-slate-800 font-extrabold mx-0.5 font-mono" : "text-amber-400 font-extrabold mx-0.5 font-mono"}>
                      {cleanSub}
                    </span>
                  );
                } else if (isCommaOrDot) {
                  return (
                    <span key={sIdx} className={isLight ? "text-slate-700 font-mono font-bold mr-0.5" : "text-stone-400 font-mono font-bold mr-0.5"}>
                      {cleanSub}
                    </span>
                  );
                } else if (isNumber) {
                  return (
                    <span key={sIdx} className={isLight ? "text-amber-900 font-bold font-mono tracking-tight" : "text-amber-300 font-bold font-mono tracking-tight"} style={isLight ? undefined : { textShadow: "0 0 3px rgba(253, 224, 71, 0.3)" }}>
                      {cleanSub}
                    </span>
                  );
                } else {
                  return highlightSmartKeywords(cleanSub, sIdx, isLight);
                }
              })}
            </React.Fragment>
          );
        }
      })}
    </span>
  );
};

export const renderInlineLineContent = (lineText: string, prefixKey: string, isLight: boolean = false) => {
  let normalizedLine = lineText;

  // 1. Unescape escaped dollars: \$... \$ -> $...$
  normalizedLine = normalizedLine.replace(/\\(\$)/g, "$1");

  // 2. Repair accidental newline split of \neq or \nabla or \notin
  normalizedLine = normalizedLine.replace(/\n\s*eq\b/g, " \\neq ");
  normalizedLine = normalizedLine.replace(/\n\s*abla\b/g, " \\nabla ");

  // 3. Repair degree notations: e.g. 360 ↑ ◦ or 360 ^ \circ -> 360^\circ
  normalizedLine = normalizedLine.replace(/(\d+)\s*↑\s*◦/g, "$1^\\circ");
  normalizedLine = normalizedLine.replace(/(\d+)\s*\^\s*\\?circ\b/g, "$1^\\circ");

  // 4. Pre-wrap standalone \ce{...} expressions not yet wrapped in $
  normalizedLine = normalizedLine.replace(/(?<!\$)\\ce\{[^{}]*(?:\{[^{}]*\}[^{}]*)*\}(?!\$)/g, (m) => `$${m}$`);

  // 5. Normalization for angular conversion equations e.g. 2\pi rad = 360^\circ = 1 rev
  normalizedLine = normalizedLine.replace(/(?<!\$)\b(2\s*\\?pi(?:\s*rad)?\s*=\s*360\s*\^\\?circ\s*=\s*1\s*(?:rev)?)(?!\$)/gi, () => {
    return `$2\\pi\\text{ rad} = 360^\\circ = 1\\text{ rev}$`;
  });

  // 6. Pre-wrap parenthesized math expressions/equations as a single unified KaTeX block
  // e.g. (d\vec{\theta}_1 + d\vec{\theta}_2 = d\vec{\theta}_2 + d\vec{\theta}_1) or (\theta_1 + \theta_2 \neq \theta_2 + \theta_1)
  normalizedLine = normalizedLine.replace(/\(\s*([$]?[^()\n]+?[$]?)\s*\)/g, (match, inner) => {
    const hasMathSymbols = /\\(?:vec|theta|alpha|beta|gamma|omega|Delta|pi|partial|neq|pm|times|cdot|frac|sqrt)\b/.test(inner);
    const hasMathOperators = /[=+\-<>_]/.test(inner);
    if (hasMathSymbols || (hasMathOperators && /\b(?:rad|rev|deg)\b/.test(inner))) {
      const cleanInner = inner.replace(/^\$|\$$/g, "").trim();
      return `($${cleanInner}$)`;
    }
    return match;
  });

  // 7. Pre-wrap standalone differentials with vectors (e.g. d\vec{\theta}, \vec{OP}, \vec{A}_1)
  normalizedLine = normalizedLine.replace(/(?<!\$)\b([a-zA-Z]*\\vec\{[^{}]+\}(?:_[a-zA-Z0-9]+)?)(?!\$)/g, (m) => `$${m}$`);

  // 8. Pre-wrap standalone Greek letters (e.g. \theta, \theta_1, \omega, \Delta)
  normalizedLine = normalizedLine.replace(/(?<!\$)\b(\\(?:theta|alpha|beta|gamma|omega|Delta|pi|partial)(?:_[a-zA-Z0-9]+)?)(?!\$)/g, (m) => `$${m}$`);

  // 9. Pre-wrap standalone fractions \frac{...}{...} and square roots \sqrt{...} not yet wrapped in $
  normalizedLine = normalizedLine.replace(/(?<!\$)\\(?:frac|sqrt)\{[^{}]+\}(?:\{[^{}]+\})?(?!\$)/g, (m) => `$${m}$`);

  const inlineMathRegex = /(\$.*?\$)/g;
  const parts = normalizedLine.split(inlineMathRegex);

  return (
    <span key={prefixKey} className="inline-wrap leading-relaxed select-text font-normal">
      {parts.map((part, idx) => {
        if (part.startsWith("$") && part.endsWith("$")) {
          const formula = part.slice(1, -1).trim();
          try {
            const html = renderKatexCached(formula, false);
            return (
              <span
                key={`${prefixKey}-inline-math-${idx}`}
                className={isLight ? "inline-flex max-w-full overflow-x-auto align-middle px-1.5 py-0.5 my-0.5 rounded bg-emerald-50 border border-emerald-300 font-mono text-emerald-950 font-bold select-all text-[13.5px] sm:text-[15px]" : "inline-flex max-w-full overflow-x-auto align-middle px-1.5 py-0.5 my-0.5 rounded bg-emerald-950/40 border border-emerald-900/30 font-mono text-emerald-300 font-bold select-all text-[13.5px] sm:text-[15px]"}
                style={isLight ? undefined : { textShadow: "0 0 3px rgba(52, 211, 153, 0.4)" }}
                dangerouslySetInnerHTML={{ __html: html }}
                id={`math-inline-${prefixKey}-${idx}`}
              />
            );
          } catch {
            return (
              <span key={`${prefixKey}-inline-math-err-${idx}`} className="text-red-500 font-mono">
                {part}
              </span>
            );
          }
        } else {
          return parseLineToSpans(part, `${prefixKey}-text-${idx}`, isLight);
        }
      })}
    </span>
  );
};
