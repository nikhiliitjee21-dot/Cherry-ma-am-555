import React from "react";

export const NomenclatureHeaderBanner: React.FC = () => {
  return (
    <div className="w-full bg-[#0B2545] rounded-xl px-4 py-2.5 text-white flex items-center justify-between text-center relative border border-slate-900 shrink-0">
      <div className="w-28 text-left italic text-[11px] font-serif leading-tight text-sky-200 hidden sm:block">
        <span>Simple Rules</span>
        <span className="block text-sky-400 font-sans">➔</span>
        <span className="text-amber-200 font-semibold">Systematic Names</span>
      </div>

      <div className="flex-1 px-2">
        <h2 className="text-[11px] font-black tracking-widest text-sky-200 uppercase">NOMENCLATURE OF</h2>
        <h1 className="text-2xl sm:text-[26px] font-black tracking-tight text-white uppercase leading-none my-0.5">
          HYDROCARBONS
        </h1>
        <p className="text-[10px] text-sky-100/90 font-medium max-w-xl mx-auto leading-tight">
          Hydrocarbons are organic compounds containing only carbon (C) and hydrogen (H). They are named systematically according to IUPAC rules.
        </p>
      </div>

      <div className="w-28 text-right italic text-[11px] font-serif leading-tight text-sky-200 hidden sm:block">
        <span>Identify</span>
        <span className="block text-sky-400 font-sans">➔ Number</span>
        <span className="text-emerald-300 font-semibold">➔ Name</span>
      </div>
    </div>
  );
};
