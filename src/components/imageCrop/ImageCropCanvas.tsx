import React from "react";
import { Maximize2, Move } from "lucide-react";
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
    <div className="flex-1 my-2 relative flex items-center justify-center overflow-hidden select-none">
      <div
        ref={containerRef}
        className="relative max-w-full max-h-[62vh] sm:max-h-[70vh] flex items-center justify-center border border-slate-800/90 rounded-2xl overflow-hidden shadow-2xl bg-black/70"
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
      >
        {/* Base Rotated Image */}
        <img
          ref={imgRef}
          src={effectiveImageSrc}
          alt="To crop"
          className="max-w-full max-h-[62vh] sm:max-h-[70vh] object-contain transition-transform duration-300 pointer-events-none"
          style={{ transform: `rotate(${rotation}deg)` }}
        />

        {/* Semi-transparent Dimmed Overlay over non-cropped region */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Top mask */}
          <div
            className="absolute bg-slate-950/75 inset-x-0 top-0 transition-colors"
            style={{ height: `${crop.y}%` }}
          />
          {/* Bottom mask */}
          <div
            className="absolute bg-slate-950/75 inset-x-0 bottom-0 transition-colors"
            style={{ height: `${100 - (crop.y + crop.height)}%` }}
          />
          {/* Left mask */}
          <div
            className="absolute bg-slate-950/75 left-0 transition-colors"
            style={{
              top: `${crop.y}%`,
              height: `${crop.height}%`,
              width: `${crop.x}%`,
            }}
          />
          {/* Right mask */}
          <div
            className="absolute bg-slate-950/75 right-0 transition-colors"
            style={{
              top: `${crop.y}%`,
              height: `${crop.height}%`,
              width: `${100 - (crop.x + crop.width)}%`,
            }}
          />
        </div>

        {/* Active Interactive Crop Box (Scanner Style) */}
        <div
          className="absolute border border-white/70 rounded-xl shadow-[0_0_0_1px_rgba(255,255,255,0.25),0_0_25px_rgba(121,106,239,0.35)] cursor-move group transition-shadow"
          style={{
            left: `${crop.x}%`,
            top: `${crop.y}%`,
            width: `${crop.width}%`,
            height: `${crop.height}%`,
          }}
          onPointerDown={(e) => handlePointerDown("move", e)}
        >
          {/* Subtle Centered Drag Cue */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 pointer-events-none opacity-80 group-hover:opacity-100 transition-opacity">
            <span className="text-[9px] font-bold text-white bg-indigo-600/90 backdrop-blur-md px-2 py-0.5 rounded-full shadow-sm flex items-center gap-1 border border-indigo-400/40">
              <Move className="w-2.5 h-2.5" />
              <span>Drag to position</span>
            </span>
          </div>

          {/* Scanner Corner Brackets (┌ ┐ └ ┘) */}
          {/* Top-Left Bracket */}
          <div
            className="absolute -top-1 -left-1 w-5 h-5 border-t-[3.5px] border-l-[3.5px] border-[#796AEF] rounded-tl-lg pointer-events-none"
          />
          {/* Top-Right Bracket */}
          <div
            className="absolute -top-1 -right-1 w-5 h-5 border-t-[3.5px] border-r-[3.5px] border-[#796AEF] rounded-tr-lg pointer-events-none"
          />
          {/* Bottom-Left Bracket */}
          <div
            className="absolute -bottom-1 -left-1 w-5 h-5 border-b-[3.5px] border-l-[3.5px] border-[#796AEF] rounded-bl-lg pointer-events-none"
          />
          {/* Bottom-Right Bracket with Diagonal Resize Handle (⤢) */}
          <div
            className="absolute -bottom-1 -right-1 w-5 h-5 border-b-[3.5px] border-r-[3.5px] border-[#796AEF] rounded-br-lg pointer-events-none"
          />

          {/* Touch-Friendly Corner Drag Handles */}
          {/* NW */}
          <div
            className="absolute -top-3.5 -left-3.5 w-8 h-8 flex items-center justify-center cursor-nwse-resize touch-none z-10"
            onPointerDown={(e) => handlePointerDown("nw", e)}
          >
            <div className="w-3.5 h-3.5 bg-white border-2 border-indigo-600 rounded-full shadow-md hover:scale-125 transition-transform" />
          </div>

          {/* NE */}
          <div
            className="absolute -top-3.5 -right-3.5 w-8 h-8 flex items-center justify-center cursor-nesw-resize touch-none z-10"
            onPointerDown={(e) => handlePointerDown("ne", e)}
          >
            <div className="w-3.5 h-3.5 bg-white border-2 border-indigo-600 rounded-full shadow-md hover:scale-125 transition-transform" />
          </div>

          {/* SW */}
          <div
            className="absolute -bottom-3.5 -left-3.5 w-8 h-8 flex items-center justify-center cursor-nesw-resize touch-none z-10"
            onPointerDown={(e) => handlePointerDown("sw", e)}
          >
            <div className="w-3.5 h-3.5 bg-white border-2 border-indigo-600 rounded-full shadow-md hover:scale-125 transition-transform" />
          </div>

          {/* SE (With prominent scanner arrow icon ⤢) */}
          <div
            className="absolute -bottom-3.5 -right-3.5 w-9 h-9 flex items-center justify-center cursor-nwse-resize touch-none z-20 group-hover:scale-110 active:scale-125 transition-transform"
            onPointerDown={(e) => handlePointerDown("se", e)}
            title="Drag to resize question frame"
          >
            <div className="w-6 h-6 bg-[#796AEF] text-white border-2 border-white rounded-lg shadow-lg flex items-center justify-center">
              <Maximize2 className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Edge Drag Handles */}
          <div
            className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-2.5 bg-white/80 border border-indigo-400 rounded-full cursor-ns-resize touch-none opacity-60 hover:opacity-100 transition-opacity"
            onPointerDown={(e) => handlePointerDown("n", e)}
          />
          <div
            className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-8 h-2.5 bg-white/80 border border-indigo-400 rounded-full cursor-ns-resize touch-none opacity-60 hover:opacity-100 transition-opacity"
            onPointerDown={(e) => handlePointerDown("s", e)}
          />
          <div
            className="absolute top-1/2 -left-2 -translate-y-1/2 w-2.5 h-8 bg-white/80 border border-indigo-400 rounded-full cursor-ew-resize touch-none opacity-60 hover:opacity-100 transition-opacity"
            onPointerDown={(e) => handlePointerDown("w", e)}
          />
          <div
            className="absolute top-1/2 -right-2 -translate-y-1/2 w-2.5 h-8 bg-white/80 border border-indigo-400 rounded-full cursor-ew-resize touch-none opacity-60 hover:opacity-100 transition-opacity"
            onPointerDown={(e) => handlePointerDown("e", e)}
          />
        </div>
      </div>
    </div>
  );
};
