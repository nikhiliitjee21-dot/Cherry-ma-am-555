import React from "react";

export const NomenclatureTypesIupacRow: React.FC = () => {
  return (
    <div className="grid grid-cols-2 gap-2 text-left shrink-0">
      {/* Section 1: Types of Hydrocarbons */}
      <div className="bg-slate-50 border border-slate-200/90 rounded-xl p-2.5 flex flex-col gap-1.5 shadow-2xs">
        <div className="flex items-center justify-between">
          <span className="bg-[#0B3B60] text-white text-[10.5px] font-black px-2 py-0.5 rounded-md uppercase tracking-wide inline-block">
            1. TYPES OF HYDROCARBONS
          </span>
          <span className="text-[8.5px] font-bold text-slate-400 uppercase tracking-wider">Classification</span>
        </div>
        <p className="text-[9.5px] text-slate-600 font-medium leading-tight">
          Hydrocarbons are organic compounds composed solely of C and H, categorized by chain geometry:
        </p>
        <div className="grid grid-cols-2 gap-2 text-[9px] pt-0.5">
          <div className="bg-sky-50 border border-sky-200/80 rounded-lg p-2 flex flex-col justify-between">
            <div>
              <span className="font-bold text-sky-950 block text-[10px]">(A) Aliphatic</span>
              <span className="text-sky-700 text-[8.5px] block mb-1.5">(Open chain / non-cyclic)</span>
              <ul className="space-y-1 text-slate-700">
                <li>• <b>Alkanes</b> (single C–C bonds)</li>
                <li>• <b>Alkenes</b> (double C=C bonds)</li>
                <li>• <b>Alkynes</b> (triple C≡C bonds)</li>
              </ul>
            </div>
          </div>
          <div className="bg-emerald-50 border border-emerald-200/80 rounded-lg p-2 flex flex-col justify-between">
            <div>
              <span className="font-bold text-emerald-950 block text-[10px]">(B) Cyclic</span>
              <span className="text-emerald-700 text-[8.5px] block mb-1.5">(Closed ring system)</span>
              <ul className="space-y-1 text-slate-700">
                <li>• <b>Cycloalkanes</b> (saturated ring)</li>
                <li>• <b>Cycloalkenes</b> (unsaturated ring)</li>
                <li>• <b>Aromatic</b> (delocalized π-electrons)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Section 2: Basic Structure of an IUPAC Name */}
      <div className="bg-slate-50 border border-slate-200/90 rounded-xl p-2.5 flex flex-col gap-1.5 shadow-2xs">
        <div className="flex items-center justify-between">
          <span className="bg-[#3B1F76] text-white text-[10.5px] font-black px-2 py-0.5 rounded-md uppercase tracking-wide inline-block">
            2. BASIC STRUCTURE OF AN IUPAC NAME
          </span>
          <span className="text-[8.5px] font-bold text-slate-400 uppercase tracking-wider">Formula Syntax</span>
        </div>
        <div className="flex items-center justify-between gap-1 text-[9.5px] font-bold text-center bg-white p-1.5 rounded-lg border border-slate-200 shadow-2xs">
          <span className="bg-rose-50 text-rose-800 border border-rose-200 px-1.5 py-1 rounded flex-1">Prefix</span>
          <span className="text-slate-400 font-bold">+</span>
          <span className="bg-sky-50 text-sky-800 border border-sky-200 px-1.5 py-1 rounded flex-1">Word root</span>
          <span className="text-slate-400 font-bold">+</span>
          <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 px-1.5 py-1 rounded flex-1">1° suffix</span>
          <span className="text-slate-400 font-bold">+</span>
          <span className="bg-amber-50 text-amber-800 border border-amber-200 px-1.5 py-1 rounded flex-1">(2° suffix)</span>
        </div>
        <div className="flex items-center justify-between gap-1 text-[9.5px] font-mono font-bold text-center bg-white p-1.5 rounded-lg border border-slate-200">
          <span className="text-rose-700 flex-1">2-methyl</span>
          <span className="text-slate-400">+</span>
          <span className="text-sky-700 flex-1">pent</span>
          <span className="text-slate-400">+</span>
          <span className="text-emerald-700 flex-1">-ane</span>
          <span className="text-slate-400">+</span>
          <span className="text-slate-400 italic font-sans font-normal text-[8.5px] flex-1">(none)</span>
        </div>
        <div className="bg-indigo-50/70 border border-indigo-100 rounded-lg p-2 text-[9px] leading-relaxed">
          <span className="font-bold text-indigo-950 block text-[9.5px] mb-0.5">Example: 2-methylpentane</span>
          <div className="grid grid-cols-3 gap-1 text-[8.5px] text-slate-700">
            <span>• <b className="text-rose-700">2-methyl</b>: substituent at C-2</span>
            <span>• <b className="text-sky-700">pent</b>: 5 carbons in parent chain</span>
            <span>• <b className="text-emerald-700">-ane</b>: saturated alkane</span>
          </div>
        </div>
      </div>
    </div>
  );
};
