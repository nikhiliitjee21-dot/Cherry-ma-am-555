import React from "react";
import { renderKatexCached } from "../../mathRenderer/katexCache";

interface InsightTextSpanProps {
  text: string;
}

/**
 * Renders inline text with KaTeX math ($...$), bold markers (**...**),
 * italic markers (*...*), and clean arrow symbols (→, ↑, ↓).
 */
export const InsightTextSpan: React.FC<InsightTextSpanProps> = ({ text }) => {
  if (!text) return null;

  // Split by inline math ($...$) first
  const mathParts = text.split(/(\$[^\$\n]+\$)/g);

  return (
    <span>
      {mathParts.map((part, pIdx) => {
        if (part.startsWith("$") && part.endsWith("$") && part.length > 2) {
          const math = part.slice(1, -1);
          try {
            const html = renderKatexCached(math, false);
            return (
              <span
                key={pIdx}
                className="inline-math px-1 py-0.5 font-mono text-[13px] text-slate-900 font-medium"
                dangerouslySetInnerHTML={{ __html: html }}
              />
            );
          } catch {
            return <code key={pIdx} className="font-mono text-xs">{math}</code>;
          }
        }

        // Format bold (**...**) and italic (*...*) inside text
        const boldParts = part.split(/(\*\*[^*]+\*\*)/g);
        return (
          <React.Fragment key={pIdx}>
            {boldParts.map((bPart, bIdx) => {
              if (bPart.startsWith("**") && bPart.endsWith("**") && bPart.length > 4) {
                const boldContent = bPart.slice(2, -2);
                return (
                  <strong key={bIdx} className="font-bold text-slate-900">
                    {boldContent}
                  </strong>
                );
              }

              // Check for italic (*...*)
              const italicParts = bPart.split(/(?<!\*)\*([^*]+)\*(?!\*)/g);
              return (
                <React.Fragment key={bIdx}>
                  {italicParts.map((iPart, iIdx) => {
                    if (iIdx % 2 === 1) {
                      return <em key={iIdx} className="italic text-slate-700">{iPart}</em>;
                    }
                    return <span key={iIdx}>{iPart}</span>;
                  })}
                </React.Fragment>
              );
            })}
          </React.Fragment>
        );
      })}
    </span>
  );
};
