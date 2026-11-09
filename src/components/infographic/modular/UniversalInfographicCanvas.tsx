import React from "react";
import { UnifiedPosterData } from "../../../types/unifiedInfographicTypes";
import { InfographicA4OneSheet } from "./InfographicA4OneSheet";
import { InfographicMobileDeckView } from "./InfographicMobileDeckView";
import { renderKatexNode } from "../katexUtils";

export interface UniversalInfographicCanvasProps {
  data: UnifiedPosterData;
  posterRef: React.RefObject<HTMLDivElement | null>;
  renderKatex?: (latex: string, displayMode?: boolean) => React.ReactNode;
  zoomLevel: number;
  displayMode: "a4_sheet" | "mobile_cards";
  onToast?: (msg: string) => void;
  onStartLecture?: (topic: string) => void;
  onOpenZoom?: (imageUrl: string) => void;
}

export const UniversalInfographicCanvas: React.FC<UniversalInfographicCanvasProps> = ({
  data,
  posterRef,
  renderKatex = renderKatexNode,
  zoomLevel,
  displayMode,
  onToast,
  onStartLecture,
  onOpenZoom,
}) => {
  if (displayMode === "mobile_cards") {
    return (
      <div className="w-full px-2 sm:px-4 py-2 flex flex-col items-center">
        <InfographicMobileDeckView
          data={data}
          renderKatex={renderKatex}
          onToast={onToast}
          onStartLecture={onStartLecture}
        />
        {/* Hidden A4 Sheet in DOM for background export/print if user downloads from mobile mode */}
        <div style={{ position: "fixed", left: "-99999px", top: 0, width: "820px", overflow: "visible", pointerEvents: "none", zIndex: -9999 }}>
          <InfographicA4OneSheet
            data={data}
            posterRef={posterRef}
            renderKatex={renderKatex}
            onStartLecture={onStartLecture}
            onOpenZoom={onOpenZoom}
          />
        </div>
      </div>
    );
  }

  // A4 Single-Page Publication Sheet Mode (820px × 1160px Proportional to Reference Infograph)
  return (
    <InfographicA4OneSheet
      data={data}
      posterRef={posterRef}
      renderKatex={renderKatex}
      onStartLecture={onStartLecture}
      onOpenZoom={onOpenZoom}
    />
  );
};

