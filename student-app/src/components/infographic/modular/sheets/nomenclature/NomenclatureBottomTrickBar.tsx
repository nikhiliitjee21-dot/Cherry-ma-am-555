import React from "react";
import { Lightbulb } from "lucide-react";

export const NomenclatureBottomTrickBar: React.FC = () => {
  return (
    <div className="w-full bg-[#0B2545] rounded-xl px-3 py-2 text-white flex items-center justify-between gap-2 shrink-0 border border-slate-900 text-left shadow-md">
      <div className="flex items-center gap-2 min-w-0 flex-1">
        <span className="p-1 rounded-md bg-amber-400/20 text-amber-300 shrink-0">
          <Lightbulb className="w-4 h-4 fill-amber-300" />
        </span>
        <div className="min-w-0 flex-1">
          <span className="text-[9.5px] font-mono font-black text-amber-300 uppercase tracking-wider block">
            QUICK MEMORY TRICK
          </span>
          <span className="text-[10px] font-bold tracking-tight text-sky-100 block whitespace-nowrap">
            “CHAIN ➔ NUMBER ➔ BOND ➔ SUBSTITUENT ➔ SUFFIX ➔ ALPHABET ➔ PUNCTUATION”
          </span>
        </div>
      </div>

      <div className="shrink-0 bg-white text-slate-900 px-3 py-1 rounded-full shadow-md transform rotate-[-1.5deg] border border-amber-300">
        <span className="text-[10px] font-black text-[#0B2545] tracking-tight block">
          Name it right, think it systematic!
        </span>
      </div>
    </div>
  );
};
