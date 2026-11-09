import React from "react";
import { ExtremeCasesBlockData } from "../../../types/posterArchitectureTypes";

export interface Block4SmallAreaHighPressureProps {
  data: ExtremeCasesBlockData;
}

export const Block4SmallAreaHighPressure: React.FC<Block4SmallAreaHighPressureProps> = ({
  data,
}) => {
  return (
    <div className="rounded-xl border border-sky-200/90 bg-white p-3.5 flex flex-col justify-between gap-2 shadow-2xs h-full">
      {/* Header Pill: ❹ SMALL AREA = HIGH PRESSURE */}
      <div className="flex items-center gap-2">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#004e89] text-white text-[11px] font-black tracking-wide">
          <span className="w-4 h-4 rounded-full bg-white text-[#004e89] flex items-center justify-center text-[10px] font-black shrink-0">
            4
          </span>
          <span>{data.title}</span>
        </div>
      </div>

      {/* Dual Contrast Cards: High Pressure vs Low Pressure */}
      <div className="grid grid-cols-12 gap-2.5 items-stretch">
        {/* High Pressure Card */}
        <div className="col-span-6 rounded-lg border border-rose-200 bg-rose-50/30 p-2 flex flex-col justify-between gap-1.5">
          <div>
            <span className="px-2 py-0.5 rounded bg-rose-600 text-white font-bold text-[9.5px] uppercase tracking-wider block mb-1 text-center">
              {data.highRegime.badge}
            </span>
            <p className="text-[9.5px] font-bold text-rose-950 leading-tight mb-1">
              {data.highRegime.condition}
            </p>
            <span className="text-[9px] font-bold text-slate-500 uppercase block mb-0.5">
              Examples:
            </span>
            <ul className="text-[9px] text-slate-700 space-y-0.5 pl-1 font-medium">
              {data.highRegime.examples.map((ex, idx) => (
                <li key={idx} className="flex items-start gap-1">
                  <span className="text-rose-500 font-bold">•</span>
                  <span>{ex}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Low Pressure Card */}
        <div className="col-span-6 rounded-lg border border-emerald-200 bg-emerald-50/30 p-2 flex flex-col justify-between gap-1.5">
          <div>
            <span className="px-2 py-0.5 rounded bg-emerald-600 text-white font-bold text-[9.5px] uppercase tracking-wider block mb-1 text-center">
              {data.lowRegime.badge}
            </span>
            <p className="text-[9.5px] font-bold text-emerald-950 leading-tight mb-1">
              {data.lowRegime.condition}
            </p>
            <span className="text-[9px] font-bold text-slate-500 uppercase block mb-0.5">
              Examples:
            </span>
            <ul className="text-[9px] text-slate-700 space-y-0.5 pl-1 font-medium">
              {data.lowRegime.examples.map((ex, idx) => (
                <li key={idx} className="flex items-start gap-1">
                  <span className="text-emerald-500 font-bold">•</span>
                  <span>{ex}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Real-Life Physical Vector Illustrations Row */}
      <div className="grid grid-cols-4 gap-2 pt-1 border-t border-slate-100 text-center items-center">
        {/* 1. Nail */}
        <div className="flex flex-col items-center">
          <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none">
            <rect x="14" y="6" width="12" height="3" rx="1" fill="#475569" />
            <polygon points="18,9 22,9 21,30 19,30" fill="#64748b" />
            <polygon points="19,30 21,30 20,36" fill="#94a3b8" />
          </svg>
          <span className="text-[8px] font-bold text-slate-600 mt-0.5">Nail</span>
        </div>

        {/* 2. Push Pin */}
        <div className="flex flex-col items-center">
          <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none">
            <path d="M16 6 L24 6 L22 14 L26 20 L14 20 L18 14 Z" fill="#dc2626" />
            <line x1="20" y1="20" x2="20" y2="35" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span className="text-[8px] font-bold text-slate-600 mt-0.5">Push pin</span>
        </div>

        {/* 3. Camel's Foot */}
        <div className="flex flex-col items-center">
          <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none">
            <ellipse cx="20" cy="28" rx="14" ry="7" fill="#d97706" />
            <path d="M14 10 L14 24 M26 10 L26 24" stroke="#b45309" strokeWidth="3" strokeLinecap="round" />
            <circle cx="16" cy="28" r="2" fill="#78350f" />
            <circle cx="24" cy="28" r="2" fill="#78350f" />
          </svg>
          <span className="text-[8px] font-bold text-slate-600 mt-0.5">Camel's foot</span>
        </div>

        {/* 4. Ski */}
        <div className="flex flex-col items-center">
          <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none">
            <path d="M6 24 Q 24 23 32 16 Q 36 12 38 10" stroke="#0284c7" strokeWidth="3" strokeLinecap="round" fill="none" />
            <rect x="18" y="16" width="6" height="7" rx="1" fill="#0369a1" />
          </svg>
          <span className="text-[8px] font-bold text-slate-600 mt-0.5">Ski</span>
        </div>
      </div>
    </div>
  );
};
