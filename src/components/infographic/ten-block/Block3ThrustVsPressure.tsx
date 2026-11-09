import React from "react";
import { ContrastBlockData } from "../../../types/posterArchitectureTypes";
import { renderKatex } from "../katexUtils";

export interface Block3ThrustVsPressureProps {
  data: ContrastBlockData;
}

export const Block3ThrustVsPressure: React.FC<Block3ThrustVsPressureProps> = ({
  data,
}) => {
  return (
    <div className="rounded-xl border border-indigo-200/90 bg-white p-3.5 flex flex-col justify-between gap-2.5 shadow-2xs h-full">
      {/* Header Pill: ❸ THRUST vs PRESSURE — DON'T MIX THEM */}
      <div className="flex items-center gap-2">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#2e1065] text-white text-[11px] font-black tracking-wide">
          <span className="w-4 h-4 rounded-full bg-white text-[#2e1065] flex items-center justify-center text-[10px] font-black shrink-0">
            3
          </span>
          <span>{data.title}</span>
        </div>
      </div>

      {/* 3-Column Comparison Grid */}
      <div className="grid grid-cols-12 gap-2.5 items-stretch">
        {/* Col 1: Concept A (e.g. Thrust) */}
        <div className="col-span-4 rounded-lg border border-sky-200 bg-sky-50/40 p-2.5 flex flex-col justify-between text-center gap-1.5">
          <span className="px-2 py-0.5 rounded bg-sky-600 text-white font-bold text-[10.5px] uppercase tracking-wider block">
            {data.conceptA.name}
          </span>
          <p className="text-[9.5px] text-slate-700 leading-tight">
            {data.conceptA.definition}
          </p>
          <div
            className="py-1 px-1.5 bg-white rounded border border-sky-200 font-serif font-black text-sky-950 text-xs"
            dangerouslySetInnerHTML={{
              __html: renderKatex(data.conceptA.formulaLatex, false),
            }}
          />
          <div className="text-[9.5px] text-slate-600 font-medium space-y-0.5 border-t border-sky-100 pt-1">
            <span className="block font-bold text-slate-800">{data.conceptA.nature}</span>
            <span className="block">Unit: {data.conceptA.unit}</span>
            <span className="block text-slate-500 italic text-[9px]">{data.conceptA.dependsOn}</span>
          </div>
        </div>

        {/* Col 2: Concept B (e.g. Pressure) */}
        <div className="col-span-4 rounded-lg border border-rose-200 bg-rose-50/40 p-2.5 flex flex-col justify-between text-center gap-1.5">
          <span className="px-2 py-0.5 rounded bg-rose-600 text-white font-bold text-[10.5px] uppercase tracking-wider block">
            {data.conceptB.name}
          </span>
          <p className="text-[9.5px] text-slate-700 leading-tight">
            {data.conceptB.definition}
          </p>
          <div
            className="py-1 px-1.5 bg-white rounded border border-rose-200 font-serif font-black text-rose-950 text-xs"
            dangerouslySetInnerHTML={{
              __html: renderKatex(data.conceptB.formulaLatex, false),
            }}
          />
          <div className="text-[9.5px] text-slate-600 font-medium space-y-0.5 border-t border-rose-100 pt-1">
            <span className="block font-bold text-slate-800">{data.conceptB.nature}</span>
            <span className="block">Unit: {data.conceptB.unit}</span>
            <span className="block text-slate-500 italic text-[9px]">{data.conceptB.dependsOn}</span>
          </div>
        </div>

        {/* Col 3: Key Relationship & Therefore Deduction */}
        <div className="col-span-4 flex flex-col justify-between gap-1.5">
          {/* Key relationship badge & math */}
          <div className="rounded-lg border border-purple-200 bg-purple-50/50 p-2 text-center">
            <span className="px-1.5 py-0.5 rounded bg-purple-700 text-white font-bold text-[9px] uppercase tracking-wider block mb-1">
              Key relationship
            </span>
            <div className="flex flex-col gap-0.5 text-xs font-serif font-bold text-purple-950">
              {data.keyRelationships.map((rel, idx) => (
                <div
                  key={idx}
                  dangerouslySetInnerHTML={{
                    __html: renderKatex(rel, false),
                  }}
                />
              ))}
            </div>
          </div>

          {/* Green Therefore Box */}
          <div className="rounded-lg border border-emerald-300 bg-emerald-50/70 p-2">
            <span className="px-1.5 py-0.2 rounded bg-emerald-700 text-white font-bold text-[8.5px] uppercase tracking-wider block mb-1">
              Therefore:
            </span>
            <ul className="text-[9px] text-slate-800 space-y-0.5 font-medium leading-tight pl-0.5">
              {data.thereforePoints.map((pt, idx) => (
                <li key={idx} className="flex items-start gap-1">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
