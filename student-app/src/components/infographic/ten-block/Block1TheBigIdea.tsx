import React from "react";
import { BigIdeaBlockData } from "../../../types/posterArchitectureTypes";

export interface Block1TheBigIdeaProps {
  data: BigIdeaBlockData;
}

export const Block1TheBigIdea: React.FC<Block1TheBigIdeaProps> = ({ data }) => {
  const chainColors: Record<string, string> = {
    blue: "bg-blue-600 text-white",
    sky: "bg-sky-500 text-white",
    amber: "bg-amber-500 text-white",
    orange: "bg-orange-500 text-white",
    indigo: "bg-indigo-600 text-white",
    purple: "bg-purple-600 text-white",
    rose: "bg-rose-500 text-white",
    teal: "bg-teal-600 text-white",
  };

  return (
    <div className="rounded-xl border border-blue-200/90 bg-white p-3.5 flex flex-col justify-between gap-2.5 shadow-2xs h-full">
      {/* Header Pill: ❶ THE BIG IDEA */}
      <div className="flex items-center gap-2">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#0b2d52] text-white text-[11px] font-black tracking-wide">
          <span className="w-4 h-4 rounded-full bg-white text-[#0b2d52] flex items-center justify-center text-[10px] font-black shrink-0">
            1
          </span>
          <span>THE BIG IDEA</span>
        </div>
      </div>

      <p className="text-[11px] text-slate-700 font-medium">
        The entire chapter can be understood as one connected chain:
      </p>

      {/* Connected Chain Flow */}
      <div className="flex flex-wrap items-center gap-1 py-1">
        {data.connectedChain.map((chip, idx) => (
          <React.Fragment key={idx}>
            <span
              className={`px-2 py-0.5 rounded-md text-[10px] font-bold tracking-tight uppercase shadow-2xs ${
                chainColors[chip.color || "blue"] || "bg-blue-600 text-white"
              }`}
            >
              {chip.label}
            </span>
            {idx < data.connectedChain.length - 1 && (
              <span className="text-slate-400 font-bold text-xs">➔</span>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Main Content & Isometric Graphic */}
      <div className="grid grid-cols-12 gap-2 pt-1 items-center border-t border-slate-100">
        {/* Definition & Bullets */}
        <div className="col-span-7 flex flex-col gap-1">
          <span className="text-[11px] font-bold text-blue-950">
            Force
          </span>
          <p className="text-[10px] text-slate-600 leading-snug">
            A force is a push or pull that can:
          </p>
          <ul className="text-[10px] text-slate-700 space-y-0.5 pl-1.5">
            {data.definitionBullets.map((bullet, idx) => (
              <li key={idx} className="flex items-start gap-1">
                <span className="text-blue-500 font-black">•</span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Isometric Push / Pull Box Diagram */}
        <div className="col-span-5 flex flex-col items-center justify-center bg-sky-50/50 rounded-lg p-2 border border-sky-100/80">
          <span className="text-[9px] font-bold text-rose-600 uppercase tracking-wider mb-1">
            {data.pushPullLabel || "Push / Pull"}
          </span>
          <svg
            className="w-full h-16"
            viewBox="0 0 160 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Wooden Box Isometric */}
            <path
              d="M 60 30 L 115 30 L 140 16 L 85 16 Z"
              fill="#fbbf24"
              stroke="#b45309"
              strokeWidth="1.5"
            />
            <path
              d="M 60 30 L 115 30 L 115 72 L 60 72 Z"
              fill="#f59e0b"
              stroke="#b45309"
              strokeWidth="1.5"
            />
            <path
              d="M 115 30 L 140 16 L 140 58 L 115 72 Z"
              fill="#d97706"
              stroke="#b45309"
              strokeWidth="1.5"
            />
            {/* Box seam details */}
            <line x1="88" y1="30" x2="88" y2="72" stroke="#b45309" strokeWidth="1" strokeDasharray="2,2" />

            {/* Person Hands pushing */}
            <path
              d="M 32 46 C 40 40, 48 42, 58 45"
              stroke="#3b82f6"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M 28 58 C 38 52, 46 54, 58 52"
              stroke="#3b82f6"
              strokeWidth="3.5"
              strokeLinecap="round"
            />

            {/* Red Force Vector Arrow */}
            <line
              x1="65"
              y1="22"
              x2="105"
              y2="22"
              stroke="#dc2626"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <polygon points="105,18 114,22 105,26" fill="#dc2626" />
          </svg>
        </div>
      </div>
    </div>
  );
};
