import React from "react";
import { ArrowRight, CheckCircle2, ChevronRight, Bookmark } from "lucide-react";

export interface StrategicTypeItem {
  name: string;
  use: string;
  why?: string;
  steps?: string[];
  example?: string;
}

export interface InfographicStrategicRoadmapProps {
  types?: StrategicTypeItem[];
  steps?: string[];
  workedExample?: {
    name: string;
    skeleton: string;
    finalStructure: string;
  };
}

export const InfographicStrategicRoadmap: React.FC<InfographicStrategicRoadmapProps> = ({
  types,
  steps,
  workedExample,
}) => {
  // If Type 1 / Type 2 / Type 3 (Coordinate geometry line form selection)
  if (types && types.length > 0) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {types.map((tp, idx) => (
          <div
            key={idx}
            className="p-3.5 rounded-xl bg-white border border-slate-200/90 shadow-2xs flex flex-col justify-between gap-2.5 hover:border-purple-300 transition-all"
          >
            <div className="space-y-1.5">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-200 inline-block">
                {tp.name}
              </span>
              <div className="p-2 rounded-lg bg-indigo-50/70 border border-indigo-100 text-xs font-bold text-indigo-950">
                <span className="text-[9.5px] uppercase font-bold text-indigo-600 block mb-0.5">
                  Use Form:
                </span>
                {tp.use}
              </div>
              {tp.why && (
                <div className="text-[11px] text-slate-600 leading-snug">
                  <span className="font-bold text-slate-800">Why? </span>
                  {tp.why}
                </div>
              )}
              {tp.steps && (
                <ul className="space-y-1 text-[11px] text-slate-700 pl-1">
                  {tp.steps.map((s, sIdx) => (
                    <li key={sIdx} className="flex items-start gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0 mt-1.5" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {tp.example && (
              <div className="pt-2 border-t border-slate-100 text-[10.5px] bg-slate-50 p-2 rounded-lg border border-slate-200/70">
                <span className="font-bold text-slate-600 block uppercase text-[9px] mb-0.5">
                  Worked Example:
                </span>
                <span className="font-mono text-slate-900">{tp.example}</span>
              </div>
            )}
          </div>
        ))}
      </div>
    );
  }

  // If 5-step process + worked example (Chemistry IUPAC)
  return (
    <div className="space-y-3">
      {steps && steps.length > 0 && (
        <div className="p-3.5 rounded-xl bg-white border border-slate-200/90 shadow-2xs space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
            <Bookmark className="w-3.5 h-3.5 text-emerald-600" />
            <span>Step-by-Step Execution Process:</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
            {steps.map((st, i) => (
              <div
                key={i}
                className="p-2.5 rounded-lg bg-emerald-50/50 border border-emerald-100 text-[11px] text-slate-700 leading-tight"
              >
                <span className="w-4 h-4 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-[9px] mb-1">
                  {i + 1}
                </span>
                {st.replace(/^[0-9.]+\s*/, "")}
              </div>
            ))}
          </div>
        </div>
      )}

      {workedExample && (
        <div className="p-3.5 rounded-xl bg-gradient-to-r from-indigo-50/80 to-purple-50/80 border border-indigo-200 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 block">
              Worked Chemical Synthesis:
            </span>
            <h5 className="text-xs font-black text-indigo-950 font-mono mt-0.5">
              {workedExample.name}
            </h5>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <div className="px-2.5 py-1 rounded bg-white border border-slate-200 text-xs font-mono font-bold text-slate-700 shadow-3xs">
              <span className="text-[9px] block text-slate-400 font-sans">Skeleton</span>
              {workedExample.skeleton}
            </div>
            <ArrowRight className="w-4 h-4 text-indigo-400 shrink-0" />
            <div className="px-2.5 py-1 rounded bg-white border border-indigo-200 text-xs font-mono font-bold text-indigo-800 shadow-3xs">
              <span className="text-[9px] block text-indigo-400 font-sans">Structure</span>
              {workedExample.finalStructure}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
