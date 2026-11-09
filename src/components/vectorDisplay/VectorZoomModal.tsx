import React from "react";
import { X, ZoomIn, ZoomOut, Sparkles, RefreshCw } from "lucide-react";
import { AnimatePresence } from "motion/react";
import { RenderMode } from "./types";

interface VectorZoomModalProps {
  isOpen: boolean;
  onClose: () => void;
  index: number;
  isComplete?: boolean;
  localZoom: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  modalCanvasRef: React.RefObject<HTMLDivElement | null>;
  renderMode: RenderMode;
  processedSvgString: string;
}

export const VectorZoomModal: React.FC<VectorZoomModalProps> = ({
  isOpen,
  onClose,
  index,
  isComplete = true,
  localZoom,
  onZoomIn,
  onZoomOut,
  modalCanvasRef,
  renderMode,
  processedSvgString,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-[#051310] border-2 border-emerald-800/40 w-full max-w-3xl h-[85vh] rounded-3xl flex flex-col overflow-hidden relative shadow-2xl">
            
            {/* Grid backdrop */}
            <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.025)_2px,transparent_2px)] bg-[size:18px_18px] pointer-events-none" />

            {/* Modal slate header */}
            <div className="p-5 border-b border-emerald-950/60 bg-black/20 flex items-center justify-between z-10">
              <div className="space-y-1">
                <h3 className="text-xs font-bold font-mono text-emerald-400 tracking-wider uppercase flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
                  Interactive Full-Screen Drawing Board
                </h3>
                <p className="text-[10px] text-zinc-500 font-medium">
                  Analyze handwritten vectors, physics cycles, and diagram equations in absolute detail
                </p>
              </div>

              <div className="flex items-center space-x-3">
                <button
                  onClick={onZoomOut}
                  className="p-1.5 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  title="Zoom Out"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="text-[10px] font-mono font-bold text-zinc-400 select-none w-8 text-center bg-zinc-950 py-0.5 rounded">
                  {Math.round(localZoom * 100)}%
                </span>
                <button
                  onClick={onZoomIn}
                  className="p-1.5 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  title="Zoom In"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                
                <div className="w-0.5 h-6 bg-zinc-900" />

                <button
                  onClick={onClose}
                  className="p-1.5 rounded-lg bg-zinc-900 hover:bg-rose-950/30 border border-zinc-800 hover:border-rose-900/40 text-zinc-400 hover:text-rose-400 transition-all cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Large responsive drawing viewer */}
            <div ref={modalCanvasRef} className="flex-1 overflow-auto flex items-center justify-center p-6 relative">
              {!isComplete && (
                <div className="absolute top-3 left-4 z-20 flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-950/75 border border-emerald-500/35 text-[8px] font-mono text-emerald-300 animate-pulse uppercase tracking-widest font-extrabold shadow-md">
                  <RefreshCw className="w-2.5 h-2.5 text-emerald-400 animate-spin" />
                  <span>Drawing SVG live...</span>
                </div>
              )}
              
              <div 
                className="transition-transform duration-200 origin-center hybrid-glow-pulse text-emerald-300"
                style={{ 
                  transform: `scale(${localZoom})`,
                  filter: renderMode === "rough" ? `url(#chalk-rough-filter-${index})` : ""
                }}
                dangerouslySetInnerHTML={{ __html: processedSvgString }}
              />
            </div>

            {/* Modal footer hints */}
            <div className="p-4 bg-black/40 border-t border-emerald-950/40 font-mono text-[9px] text-zinc-500 text-center flex items-center justify-between px-6 z-10">
              <span>Diagram No: #{index}</span>
              <span className="text-amber-400 uppercase tracking-widest font-bold">Press ESC or click close to return to class</span>
            </div>

          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
