/**
 * BootcampDiagramViewer.tsx
 * Ultra-Clean Mobile-First Universal Diagram & Image Viewer for EDURACT Maths Bootcamp.
 * 100% Brand Color Aligned (#796AEF, #10B981, #F59E0B, #1E1B4B).
 * 
 * Features:
 * - Hybrid rendering: Supports both vector SVGs (diagramSvg) and raster images (diagramUrl)
 * - Tap-to-Zoom / Fullscreen Lightbox modal for high-detail geometry inspection on mobile
 * - Image loading skeleton and error fallback
 * - KaTeX math-enabled captions
 */
import React, { useState } from "react";
import { Maximize2, X, ImageOff, ZoomIn } from "lucide-react";
import { renderTextWithKatex } from "../infographic/katexUtils";

interface BootcampDiagramViewerProps {
  diagramSvg?: string;
  diagramUrl?: string;
  diagramCaption?: string;
  className?: string;
  compact?: boolean;
}

const MathSpan: React.FC<{ text: string; className?: string }> = ({ text, className }) => (
  <span className={className} dangerouslySetInnerHTML={{ __html: renderTextWithKatex(text) }} />
);

export const BootcampDiagramViewer: React.FC<BootcampDiagramViewerProps> = ({
  diagramSvg,
  diagramUrl,
  diagramCaption,
  className = "",
  compact = false,
}) => {
  const [isZoomed, setIsZoomed] = useState<boolean>(false);
  const [imgLoading, setImgLoading] = useState<boolean>(true);
  const [imgError, setImgError] = useState<boolean>(false);

  if (!diagramSvg && !diagramUrl) {
    return null;
  }

  return (
    <>
      {/* 1. Inline Diagram Card */}
      <div className={`flex flex-col items-center justify-center w-full ${className}`}>
        <div
          role="button"
          tabIndex={0}
          onClick={() => setIsZoomed(true)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setIsZoomed(true);
            }
          }}
          className={`group relative w-full ${
            compact ? "max-w-[240px]" : "max-w-[300px]"
          } bg-white rounded-xl sm:rounded-2xl p-2.5 sm:p-3 border border-slate-200/90 shadow-2xs overflow-hidden cursor-pointer hover:border-violet-300 hover:shadow-xs active:scale-[0.99] transition-all`}
          title="Tap to view enlarged diagram"
        >
          {/* Zoom hint badge */}
          <div className="absolute top-2 right-2 z-10 flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-slate-900/60 backdrop-blur-xs text-white text-[9px] font-bold opacity-75 group-hover:opacity-100 transition-opacity">
            <ZoomIn className="w-2.5 h-2.5" />
            <span className="hidden sm:inline">Zoom</span>
          </div>

          {/* Render SVG if present */}
          {diagramSvg && (
            <div
              className="w-full flex items-center justify-center overflow-hidden select-none [&>svg]:w-full [&>svg]:h-auto [&>svg]:max-h-48"
              dangerouslySetInnerHTML={{ __html: diagramSvg }}
            />
          )}

          {/* Render Raster Image if URL is present and SVG is absent */}
          {!diagramSvg && diagramUrl && (
            <div className="relative w-full flex items-center justify-center min-h-[140px] max-h-52 overflow-hidden">
              {imgLoading && !imgError && (
                <div className="absolute inset-0 bg-slate-100 animate-pulse rounded-lg flex items-center justify-center text-slate-400 text-xs font-medium">
                  Loading figure...
                </div>
              )}

              {imgError ? (
                <div className="w-full h-32 flex flex-col items-center justify-center gap-1.5 text-slate-400 bg-slate-50 rounded-lg border border-dashed border-slate-200 p-3">
                  <ImageOff className="w-5 h-5 text-slate-400" />
                  <span className="text-[10px] font-medium">Diagram not available</span>
                </div>
              ) : (
                <img
                  src={diagramUrl}
                  alt={diagramCaption || "Question Diagram"}
                  onLoad={() => setImgLoading(false)}
                  onError={() => {
                    setImgLoading(false);
                    setImgError(true);
                  }}
                  className={`w-full max-h-52 object-contain rounded-lg transition-opacity duration-200 ${
                    imgLoading ? "opacity-0" : "opacity-100"
                  }`}
                  loading="lazy"
                />
              )}
            </div>
          )}
        </div>

        {/* Caption text */}
        {diagramCaption && (
          <div className="text-[10.5px] text-slate-600 font-medium text-center mt-1.5 px-2 max-w-[320px] leading-snug">
            <MathSpan text={diagramCaption} />
          </div>
        )}
      </div>

      {/* 2. Fullscreen Lightbox Modal (Tap to Zoom) */}
      {isZoomed && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] bg-slate-950/85 backdrop-blur-sm flex flex-col items-center justify-center p-4 animate-fade-in select-none"
          onClick={() => setIsZoomed(false)}
        >
          {/* Lightbox container */}
          <div
            className="relative w-full max-w-lg bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-2xl space-y-3 flex flex-col items-center max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar with Title and Close Button */}
            <div className="w-full flex items-center justify-between border-b border-slate-100 pb-2.5">
              <span className="text-xs font-black uppercase tracking-wider text-[#796AEF] flex items-center gap-1.5">
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Enlarged Figure Reference</span>
              </span>
              <button
                type="button"
                onClick={() => setIsZoomed(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 active:scale-95 flex items-center justify-center text-slate-600 cursor-pointer transition-all"
                title="Close figure"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Enlarged Diagram View */}
            <div className="w-full flex items-center justify-center p-2 bg-slate-50/70 rounded-xl sm:rounded-2xl border border-slate-200/80">
              {diagramSvg ? (
                <div
                  className="w-full flex items-center justify-center [&>svg]:w-full [&>svg]:max-w-md [&>svg]:h-auto [&>svg]:max-h-[60vh]"
                  dangerouslySetInnerHTML={{ __html: diagramSvg }}
                />
              ) : diagramUrl && !imgError ? (
                <img
                  src={diagramUrl}
                  alt={diagramCaption || "Enlarged Diagram"}
                  className="w-full max-h-[60vh] object-contain rounded-lg"
                />
              ) : (
                <div className="py-12 text-slate-400 text-xs font-medium">Diagram not available</div>
              )}
            </div>

            {/* Caption in Lightbox */}
            {diagramCaption && (
              <div className="w-full text-center text-xs text-slate-700 font-medium px-2 bg-indigo-50/50 py-2 rounded-xl border border-indigo-100/60 leading-relaxed">
                <MathSpan text={diagramCaption} />
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
