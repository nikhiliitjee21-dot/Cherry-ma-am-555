import React from "react";
import { renderKatexNode } from "../../katexUtils";

export interface NumericalCaseRow {
  caseNum: string | number;
  i1: string;
  i2: string;
  calcLatex: string;
  resultLatex: string;
  isMinimumDeviation?: boolean;
}

export interface InfographicNumericalCasesTableProps {
  title?: string;
  givenCondition?: string;
  cases: NumericalCaseRow[];
  footerNote?: string;
  showSpectrumBar?: boolean;
  renderKatex?: (latex: string, displayMode?: boolean) => React.ReactNode;
}

export const InfographicNumericalCasesTable: React.FC<InfographicNumericalCasesTableProps> = ({
  title = "NUMERICAL EXAMPLE (Equilateral prism, A = 60°)",
  givenCondition = "For equilateral prism: A = 60°, Formula: \\delta = i_1 + i_2 - A",
  cases,
  footerNote = "Minimum deviation occurs when i₁ = i₂ (symmetrical path).",
  showSpectrumBar = true,
  renderKatex = renderKatexNode,
}) => {
  return (
    <div className="space-y-2 text-left text-xs">
      <div className="flex items-center justify-between bg-sky-900/10 px-3 py-1.5 rounded-lg border border-sky-200">
        <span className="font-bold text-sky-950 text-[11px] uppercase tracking-wide">
          {title}
        </span>
        {givenCondition && (
          <span className="text-[10px] font-mono text-sky-800 font-semibold">
            {renderKatex(givenCondition, false)}
          </span>
        )}
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-3xs">
        <table className="w-full text-center border-collapse text-[11px]">
          <thead>
            <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
              <th className="p-2 border-r border-slate-200">Case</th>
              <th className="p-2 border-r border-slate-200">i₁</th>
              <th className="p-2 border-r border-slate-200">i₂</th>
              <th className="p-2 border-r border-slate-200">Calculation</th>
              <th className="p-2">Deviation (δ)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {cases.map((c, idx) => (
              <tr
                key={idx}
                className={c.isMinimumDeviation ? "bg-amber-50/80 font-bold text-amber-950" : "hover:bg-slate-50"}
              >
                <td className="p-1.5 font-bold border-r border-slate-200">{c.caseNum}</td>
                <td className="p-1.5 border-r border-slate-200 font-mono">{c.i1}</td>
                <td className="p-1.5 border-r border-slate-200 font-mono">{c.i2}</td>
                <td className="p-1.5 border-r border-slate-200 font-mono text-xs">
                  {renderKatex(c.calcLatex, false)}
                </td>
                <td className="p-1.5 font-mono font-bold text-slate-900">
                  {renderKatex(c.resultLatex, false)}
                  {c.isMinimumDeviation && (
                    <span className="ml-1 text-[9px] px-1.5 py-0.5 rounded bg-amber-200 text-amber-900 font-sans uppercase">
                      δ_min
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {footerNote && (
        <p className="text-[10px] text-slate-600 font-medium italic text-center">
          {footerNote}
        </p>
      )}

      {showSpectrumBar && (
        <div className="pt-1 flex items-center justify-between gap-2 text-[10px] font-bold">
          <span className="text-violet-700 shrink-0">Violet (short λ) • max deviation</span>
          <div className="h-3 flex-1 rounded-full bg-gradient-to-r from-violet-600 via-sky-500 via-emerald-500 via-amber-400 to-rose-600 shadow-3xs" />
          <span className="text-rose-600 shrink-0">Red (long λ) • min deviation</span>
        </div>
      )}
    </div>
  );
};
