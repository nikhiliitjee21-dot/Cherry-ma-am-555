import React from "react";
import { Lightbulb } from "lucide-react";
import { PrimaryLawBlockData } from "../../../types/posterArchitectureTypes";
import { renderKatex } from "../katexUtils";

export interface Block2TurningEffectProps {
  data: PrimaryLawBlockData;
}

export const Block2TurningEffect: React.FC<Block2TurningEffectProps> = ({ data }) => {
  return (
    <div className="rounded-xl border border-teal-200/90 bg-white p-3.5 flex flex-col justify-between gap-2 shadow-2xs h-full">
      {/* Header Pill: ❷ TURNING EFFECT = MOMENT OF FORCE */}
      <div className="flex items-center gap-2">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#005f73] text-white text-[11px] font-black tracking-wide">
          <span className="w-4 h-4 rounded-full bg-white text-[#005f73] flex items-center justify-center text-[10px] font-black shrink-0">
            2
          </span>
          <span>{data.title}</span>
        </div>
      </div>

      <p className="text-[11px] text-slate-700 font-medium">
        {data.principleStatement}
      </p>

      {/* Central Formula Box + Lever Pivot Diagram */}
      <div className="grid grid-cols-12 gap-2.5 items-center bg-amber-50/40 rounded-xl p-2 border border-amber-200/70">
        {/* Formula & Explanation */}
        <div className="col-span-7 flex flex-col items-center justify-center text-center gap-1">
          <div
            className="px-4 py-1.5 rounded-lg bg-amber-100/90 border border-amber-300 text-amber-950 font-serif font-black text-base sm:text-lg shadow-2xs"
            dangerouslySetInnerHTML={{
              __html: renderKatex(data.formulaLatex, true),
            }}
          />
          <p className="text-[10px] text-slate-600 leading-tight italic">
            {data.variablesExplanation}
          </p>
        </div>

        {/* Lever Pivot SVG Schematic */}
        <div className="col-span-5 flex flex-col items-center justify-center">
          <svg
            className="w-full h-18"
            viewBox="0 0 160 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Pivot support triangle */}
            <polygon points="25,65 15,75 35,75" fill="#64748b" />
            <circle cx="25" cy="65" r="3" fill="#0f172a" />
            <text x="25" y="80" textAnchor="middle" fontSize="8" fill="#475569" fontWeight="bold">Pivot</text>

            {/* Lever beam */}
            <line x1="25" y1="65" x2="135" y2="40" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />

            {/* Perpendicular distance line 'd' */}
            <line x1="25" y1="65" x2="135" y2="65" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3,3" />
            <line x1="135" y1="40" x2="135" y2="65" stroke="#94a3b8" strokeWidth="1" />
            <text x="80" y="62" textAnchor="middle" fontSize="10" fill="#dc2626" fontWeight="bold">d</text>

            {/* Force Vector F Arrow */}
            <line x1="135" y1="40" x2="135" y2="10" stroke="#059669" strokeWidth="2.5" />
            <polygon points="131,10 135,2 139,10" fill="#059669" />
            <text x="145" y="16" fontSize="10" fill="#059669" fontWeight="bold">F</text>
          </svg>
        </div>
      </div>

      {/* Insight Box & Numerical Pattern Split */}
      <div className="grid grid-cols-12 gap-2 pt-1 border-t border-slate-100">
        {/* Left: 💡 Most important insight */}
        <div className="col-span-7 bg-amber-50/70 border border-amber-200/90 rounded-lg p-2 flex flex-col gap-1">
          <div className="flex items-center gap-1 text-[10px] font-black text-amber-900 uppercase">
            <Lightbulb className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
            <span>Most important insight</span>
          </div>
          <p className="text-[10px] font-bold text-slate-800 leading-snug">
            {data.mostImportantInsight}
          </p>
          <p className="text-[9.5px] text-slate-600 font-medium">This explains why:</p>
          <ul className="text-[9.5px] text-slate-600 space-y-0.5 pl-1">
            {data.insightExplanationPoints.map((pt, idx) => (
              <li key={idx} className="flex items-start gap-1">
                <span className="text-amber-600 font-bold">•</span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: Numerical Patterns */}
        <div className="col-span-5 bg-sky-50/60 border border-sky-200/80 rounded-lg p-2 flex flex-col justify-between text-center">
          <div>
            <span className="text-[9.5px] font-bold text-sky-900 block mb-0.5">
              Unit: {data.unit}
            </span>
            <span className="text-[9px] font-bold text-slate-500 uppercase tracking-tight block">
              Numerical pattern:
            </span>
            <div className="flex flex-col gap-0.5 my-1 text-slate-900 font-serif text-[11px] font-bold">
              {data.numericalPatterns.map((pat, idx) => (
                <div
                  key={idx}
                  dangerouslySetInnerHTML={{
                    __html: renderKatex(pat.formulaLatex, false),
                  }}
                />
              ))}
            </div>
          </div>
          <p className="text-[8.5px] text-rose-700 font-medium leading-tight mt-1 bg-white/80 p-1 rounded border border-rose-200/60">
            {data.proportionalityIntuition}
          </p>
        </div>
      </div>
    </div>
  );
};
