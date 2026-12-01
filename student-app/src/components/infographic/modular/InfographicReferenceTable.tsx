import React from "react";
import { Lightbulb, Check, Target, Search, Compass, Layers, Zap } from "lucide-react";
import { renderKatexNode } from "../katexUtils";

export interface ReferenceTableRow {
  iconType?: "target" | "search" | "compass" | "layers" | "zap";
  patternName: string;
  objective: string;
  targetRatio?: string;
  keyEquation: string;
}

export interface InfographicReferenceTableProps {
  sectionNumber?: number | string;
  title?: string;
  headers?: [string, string, string, string];
  rows: ReferenceTableRow[];
  quickTips?: string[];
  renderKatex?: (latex: string, displayMode?: boolean) => React.ReactNode;
}

const renderRowIcon = (type?: string) => {
  switch (type) {
    case "target":
      return <Target className="w-3.5 h-3.5 text-blue-600" />;
    case "search":
      return <Search className="w-3.5 h-3.5 text-emerald-600" />;
    case "compass":
      return <Compass className="w-3.5 h-3.5 text-purple-600" />;
    case "layers":
      return <Layers className="w-3.5 h-3.5 text-rose-600" />;
    case "zap":
    default:
      return <Zap className="w-3.5 h-3.5 text-amber-600" />;
  }
};

export const InfographicReferenceTable: React.FC<InfographicReferenceTableProps> = ({
  sectionNumber = 4,
  title = "PROBLEM PATTERN REFERENCE SUMMARY",
  headers = ["Situation Pattern", "Objective Strategy", "Active Ratio Target", "Key Equation / Action"],
  rows,
  quickTips = [
    "Choose the simplest equation (x or y) to solve for the target variable first.",
    "Verify dimensions and standard SI units before arithmetic substitution.",
    "Check sign conventions along reference axes to avoid exam negative marking.",
  ],
  renderKatex = renderKatexNode,
}) => {
  return (
    <div className="w-full bg-white rounded-2xl border border-amber-300/80 shadow-2xs overflow-hidden space-y-0 text-left">
      {/* 1. Header Bar with Section Number */}
      <div className="w-full bg-gradient-to-r from-[#C2410C] via-[#EA580C] to-[#C2410C] px-3.5 py-1.5 text-white flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-5 h-5 rounded-full bg-white text-[#C2410C] flex items-center justify-center font-bold text-xs shrink-0 shadow-xs">
            {sectionNumber}
          </span>
          <h3 className="text-xs sm:text-[13px] font-black tracking-wide uppercase font-sans">
            {title}
          </h3>
        </div>
        <span className="text-[9.5px] uppercase tracking-wider font-bold bg-white/20 px-2 py-0.5 rounded-md shrink-0">
          QUICK SOLVER
        </span>
      </div>

      {/* 2. Structured Pattern Matrix Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-[11px]">
          <thead>
            <tr className="bg-[#C2410C] text-white/95 border-b border-amber-700/60 font-black tracking-wider uppercase text-[10px]">
              <th className="py-2 px-3 w-[22%]">{headers[0]}</th>
              <th className="py-2 px-3 w-[28%]">{headers[1]}</th>
              <th className="py-2 px-3 w-[22%]">{headers[2]}</th>
              <th className="py-2 px-3 w-[28%]">{headers[3]}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {rows.map((row, idx) => (
              <tr
                key={idx}
                className={`hover:bg-amber-50/40 transition-colors ${
                  idx % 2 === 0 ? "bg-white" : "bg-slate-50/60"
                }`}
              >
                <td className="py-2.5 px-3 font-bold text-slate-900 flex items-center gap-2">
                  <span className="p-1 rounded-md bg-slate-100 shrink-0">
                    {renderRowIcon(row.iconType)}
                  </span>
                  <span>{row.patternName}</span>
                </td>
                <td className="py-2.5 px-3 text-slate-700 leading-snug">
                  {row.objective}
                </td>
                <td className="py-2.5 px-3 text-slate-600 font-medium">
                  {row.targetRatio ? renderKatex(row.targetRatio) : "Direct Substitution"}
                </td>
                <td className="py-2.5 px-3 text-slate-900 font-mono font-medium">
                  <div className="bg-amber-50/50 p-1.5 rounded-lg border border-amber-200/80 inline-block">
                    {renderKatex(row.keyEquation)}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 3. Bottom Quick Tips Row */}
      {quickTips && quickTips.length > 0 && (
        <div className="p-2.5 sm:p-3 bg-amber-50/70 border-t border-amber-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 text-xs">
          <div className="flex items-center gap-1.5 font-black uppercase text-[#B45309] text-[11px] shrink-0">
            <Lightbulb className="w-4 h-4 fill-amber-400 text-amber-700" />
            <span>QUICK TIPS</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 flex-1 text-[10.5px] text-slate-700 font-medium">
            {quickTips.map((tip, tIdx) => (
              <div key={tIdx} className="flex items-start gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>{tip}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
