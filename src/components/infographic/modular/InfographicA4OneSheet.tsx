import React from "react";
import { UnifiedPosterData } from "../../../types/unifiedInfographicTypes";
import { NomenclatureA4Sheet } from "./sheets/NomenclatureA4Sheet";
import { RespirationA4Sheet } from "./sheets/RespirationA4Sheet";
import { DynamicPublicationA4Sheet } from "./sheets/DynamicPublicationA4Sheet";
import { renderKatexNode } from "../katexUtils";

export interface InfographicA4OneSheetProps {
  data: UnifiedPosterData;
  posterRef?: React.RefObject<HTMLDivElement | null>;
  renderKatex?: (latex: string, displayMode?: boolean) => React.ReactNode;
  onStartLecture?: (topic: string) => void;
  onOpenZoom?: (imageUrl: string) => void;
}

export const InfographicA4OneSheet: React.FC<InfographicA4OneSheetProps> = ({
  data,
  posterRef,
  renderKatex = renderKatexNode,
  onStartLecture,
  onOpenZoom,
}) => {
  const combinedText = `${data.heroHeader?.title || ""} ${data.heroHeader?.subtitle || ""} ${data.domain || ""}`.toLowerCase();

  // 1. Organic Chemistry / Nomenclature
  const isNomenclature =
    combinedText.includes("nomenclat") ||
    combinedText.includes("hydrocarbon") ||
    combinedText.includes("organic") ||
    combinedText.includes("carbon") ||
    combinedText.includes("iupac") ||
    combinedText.includes("alkane") ||
    combinedText.includes("alkene") ||
    combinedText.includes("alkyne");

  if (isNomenclature) {
    return <NomenclatureA4Sheet posterRef={posterRef} />;
  }

  // 2. Biology: Respiration & The 4-Second Journey of Air
  const isRespiration =
    combinedText.includes("respirat") ||
    combinedText.includes("breath") ||
    combinedText.includes("alveol") ||
    combinedText.includes("journey of air");

  if (isRespiration) {
    return <RespirationA4Sheet posterRef={posterRef} renderKatex={renderKatex} />;
  }

  // 3. Dynamic Balanced Publication Sheet for all other topics
  return (
    <DynamicPublicationA4Sheet
      data={data}
      posterRef={posterRef}
      renderKatex={renderKatex}
      onStartLecture={onStartLecture}
      onOpenZoom={onOpenZoom}
    />
  );
};
