import React from "react";
import katex from "katex";

export const renderTextWithKaTeX = (
  text: string,
  search?: string,
): React.ReactNode[] => {
  if (!text) return [];

  // Normalize latex delimiters
  const normalized = text
    .replace(/\\\[/g, "$$")
    .replace(/\\\]/g, "$$")
    .replace(/\\\(/g, "$")
    .replace(/\\\)/g, "$");

  const standardRegex = /(\$\$[\s\S]*?\$\$|\$[\s\S]*?\$)/g;
  const parts = normalized.split(standardRegex);

  return parts.map((part, index) => {
    const trimmed = part.trim();
    if (!trimmed) return <span key={index}>{part}</span>;

    const isDisplayMath = trimmed.startsWith("$$") && trimmed.endsWith("$$");
    const isInlineMath = trimmed.startsWith("$") && trimmed.endsWith("$");

    if (isDisplayMath) {
      const formula = trimmed.slice(2, -2).trim();
      try {
        const html = katex.renderToString(formula, {
          displayMode: true,
          throwOnError: false,
        });
        return (
          <div
            key={index}
            className="my-2.5 overflow-x-auto scrollbar-thin scrollbar-thumb-indigo-800 scrollbar-track-transparent"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      } catch (err) {
        return (
          <code
            key={index}
            className="block text-red-500 bg-red-50 p-2 rounded text-[10px]"
          >
            {formula}
          </code>
        );
      }
    } else if (isInlineMath) {
      const formula = trimmed.slice(1, -1).trim();
      try {
        const html = katex.renderToString(formula, {
          displayMode: false,
          throwOnError: false,
        });
        return <span key={index} dangerouslySetInnerHTML={{ __html: html }} />;
      } catch (err) {
        return (
          <code
            key={index}
            className="text-red-500 bg-red-50 px-1 rounded text-[10px]"
          >
            {formula}
          </code>
        );
      }
    }

    if (search && search.trim()) {
      const cleanSearch = search
        .trim()
        .replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&"); // escape regex
      const highlightRegex = new RegExp(`(${cleanSearch})`, "gi");
      const textParts = part.split(highlightRegex);
      return (
        <span key={index}>
          {textParts.map((tPart, tIdx) =>
            highlightRegex.test(tPart) ? (
              <mark
                key={tIdx}
                className="bg-yellow-200 text-slate-900 font-extrabold rounded-xs px-0.5 shadow-xs border border-yellow-300/30"
              >
                {tPart}
              </mark>
            ) : (
              tPart
            ),
          )}
        </span>
      );
    }

    return <span key={index}>{part}</span>;
  });
};

// KaTeX HTML rendering memoization cache for ultra-smooth UI transitions
const katexRenderCache: Record<string, string> = {};

export const renderKaTeXHtmlSafe = (formulaStr?: string): string => {
  if (!formulaStr) return "";
  if (katexRenderCache[formulaStr]) return katexRenderCache[formulaStr];
  try {
    const rendered = katex.renderToString(formulaStr, {
      displayMode: false,
      throwOnError: false,
    });
    katexRenderCache[formulaStr] = rendered;
    return rendered;
  } catch {
    return formulaStr;
  }
};
