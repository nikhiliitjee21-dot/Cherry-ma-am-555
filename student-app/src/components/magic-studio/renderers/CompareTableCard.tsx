/**
 * CompareTableCard.tsx
 * Side-by-side distinction table for 3-5 mark comparison questions.
 * Strict < 300 LOC cap and clean responsive table ergonomics.
 */
import React from "react";
import { CompareTableData } from "../../../types/magicStudio";
import { MathRenderer } from "../../MathRenderer";

interface CompareTableCardProps {
  data?: CompareTableData;
  fallbackMarkdown?: string;
}

export const CompareTableCard: React.FC<CompareTableCardProps> = ({ data, fallbackMarkdown }) => {
  if (!data?.rows || data.rows.length === 0) {
    return (
      <div className="p-4 bg-sky-50/70 border border-sky-200 rounded-2xl text-slate-800 text-xs leading-relaxed text-left">
        <MathRenderer text={fallbackMarkdown || "No comparison data"} isLightBg={true} />
      </div>
    );
  }

  return (
    <div className="w-full space-y-3 text-left">
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <span className="text-base">⚖️</span>
          <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide">
            {data.title || "Distinction & Comparison Table"}
          </h4>
        </div>
        <span className="text-[10px] bg-sky-50 text-sky-700 border border-sky-200 font-bold px-2.5 py-0.5 rounded-full">
          3-5 Marks High-Yield
        </span>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200/90 shadow-2xs bg-white">
        <table className="w-full text-xs text-left border-collapse">
          <thead>
            <tr className="bg-slate-100/80 text-slate-800 border-b border-slate-200">
              <th className="py-2.5 px-3 font-bold w-1/3">Basis / Parameter</th>
              <th className="py-2.5 px-3 font-bold w-1/3 text-sky-700">{data.colA || "Concept A"}</th>
              <th className="py-2.5 px-3 font-bold w-1/3 text-indigo-700">{data.colB || "Concept B"}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.rows.map((row, idx) => (
              <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/50"}>
                <td className="py-2.5 px-3 font-semibold text-slate-700 align-top">
                  {row.parameter}
                </td>
                <td className="py-2.5 px-3 text-slate-800 leading-relaxed align-top">
                  <MathRenderer text={row.valA} isLightBg={true} />
                </td>
                <td className="py-2.5 px-3 text-slate-800 leading-relaxed align-top">
                  <MathRenderer text={row.valB} isLightBg={true} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CompareTableCard;
