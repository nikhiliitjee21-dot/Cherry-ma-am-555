import React from "react";
import {
  MediumPhenomenonBlockData,
  WhyInvestigationBlockData,
  ParameterSensitivityBlockData,
} from "../../../types/posterArchitectureTypes";

export interface Block567FluidsAndDensityRowProps {
  block5: MediumPhenomenonBlockData;
  block6: WhyInvestigationBlockData;
  block7: ParameterSensitivityBlockData;
}

export const Block567FluidsAndDensityRow: React.FC<Block567FluidsAndDensityRowProps> = ({
  block5,
  block6,
  block7,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch w-full">
      {/* Block 5 (Col 1 ~35%): Liquid Pressure */}
      <div className="col-span-12 md:col-span-4 rounded-xl border border-sky-300 bg-white p-3 flex flex-col justify-between gap-1.5 shadow-2xs">
        <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#005f73] text-white text-[10.5px] font-black tracking-wide w-fit">
          <span className="w-4 h-4 rounded-full bg-white text-[#005f73] flex items-center justify-center text-[10px] font-black shrink-0">
            5
          </span>
          <span className="truncate">{block5.title}</span>
        </div>

        <div className="grid grid-cols-12 gap-1 items-center">
          <div className="col-span-7 text-[9.5px] text-slate-700 leading-tight">
            {block5.directionalRules.map((r, i) => (
              <p key={i} className="font-medium">{r}</p>
            ))}
          </div>

          {/* Liquid Pressure In All Directions SVG */}
          <div className="col-span-5 flex flex-col items-center">
            <svg className="w-16 h-16" viewBox="0 0 60 60" fill="none">
              <circle cx="30" cy="30" r="18" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
              {/* Radial Inward Arrows */}
              <line x1="30" y1="5" x2="30" y2="18" stroke="#0284c7" strokeWidth="1.5" />
              <polygon points="28,18 30,22 32,18" fill="#0284c7" />
              <line x1="30" y1="55" x2="30" y2="42" stroke="#0284c7" strokeWidth="1.5" />
              <polygon points="28,42 30,38 32,42" fill="#0284c7" />
              <line x1="5" y1="30" x2="18" y2="30" stroke="#0284c7" strokeWidth="1.5" />
              <polygon points="18,28 22,30 18,32" fill="#0284c7" />
              <line x1="55" y1="30" x2="42" y2="30" stroke="#0284c7" strokeWidth="1.5" />
              <polygon points="42,28 38,30 42,32" fill="#0284c7" />
            </svg>
            <span className="text-[7.5px] text-sky-800 font-bold text-center leading-none mt-0.5">
              Pressure acts in all directions
            </span>
          </div>
        </div>

        <div className="bg-sky-50/60 p-2 rounded-lg border border-sky-100 text-[9px] text-slate-700 space-y-1">
          <p className="font-bold text-slate-900 leading-tight">Two major factors:</p>
          <p className="leading-tight">{block5.majorFactors[0]}</p>
        </div>

        <div className="bg-emerald-50/70 p-2 rounded-lg border border-emerald-200 text-[9px] text-emerald-950">
          <span className="font-black uppercase tracking-wider block mb-0.5">Therefore:</span>
          {block5.thereforePoints.map((tp, idx) => (
            <p key={idx} className="font-bold leading-tight">• {tp}</p>
          ))}
        </div>
      </div>

      {/* Block 6 (Col 2 ~35%): Why Does Bottom Hole Shoot Farther? */}
      <div className="col-span-12 md:col-span-4 rounded-xl border border-indigo-200 bg-white p-3 flex flex-col justify-between gap-1.5 shadow-2xs">
        <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#2e1065] text-white text-[10.5px] font-black tracking-wide w-fit">
          <span className="w-4 h-4 rounded-full bg-white text-[#2e1065] flex items-center justify-center text-[10px] font-black shrink-0">
            6
          </span>
          <span className="truncate">{block6.question}</span>
        </div>

        {/* Dual Jet Container SVG */}
        <div className="flex items-center justify-center py-0.5">
          <svg className="w-44 h-24" viewBox="0 0 180 90" fill="none">
            {/* Cylinder / Container */}
            <rect x="25" y="10" width="40" height="70" rx="3" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
            <line x1="25" y1="20" x2="65" y2="20" stroke="#0284c7" strokeWidth="1" strokeDasharray="2,2" />
            {/* Liquid level wave */}
            <path d="M 25 22 Q 35 19 45 22 T 65 22" stroke="#0284c7" strokeWidth="1.5" />

            {/* Top Hole and Jet */}
            <circle cx="65" cy="35" r="2" fill="#0284c7" />
            <path d="M 65 35 Q 90 38 100 65" stroke="#38bdf8" strokeWidth="2" fill="none" strokeDasharray="3,2" />
            <text x="105" y="32" fontSize="7.5" fill="#0369a1" fontWeight="bold">Top hole</text>
            <text x="105" y="40" fontSize="6.5" fill="#64748b">(weaker jet)</text>

            {/* Bottom Hole and Farther Jet */}
            <circle cx="65" cy="65" r="2.5" fill="#0284c7" />
            <path d="M 65 65 Q 115 65 145 80" stroke="#0284c7" strokeWidth="2.5" fill="none" />
            <text x="110" y="58" fontSize="7.5" fill="#0284c7" fontWeight="bold">Bottom hole</text>
            <text x="110" y="66" fontSize="6.5" fill="#0284c7" fontWeight="bold">(stronger/farther)</text>

            {/* Ground line */}
            <line x1="15" y1="80" x2="165" y2="80" stroke="#94a3b8" strokeWidth="1.5" />
          </svg>
        </div>

        <p className="text-[9.5px] text-slate-700 font-medium leading-tight">
          {block6.heightReason}
        </p>

        <div className="bg-amber-50/70 p-2 rounded-lg border border-amber-200 text-[9px] text-amber-950">
          <span className="font-black uppercase tracking-wider block mb-0.5">Therefore:</span>
          <p className="font-bold leading-tight">• {block6.thereforeRule}</p>
        </div>

        <div className="bg-purple-50 p-1.5 rounded-lg border border-purple-200 text-[8.5px] font-bold text-purple-900 leading-tight">
          {block6.practicalApplicationNote}
        </div>
      </div>

      {/* Block 7 (Col 3 ~30%): Density Insight */}
      <div className="col-span-12 md:col-span-4 rounded-xl border border-teal-300 bg-white p-3 flex flex-col justify-between gap-1.5 shadow-2xs">
        <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#0f766e] text-white text-[10.5px] font-black tracking-wide w-fit">
          <span className="w-4 h-4 rounded-full bg-white text-[#0f766e] flex items-center justify-center text-[10px] font-black shrink-0">
            7
          </span>
          <span>{block7.title}</span>
        </div>

        <p className="text-[9.5px] text-slate-700 font-medium leading-tight">
          {block7.coreRule}
        </p>

        {/* Dual Beakers SVG */}
        <div className="flex items-center justify-center gap-4 py-1">
          {/* Beaker 1: Water */}
          <div className="flex flex-col items-center">
            <svg className="w-16 h-18" viewBox="0 0 50 55" fill="none">
              <rect x="10" y="5" width="30" height="45" rx="3" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
              <line x1="10" y1="18" x2="40" y2="18" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3,2" />
              <circle cx="25" cy="40" r="3" fill="#0284c7" />
            </svg>
            <span className="text-[8px] font-bold text-slate-700 mt-0.5">Water</span>
            <span className="text-[7px] text-slate-500">(lower density)</span>
          </div>

          {/* Beaker 2: Concentrated Sugar / Dense Liquid */}
          <div className="flex flex-col items-center">
            <svg className="w-16 h-18" viewBox="0 0 50 55" fill="none">
              <rect x="10" y="5" width="30" height="45" rx="3" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2" />
              <line x1="10" y1="18" x2="40" y2="18" stroke="#14b8a6" strokeWidth="2" />
              {/* Density dots */}
              <circle cx="20" cy="28" r="1.5" fill="#0f766e" />
              <circle cx="30" cy="28" r="1.5" fill="#0f766e" />
              <circle cx="25" cy="36" r="1.5" fill="#0f766e" />
              <circle cx="20" cy="42" r="1.5" fill="#0f766e" />
              <circle cx="30" cy="42" r="1.5" fill="#0f766e" />
            </svg>
            <span className="text-[8px] font-bold text-teal-900 mt-0.5">Dense Solution</span>
            <span className="text-[7px] text-teal-600">(higher density)</span>
          </div>
        </div>

        <div className="bg-teal-50/70 p-2 rounded-lg border border-teal-200 text-[9px] text-teal-950 font-bold leading-tight">
          <span className="text-teal-700 block uppercase text-[8px] tracking-wider mb-0.5">So:</span>
          {block7.deduction}
        </div>

        <p className="text-[8.5px] text-slate-600 leading-tight italic bg-slate-50 p-1.5 rounded border border-slate-100">
          {block7.realWorldNote}
        </p>
      </div>
    </div>
  );
};
