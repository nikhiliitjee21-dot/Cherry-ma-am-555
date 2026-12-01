import React from "react";
import { renderKatexNode } from "../katexUtils";
import { renderKatexCached } from "../../mathRenderer/katexCache";

export interface InfographicSystematicTableProps {
  headers: string[];
  rows: Array<{ cols: string[] }>;
  operationalInsight?: string;
  renderKatex?: (latex: string, displayMode?: boolean) => React.ReactNode;
}

export const InfographicSystematicTable: React.FC<InfographicSystematicTableProps> = ({
  headers,
  rows,
  operationalInsight,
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

  return (
    <div className="w-full space-y-2">
      <div className="w-full overflow-x-auto rounded-xl border border-slate-200/90 shadow-2xs bg-white">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-100/80 border-b border-slate-200 text-slate-800 font-bold uppercase tracking-wider text-[10.5px]">
              {headers.map((h, i) => (
                <th key={i} className="px-3 py-2.5 whitespace-nowrap first:pl-3.5 last:pr-3.5">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {rows.map((row, rIdx) => (
              <tr
                key={rIdx}
                className={`transition-colors hover:bg-indigo-50/30 ${
                  rIdx % 2 === 1 ? "bg-slate-50/50" : "bg-white"
                }`}
              >
                {row.cols.map((col, cIdx) => (
                  <td
                    key={cIdx}
                    className="px-3 py-2 leading-relaxed first:pl-3.5 last:pr-3.5 first:font-bold first:text-slate-900"
                  >
                    {col.includes("\\") || col.includes("^") || col.includes("_")
                      ? safeKatex(col)
                      : col}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {operationalInsight && (
        <div className="p-2.5 rounded-lg bg-amber-50/80 border border-amber-200 text-xs text-amber-900 font-medium">
          <span className="font-bold text-amber-800 uppercase text-[10px] tracking-wide block mb-0.5">
            Operational Insight:
          </span>
          {operationalInsight}
        </div>
      )}
    </div>
  );
};
