import React from "react";
import { NomenclatureHeaderBanner } from "./nomenclature/NomenclatureHeaderBanner";
import { NomenclatureTypesIupacRow } from "./nomenclature/NomenclatureTypesIupacRow";
import { NomenclatureHomologousRow } from "./nomenclature/NomenclatureHomologousRow";
import { NomenclatureCyclicAromaticRow } from "./nomenclature/NomenclatureCyclicAromaticRow";
import { NomenclatureStepsExamplesRow } from "./nomenclature/NomenclatureStepsExamplesRow";
import { NomenclatureBottomTrickBar } from "./nomenclature/NomenclatureBottomTrickBar";

export interface NomenclatureA4SheetProps {
  posterRef?: React.RefObject<HTMLDivElement | null>;
}

/**
 * Publication-Grade A4 Infographic Sheet for Hydrocarbons & IUPAC Nomenclature
 * Perfectly proportioned (820px × 1160px) with balanced vertical layout and zero voids.
 */
export const NomenclatureA4Sheet: React.FC<NomenclatureA4SheetProps> = ({ posterRef }) => {
  return (
    <div
      ref={posterRef}
      data-poster-root="true"
      className="w-[820px] min-w-[820px] max-w-[820px] h-[1160px] min-h-[1160px] max-h-[1160px] bg-white text-slate-900 rounded-3xl border border-slate-200/90 shadow-2xl p-3.5 flex flex-col justify-between gap-2 relative overflow-hidden box-border font-sans select-none"
      style={{ width: "820px", height: "1160px", maxHeight: "1160px", aspectRatio: "820 / 1160" }}
    >
      {/* 1. Header Banner */}
      <NomenclatureHeaderBanner />

      {/* 2. Row 1: Types of Hydrocarbons + IUPAC Architecture */}
      <NomenclatureTypesIupacRow />

      {/* 3. Row 2: Alkanes, Alkenes, Alkynes Homologous Series Tables */}
      <NomenclatureHomologousRow />

      {/* 4. Row 3: Cyclic & Aromatic Hydrocarbons Vector Structures */}
      <NomenclatureCyclicAromaticRow />

      {/* 5. Row 4: Steps to Name, 6 Worked Examples, Exam Rules & Traps */}
      <NomenclatureStepsExamplesRow />

      {/* 6. Bottom Quick Memory Trick Bar */}
      <NomenclatureBottomTrickBar />
    </div>
  );
};
