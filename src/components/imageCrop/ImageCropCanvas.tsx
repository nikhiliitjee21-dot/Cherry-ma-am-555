import React from "react";
import { CropRect } from "./types";

interface ImageCropCanvasProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
  imgRef: React.RefObject<HTMLImageElement | null>;
  effectiveImageSrc: string;
  rotation: number;
  crop: CropRect;
  handlePointerDown: (handle: string, e: React.PointerEvent) => void;
  handlePointerMove: (e: React.PointerEvent) => void;
  handlePointerUp: (e: React.PointerEvent) => void;
}

export const ImageCropCanvas: React.FC<ImageCropCanvasProps> = ({
  containerRef,
  imgRef,
  effectiveImageSrc,
  rotation,
  crop,
  handlePointerDown,
  handlePointerMove,
  handlePointerUp,
}) => {
  return (
    <div className="flex-1 my-3 relative flex items-center justify-center overflow-hidden select-none">
      <div
        ref={containerRef}
        className="relative max-w-full max-h-[60vh] sm:max-h-[68vh] flex items-center justify-center border border-slate-800 rounded-xl overflow-hidden shadow-2xl bg-black/50"
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
      >
        {/* Base Rotated Image */}
        <img
          ref={imgRef}
          src={effectiveImageSrc}
          alt="To crop"
          className="max-w-full max-h-[60vh] sm:max-h-[68vh] object-contain transition-transform duration-300 pointer-events-none"
          style={{ transform: `rotate(${rotation}deg)` }}
        />

        {/* Semi-transparent Overlay over non-cropped region */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Top mask */}
          <div
            className="absolute bg-black/60 inset-x-0 top-0"
            style={{ height: `${crop.y}%` }}
          />
          {/* Bottom mask */}
          <div
            className="absolute bg-black/60 inset-x-0 bottom-0"
            style={{ height: `${100 - (crop.y + crop.height)}%` }}
          />
          {/* Left mask */}
          <div
            className="absolute bg-black/60 left-0"
            style={{
              top: `${crop.y}%`,
              height: `${crop.height}%`,
              width: `${crop.x}%`,
            }}
          />
          {/* Right mask */}
          <div
            className="absolute bg-black/60 right-0"
            style={{
              top: `${crop.y}%`,
              height: `${crop.height}%`,
              width: `${100 - (crop.x + crop.width)}%`,
            }}
          />
        </div>

        {/* Active Interactive Crop Box */}
        <div
          className="absolute border-2 border-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.3)] cursor-move group"
          style={{
            left: `${crop.x}%`,
            top: `${crop.y}%`,
            width: `${crop.width}%`,
            height: `${crop.height}%`,
          }}
          onPointerDown={(e) => handlePointerDown("move", e)}
        >
          {/* Rule of Thirds Grid Lines */}
          <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 pointer-events-none">
            <div className="border-r border-b border-emerald-400/30" />
            <div className="border-r border-b border-emerald-400/30" />
            <div className="border-b border-emerald-400/30" />
            <div className="border-r border-b border-emerald-400/30" />
            <div className="border-r border-b border-emerald-400/30" />
            <div className="border-b border-emerald-400/30" />
            <div className="border-r border-b border-emerald-400/30" />
            <div className="border-r border-b border-emerald-400/30" />
            <div />
          </div>

          {/* Corner Drag Handles */}
          <div
            className="absolute -top-2.5 -left-2.5 w-6 h-6 bg-white border-2 border-emerald-500 rounded-full shadow-md cursor-nwse-resize touch-none"
            onPointerDown={(e) => handlePointerDown("nw", e)}
          />
          <div
            className="absolute -top-2.5 -right-2.5 w-6 h-6 bg-white border-2 border-emerald-500 rounded-full shadow-md cursor-nesw-resize touch-none"
            onPointerDown={(e) => handlePointerDown("ne", e)}
          />
          <div
            className="absolute -bottom-2.5 -left-2.5 w-6 h-6 bg-white border-2 border-emerald-500 rounded-full shadow-md cursor-nesw-resize touch-none"
            onPointerDown={(e) => handlePointerDown("sw", e)}
          />
          <div
            className="absolute -bottom-2.5 -right-2.5 w-6 h-6 bg-white border-2 border-emerald-500 rounded-full shadow-md cursor-nwse-resize touch-none"
            onPointerDown={(e) => handlePointerDown("se", e)}
          />

          {/* Edge Drag Handles */}
          <div
            className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-3 bg-white/90 border border-emerald-500 rounded-full cursor-ns-resize touch-none"
            onPointerDown={(e) => handlePointerDown("n", e)}
          />
          <div
            className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-8 h-3 bg-white/90 border border-emerald-500 rounded-full cursor-ns-resize touch-none"
            onPointerDown={(e) => handlePointerDown("s", e)}
          />
          <div
            className="absolute top-1/2 -left-2 -translate-y-1/2 w-3 h-8 bg-white/90 border border-emerald-500 rounded-full cursor-ew-resize touch-none"
            onPointerDown={(e) => handlePointerDown("w", e)}
          />
          <div
            className="absolute top-1/2 -right-2 -translate-y-1/2 w-3 h-8 bg-white/90 border border-emerald-500 rounded-full cursor-ew-resize touch-none"
            onPointerDown={(e) => handlePointerDown("e", e)}
          />
        </div>
      </div>
    </div>
  );
};
