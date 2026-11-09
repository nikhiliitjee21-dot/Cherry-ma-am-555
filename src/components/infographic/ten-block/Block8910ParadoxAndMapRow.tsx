import React from "react";
import {
  ParadoxBlockData,
  EverydayApplicationRow,
  ProblemSolvingMapItem,
} from "../../../types/posterArchitectureTypes";
import { renderKatex } from "../katexUtils";
import { Cog, Pin, Droplets, FlaskConical, GitFork } from "lucide-react";

export interface Block8910ParadoxAndMapRowProps {
  block8: ParadoxBlockData;
  block9: EverydayApplicationRow[];
  block10: ProblemSolvingMapItem[];
}

export const Block8910ParadoxAndMapRow: React.FC<Block8910ParadoxAndMapRowProps> = ({
  block8,
  block9,
  block10,
}) => {
  const getIcon = (type?: string) => {
    switch (type) {
      case "gear":
        return <Cog className="w-3.5 h-3.5 text-amber-500 shrink-0" />;
      case "pin":
        return <Pin className="w-3.5 h-3.5 text-rose-500 shrink-0" />;
      case "water":
        return <Droplets className="w-3.5 h-3.5 text-sky-500 shrink-0" />;
      case "flask":
        return <FlaskConical className="w-3.5 h-3.5 text-emerald-500 shrink-0" />;
      case "pipes":
        return <GitFork className="w-3.5 h-3.5 text-purple-500 shrink-0" />;
      default:
        return <Cog className="w-3.5 h-3.5 text-indigo-500 shrink-0" />;
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch w-full">
      {/* Block 8: Hydrostatic Paradox */}
      <div className="col-span-12 md:col-span-3 rounded-xl border border-purple-300 bg-white p-3 flex flex-col justify-between gap-1.5 shadow-2xs">
        <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#3b0764] text-white text-[10.5px] font-black tracking-wide w-fit">
          <span className="w-4 h-4 rounded-full bg-white text-[#3b0764] flex items-center justify-center text-[10px] font-black shrink-0">
            8
          </span>
          <span className="truncate">{block8.title}</span>
        </div>

        {/* Connected Communicating Tubes SVG */}
        <div className="flex flex-col items-center justify-center py-1">
          <svg className="w-full h-18" viewBox="0 0 160 70" fill="none">
            {/* Common bottom reservoir */}
            <rect x="15" y="48" width="130" height="14" rx="2" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
            {/* Tube 1: Narrow vertical */}
            <rect x="25" y="16" width="12" height="34" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
            {/* Tube 2: Wide cone/cylinder */}
            <polygon points="50,16 75,16 68,50 57,50" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
            {/* Tube 3: Spherical bulb */}
            <circle cx="95" cy="28" r="12" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
            <rect x="91" y="38" width="8" height="12" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
            {/* Tube 4: Slanted/Zig-zag */}
            <path d="M 120 16 L 132 32 L 126 50 L 118 50 L 124 32 L 114 16 Z" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />

            {/* Same horizontal water level line across all 4 tubes */}
            <line x1="20" y1="20" x2="140" y2="20" stroke="#dc2626" strokeWidth="1.5" strokeDasharray="2,2" />
          </svg>
          <span className="text-[7.5px] text-slate-500 font-bold text-center leading-none mt-0.5">
            Same level, different shapes and volumes
          </span>
        </div>

        <p className="text-[9px] text-slate-700 font-medium leading-tight">
          {block8.explanation}
        </p>

        <div className="bg-amber-50 p-2 rounded-lg border border-amber-300 text-[8.5px] text-amber-950 font-bold leading-tight">
          <span className="text-amber-800 uppercase tracking-wider block mb-0.5">Remember:</span>
          {block8.rememberRule}
        </div>
      </div>

      {/* Block 9: Everyday Applications Table */}
      <div className="col-span-12 md:col-span-5 rounded-xl border border-teal-300 bg-white p-3 flex flex-col justify-between gap-1.5 shadow-2xs overflow-hidden">
        <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#0f766e] text-white text-[10.5px] font-black tracking-wide w-fit">
          <span className="w-4 h-4 rounded-full bg-white text-[#0f766e] flex items-center justify-center text-[10px] font-black shrink-0">
            9
          </span>
          <span>EVERYDAY APPLICATIONS</span>
        </div>

        {/* 2-Column Table */}
        <div className="w-full overflow-hidden rounded-lg border border-teal-200 mt-1">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#0f766e] text-white text-[9px] font-bold uppercase tracking-wider">
                <th className="py-1 px-2 border-r border-teal-600 w-[42%]">Application</th>
                <th className="py-1 px-2">Physics behind it</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-teal-100 text-[8.5px] text-slate-700 font-medium">
              {block9.slice(0, 10).map((row, idx) => (
                <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-teal-50/30"}>
                  <td className="py-0.5 px-2 font-bold text-slate-900 border-r border-teal-100 truncate">
                    {row.application}
                  </td>
                  <td className="py-0.5 px-2 text-teal-950 truncate">
                    {row.scienceBehindIt}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Block 10: Problem-Solving Map */}
      <div className="col-span-12 md:col-span-4 rounded-xl border border-amber-300 bg-white p-3 flex flex-col justify-between gap-1.5 shadow-2xs">
        <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#004e89] text-white text-[10.5px] font-black tracking-wide w-fit">
          <span className="w-4 h-4 rounded-full bg-white text-[#004e89] flex items-center justify-center text-[10px] font-black shrink-0">
            10
          </span>
          <span>PROBLEM-SOLVING MAP</span>
        </div>

        <div className="flex flex-col gap-1.5 mt-1">
          {block10.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2 p-1.5 rounded-lg border border-slate-100 bg-slate-50/60"
            >
              <div className="p-1 rounded-md bg-white border border-slate-200 shadow-2xs">
                {getIcon(item.iconType)}
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-[8.5px] text-slate-500 block truncate font-medium">
                  {item.scenarioKeywords}
                </span>
                <span
                  className="text-[9.5px] font-bold text-indigo-950 block truncate font-serif"
                  dangerouslySetInnerHTML={{
                    __html: renderKatex(item.formulaOrRule, false),
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
