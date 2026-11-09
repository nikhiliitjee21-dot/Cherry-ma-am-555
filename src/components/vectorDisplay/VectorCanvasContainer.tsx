import React from "react";
import { RefreshCw } from "lucide-react";
import { RenderMode, SCRIBBLE_COLORS } from "./types";

interface VectorCanvasContainerProps {
  index: number;
  canvasRef: React.RefObject<HTMLDivElement | null>;
  scribbleCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  isComplete?: boolean;
  isDrawingAnimation?: boolean;
  onCompleteNow?: () => void;
  renderMode: RenderMode;
  chalkTurbulence: number;
  processedSvgString: string;
  isScribbleActive: boolean;
  scribbleColor: string;
  onSetScribbleColor: (color: string) => void;
  onClearScribbles: () => void;
  onPointerDown: (e: React.PointerEvent<HTMLCanvasElement>) => void;
  onPointerMove: (e: React.PointerEvent<HTMLCanvasElement>) => void;
  onPointerUp: (e: React.PointerEvent<HTMLCanvasElement>) => void;
  isLightBg?: boolean;
}

export const VectorCanvasContainer: React.FC<VectorCanvasContainerProps> = ({
  index,
  canvasRef,
  scribbleCanvasRef,
  isComplete = true,
  isDrawingAnimation = false,
  onCompleteNow,
  renderMode,
  chalkTurbulence,
  processedSvgString,
  isScribbleActive,
  scribbleColor,
  isLightBg = false,
  onSetScribbleColor,
  onClearScribbles,
  onPointerDown,
  onPointerMove,
  onPointerUp,
}) => {
  return (
    <>
      {/* Unique chalk texture roughness filter defs container safely positioned */}
      <svg
        style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", opacity: 0.001, pointerEvents: "none" }}
        xmlns="http://www.w3.org/2000/svg"
        data-html2canvas-ignore="true"
        aria-hidden="true"
      >
        <defs>
          <filter id={`chalk-rough-filter-${index}`} x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves="4" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale={chalkTurbulence} xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      {/* Canvas container with vector chalkboard rendering */}
      <div 
        ref={canvasRef}
        onClick={() => {
          if (!isScribbleActive && isDrawingAnimation && onCompleteNow) {
            onCompleteNow();
          }
        }}
        className={`w-full flex items-center justify-center p-1 sm:p-3 bg-transparent border-0 border-none rounded-xl relative z-10 transition-transform duration-300 min-h-[140px] max-h-[260px] overflow-hidden ${
          !isScribbleActive && isDrawingAnimation ? "cursor-pointer" : ""
        }`}
        title={!isScribbleActive && isDrawingAnimation ? "Tap to reveal diagram instantly" : undefined}
      >
        {/* Real-time Streaming or Stroke Drawing State Watermark Badge */}
        {(!isComplete || isDrawingAnimation) && (
          <div className="absolute top-2 left-2 z-30 flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-950/90 border border-emerald-500/40 text-[8.5px] font-mono text-emerald-300 uppercase select-none tracking-wider font-bold shadow-md pointer-events-none backdrop-blur-xs">
            <RefreshCw className="w-2.5 h-2.5 text-emerald-400 animate-spin" />
            <span>Cherry is Drawing Live...</span>
          </div>
        )}

        {/* Floating Student Scribble Palette and Erase menu */}
        {isScribbleActive && (
          <div 
            className="absolute top-2 right-2 z-30 flex items-center gap-1.5 p-1 px-1.5 bg-black/85 border border-zinc-850 rounded-lg shadow-2xl select-none" 
            onClick={e => e.stopPropagation()}
          >
            <span className="text-[7.5px] font-mono text-zinc-400 uppercase tracking-wider font-semibold">Chalk:</span>
            {SCRIBBLE_COLORS.map(item => (
              <button
                key={item.color}
                onClick={() => onSetScribbleColor(item.color)}
                className={`w-3.5 h-3.5 rounded-full border transition-transform cursor-pointer hover:scale-115 ${
                  scribbleColor === item.color ? "border-white scale-110" : "border-transparent"
                }`}
                style={{ backgroundColor: item.color, boxShadow: `0 0 6px ${item.color}` }}
                title={item.title}
              />
            ))}
            <div className="w-px h-3.5 bg-zinc-800 mx-0.5" />
            <button
              onClick={onClearScribbles}
              className="px-1.5 py-0.5 bg-zinc-900 border border-zinc-800 hover:border-rose-500/40 text-rose-400 hover:text-rose-300 text-[8px] font-mono font-black uppercase rounded cursor-pointer transition-colors"
              title="Clear all student scribbles"
            >
              🧹 Clear
            </button>
          </div>
        )}

        {/* Rendered SVG node: pristine vector illustration with neon chalk glow or navy pen sketch */}
        <div 
          className={`w-full flex items-center justify-center max-w-full md:max-w-2xl mx-auto relative ${
            isLightBg ? "text-[#1e3a8a]" : "text-emerald-300"
          } z-10 transition-opacity duration-300 ${
            isDrawingAnimation ? "chalk-stroke-active" : ""
          }`}
          dangerouslySetInnerHTML={{ __html: processedSvgString }}
        />

        {/* Transparent Interactive Drawing Stage */}
        <canvas
          ref={scribbleCanvasRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          className={`absolute inset-0 z-20 cursor-crosshair rounded-xl ${
            isScribbleActive ? "pointer-events-auto block" : "pointer-events-none hidden"
          }`}
          style={{ width: "100%", height: "100%", touchAction: "none" }}
        />
      </div>
    </>
  );
};
