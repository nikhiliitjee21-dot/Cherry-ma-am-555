/**
 * HybridVisualCenterpiece.tsx
 * Dual-mode centerpiece component combining AI 3D scientific diagram render and KaTeX vector schematic.
 * Strict < 180 LOC, mobile-first touch ergonomics, and Socratic dark-theme aesthetics.
 */
import React, { useState } from "react";
import { Sparkles, Activity, Maximize2, AlertCircle } from "lucide-react";
import { SchematicDiagramDispatcher } from "./SchematicDiagramDispatcher";
import { useVisualGenerator } from "../../../../features/study/hooks/useVisualGenerator";
import { VisualGenerateButton } from "../../../study/poster/VisualGenerateButton";

export interface HybridVisualCenterpieceProps {
  chapterTitle: string;
  domain?: string;
  moduleTitle?: string;
  onOpenZoom?: (imageUrl: string) => void;
}

export const HybridVisualCenterpiece: React.FC<HybridVisualCenterpieceProps> = ({
  chapterTitle,
  domain = "physics",
  moduleTitle = "",
  onOpenZoom,
}) => {
  const {
    imageUrl,
    isGenerating,
    error,
    isQuota,
    generateVisual,
  } = useVisualGenerator({
    topicTitle: chapterTitle,
    subject: domain,
    aspectRatio: "1:1",
  });

  const [activeTab, setActiveTab] = useState<"schematic" | "3d_render">("schematic");

  // Auto-switch to 3D tab once generated
  React.useEffect(() => {
    if (imageUrl) {
      setActiveTab("3d_render");
    }
  }, [imageUrl]);

  return (
    <div className="w-full h-full flex flex-col justify-between overflow-hidden">
      {/* 1. Header with Mode Switcher */}
      <div className="flex items-center justify-between text-[9px] font-black tracking-wider uppercase text-slate-600 mb-1 px-1">
        <span className="flex items-center gap-1.5 text-indigo-700">
          <span className="w-2 h-2 rounded-full bg-[#796AEF] animate-pulse" />
          {activeTab === "3d_render" ? "3D SCIENTIFIC VISUAL (GEMINI)" : "CONCEPT SCHEMATIC & VECTORS"}
        </span>

        {/* Tab Switcher Pills */}
        <div className="flex items-center gap-0.5 bg-slate-200/80 p-0.5 rounded-lg border border-slate-300/60">
          <button
            type="button"
            onClick={() => setActiveTab("schematic")}
            className={`px-1.5 py-0.5 rounded text-[8px] font-bold transition-all cursor-pointer flex items-center gap-1 ${
              activeTab === "schematic"
                ? "bg-white text-indigo-900 shadow-2xs font-extrabold"
                : "text-slate-600 hover:text-slate-900"
            }`}
            title="View vector schematic diagram"
          >
            <Activity className="w-2.5 h-2.5" />
            <span>Vector</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("3d_render")}
            className={`px-1.5 py-0.5 rounded text-[8px] font-bold transition-all cursor-pointer flex items-center gap-1 ${
              activeTab === "3d_render"
                ? "bg-[#796AEF] text-white shadow-2xs font-extrabold"
                : "text-slate-600 hover:text-slate-900"
            }`}
            title="View or generate 3D scientific model"
          >
            <Sparkles className="w-2.5 h-2.5 text-amber-300" />
            <span>3D Model</span>
            {imageUrl && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />}
          </button>
        </div>
      </div>

      {/* 2. Visual Display Body */}
      <div className="flex-1 min-h-[140px] max-h-[155px] overflow-hidden rounded-lg border border-slate-200/80 relative bg-white flex items-center justify-center">
        {activeTab === "schematic" ? (
          <SchematicDiagramDispatcher
            domain={domain}
            idx={0}
            chapterTitle={chapterTitle}
            moduleTitle={moduleTitle}
          />
        ) : (
          <div className="w-full h-full bg-[#0A1B16] text-white flex flex-col items-center justify-center p-2 relative overflow-hidden">
            {imageUrl ? (
              <div className="relative w-full h-full flex items-center justify-center group">
                <img
                  src={imageUrl}
                  alt={`3D Scientific Model of ${chapterTitle}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain rounded-md filter drop-shadow-md cursor-pointer"
                  onClick={() => onOpenZoom?.(imageUrl)}
                />
                <button
                  type="button"
                  onClick={() => onOpenZoom?.(imageUrl)}
                  className="absolute bottom-1 right-1 p-1 bg-black/60 hover:bg-black/80 text-white rounded-md opacity-75 hover:opacity-100 transition cursor-pointer"
                  title="Fullscreen zoom"
                >
                  <Maximize2 className="w-3 h-3 text-amber-300" />
                </button>
              </div>
            ) : (
              <div className="text-center p-2 flex flex-col items-center justify-center gap-1.5">
                <div className="w-8 h-8 rounded-full bg-indigo-500/20 border border-indigo-400/40 flex items-center justify-center text-amber-300 shadow-inner">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="text-[10px] font-bold text-slate-100 leading-tight">
                  Photorealistic 3D Render
                </div>
                <p className="text-[8.5px] text-slate-300 max-w-[190px] leading-tight">
                  Generate dark-canvas 3D physics simulation with glowing vectors.
                </p>

                {error && (
                  <div className="text-[8px] text-rose-300 flex items-center gap-1 px-1.5 py-0.5 rounded bg-rose-950/60 border border-rose-800">
                    <AlertCircle className="w-2.5 h-2.5 shrink-0" />
                    <span className="truncate max-w-[160px]">{isQuota ? "Quota full. Use Vector." : error}</span>
                  </div>
                )}

                <VisualGenerateButton
                  hasVisual={Boolean(imageUrl)}
                  isGenerating={isGenerating}
                  onGenerate={() => generateVisual(false)}
                  compact
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
