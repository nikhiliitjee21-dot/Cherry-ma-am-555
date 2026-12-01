import React from "react";
import {
  CyclopropaneSVG,
  CyclobutaneSVG,
  CyclohexaneSVG,
  CyclopenteneSVG,
  CyclohexeneSVG,
  BenzeneSVG,
  TolueneSVG,
  XyleneSVG,
} from "../NomenclatureChemicalStructuresSVG";

export const NomenclatureCyclicAromaticRow: React.FC = () => {
  return (
    <div className="grid grid-cols-2 gap-2 text-left shrink-0">
      {/* Section 6: Cyclic Hydrocarbons */}
      <div className="bg-slate-50 border border-slate-200/90 rounded-xl p-2 flex flex-col gap-1 shadow-2xs">
        <div className="bg-[#0B3B60] text-white text-[10px] font-black px-2 py-0.5 rounded-md uppercase tracking-wide inline-block">
          6. CYCLIC HYDROCARBONS
        </div>
        <div className="grid grid-cols-2 gap-1.5 text-[8.5px]">
          <div className="bg-white p-1.5 rounded-lg border border-slate-200">
            <span className="font-bold text-slate-900 block text-[9px]">(A) Cycloalkanes (single)</span>
            <span className="text-slate-500 block text-[8px] mb-1">CₙH₂ₙ | -cyclo + alkane</span>
            <div className="grid grid-cols-3 gap-1 text-center font-semibold text-[8px] pt-0.5">
              <div><CyclopropaneSVG /><span className="block mt-0.5 text-slate-700">Propane (C₃H₆)</span></div>
              <div><CyclobutaneSVG /><span className="block mt-0.5 text-slate-700">Butane (C₄H₈)</span></div>
              <div><CyclohexaneSVG /><span className="block mt-0.5 text-slate-700">Hexane (C₆H₁₂)</span></div>
            </div>
          </div>
          <div className="bg-white p-1.5 rounded-lg border border-slate-200">
            <span className="font-bold text-slate-900 block text-[9px]">(B) Cycloalkenes (double)</span>
            <span className="text-slate-500 block text-[8px] mb-1">CₙH₂ₙ₋₂ | -cyclo + ene</span>
            <div className="grid grid-cols-2 gap-1 text-center font-semibold text-[8px] pt-0.5">
              <div><CyclopenteneSVG /><span className="block mt-0.5 text-slate-700">Pentene (C₅H₈)</span></div>
              <div><CyclohexeneSVG /><span className="block mt-0.5 text-slate-700">Hexene (C₆H₁₀)</span></div>
            </div>
          </div>
        </div>
      </div>

      {/* Section 7: Aromatic Hydrocarbons */}
      <div className="bg-slate-50 border border-slate-200/90 rounded-xl p-2 flex flex-col gap-1 shadow-2xs">
        <div className="bg-[#4C1D95] text-white text-[10px] font-black px-2 py-0.5 rounded-md uppercase tracking-wide inline-block">
          7. AROMATIC HYDROCARBONS
        </div>
        <p className="text-[8.5px] text-slate-600 font-semibold">
          Formula: <span className="font-mono text-purple-700 font-bold">CₙH₂ₙ₋₆</span> | Suffix: <b>-benzene</b> (Hückel 4n+2 π electrons)
        </p>
        <div className="grid grid-cols-3 gap-1 text-center font-semibold text-[8px] bg-white p-1.5 rounded-lg border border-slate-200">
          <div><BenzeneSVG /><span className="block mt-0.5 text-slate-700 font-bold">Benzene (C₆H₆)</span></div>
          <div><TolueneSVG /><span className="block mt-0.5 text-slate-700 font-bold">Toluene (C₇H₈)</span></div>
          <div><XyleneSVG /><span className="block mt-0.5 text-slate-700 font-bold">o-Xylene (C₈H₁₀)</span></div>
        </div>
      </div>
    </div>
  );
};
