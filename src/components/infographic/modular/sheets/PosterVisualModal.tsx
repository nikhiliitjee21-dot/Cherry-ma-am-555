import React, { useState, useEffect } from "react";
import { X, ZoomIn, ZoomOut, RotateCcw, Download, Sparkles, Layers } from "lucide-react";

export interface PosterVisualModalProps {
  isOpen: boolean;
  imageUrl: string | null;
  title?: string;
  onClose: () => void;
}

export const PosterVisualModal: React.FC<PosterVisualModalProps> = ({
  isOpen,
  imageUrl,
  title = "3D Scientific Apparatus Visual",
  onClose,
}) => {
  const [scale, setScale] = useState(1);

  // Reset zoom whenever modal opens
  useEffect(() => {
    if (isOpen) {
      setScale(1);
    }
  }, [isOpen]);

  // Handle ESC key to close
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !imageUrl) return null;

  const handleZoomIn = () => setScale((prev) => Math.min(prev + 0.25, 3));
  const handleZoomOut = () => setScale((prev) => Math.max(prev - 0.25, 0.5));
  const handleResetZoom = () => setScale(1);

  const handleDownload = () => {
    try {
      const a = document.createElement("a");
      a.href = imageUrl;
      a.download = `${title.replace(/[^a-zA-Z0-9_-]/g, "_")}_3D_Scientific_Model.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } catch (err) {
      console.error("[PosterVisualModal] Download failed:", err);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[10000001] flex flex-col bg-slate-950/95 backdrop-blur-md text-white select-none animate-in fade-in duration-200"
    >
      {/* Top Mobile-First Navigation Header */}
      <header className="flex items-center justify-between px-3 sm:px-6 py-2.5 bg-slate-900/90 border-b border-slate-800 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0 pr-2">
          <div className="w-8 h-8 rounded-lg bg-[#796AEF]/20 border border-[#796AEF]/40 flex items-center justify-center shrink-0">
            <Layers className="w-4 h-4 text-[#796AEF]" />
          </div>
          <div className="truncate">
            <h3 className="text-xs sm:text-sm font-bold text-slate-100 truncate">
              {title}
            </h3>
            <p className="text-[10px] text-emerald-400 flex items-center gap-1 font-medium">
              <Sparkles className="w-2.5 h-2.5" />
              Photorealistic 3D Scientific Render
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <div className="hidden sm:flex items-center bg-slate-800/80 rounded-lg p-0.5 border border-slate-700/60">
            <button
              type="button"
              onClick={handleZoomOut}
              className="p-1.5 text-slate-300 hover:text-white rounded hover:bg-slate-700 transition min-w-[36px] min-h-[36px] flex items-center justify-center"
              title="Zoom out"
              aria-label="Zoom out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="text-[11px] font-mono px-2 text-slate-300">
              {Math.round(scale * 100)}%
            </span>
            <button
              type="button"
              onClick={handleZoomIn}
              className="p-1.5 text-slate-300 hover:text-white rounded hover:bg-slate-700 transition min-w-[36px] min-h-[36px] flex items-center justify-center"
              title="Zoom in"
              aria-label="Zoom in"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleResetZoom}
              className="p-1.5 text-slate-400 hover:text-white rounded hover:bg-slate-700 transition min-w-[36px] min-h-[36px] flex items-center justify-center"
              title="Reset Zoom"
              aria-label="Reset zoom"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Download Button */}
          <button
            type="button"
            onClick={handleDownload}
            className="flex items-center gap-1.5 px-3 py-2 bg-[#796AEF] hover:bg-[#6857ea] text-white text-xs font-semibold rounded-lg shadow-sm transition min-h-[44px]"
            title="Download 3D Model Image"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Save Image</span>
          </button>

          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            className="p-2.5 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition min-w-[44px] min-h-[44px] flex items-center justify-center border border-slate-700"
            title="Close viewer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Zoomable Image Canvas */}
      <div className="flex-1 overflow-auto flex items-center justify-center p-4 relative bg-[#071312]">
        <div
          className="transition-transform duration-150 ease-out flex items-center justify-center max-w-full max-h-full"
          style={{ transform: `scale(${scale})` }}
        >
          <img
            src={imageUrl}
            alt={title}
            className="max-w-[90vw] max-h-[75vh] object-contain rounded-xl shadow-2xl border border-slate-700/60 pointer-events-auto"
          />
        </div>

        {/* Mobile Pinch/Zoom Floating Badge */}
        <div className="sm:hidden absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-slate-900/90 border border-slate-700/80 px-3 py-1.5 rounded-full shadow-lg">
          <button
            type="button"
            onClick={handleZoomOut}
            className="p-1 text-slate-300 hover:text-white min-w-[36px] min-h-[36px] flex items-center justify-center"
            aria-label="Zoom out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="text-xs font-mono text-slate-200">{Math.round(scale * 100)}%</span>
          <button
            type="button"
            onClick={handleZoomIn}
            className="p-1 text-slate-300 hover:text-white min-w-[36px] min-h-[36px] flex items-center justify-center"
            aria-label="Zoom in"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleResetZoom}
            className="p-1 text-slate-400 hover:text-white min-w-[36px] min-h-[36px] flex items-center justify-center"
            aria-label="Reset zoom"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Footer Info Strip */}
      <footer className="px-4 py-2 bg-slate-900/80 border-t border-slate-800/80 text-[10.5px] text-slate-400 flex items-center justify-between shrink-0">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse" />
          AI Scientific Physical Model • Dark Slate Cinema Lighting
        </span>
        <span className="text-slate-300 hidden sm:inline">
          Equations & text on poster rendered via KaTeX Vector Graphics (Zero Blur)
        </span>
      </footer>
    </div>
  );
};
