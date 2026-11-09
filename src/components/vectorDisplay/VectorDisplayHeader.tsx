import React from "react";
import { RenderMode } from "./types";

export interface VectorDisplayHeaderProps {
  onResetAnimation?: () => void;
  onDownload?: () => void;
  onOpenZoomModal?: () => void;
  isLightBg?: boolean;
  isScribbleActive?: boolean;
  renderMode?: RenderMode;
  onToggleScribble?: () => void;
  onToggleRenderMode?: () => void;
  index?: number;
}

/**
 * VectorDisplayHeader
 * Clean slate header for SVG diagram card.
 * Action icons (download, expand, replay) removed per user design request to keep cards clean.
 */
export const VectorDisplayHeader: React.FC<VectorDisplayHeaderProps> = () => {
  return null;
};

