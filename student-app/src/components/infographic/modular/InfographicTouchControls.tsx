import React from "react";
import { ZoomIn, ZoomOut, Maximize2, Smartphone, FileText, Download, RefreshCw } from "lucide-react";

export interface InfographicTouchControlsProps {
  displayMode: "a4_sheet" | "mobile_cards";
  setDisplayMode: (mode: "a4_sheet" | "mobile_cards") => void;
  zoomLevel: number;
  setZoomLevel: React.Dispatch<React.SetStateAction<number>>;
  onFitScreen: () => void;
  onExportPNG: () => void;
  isExporting?: boolean;
  onPlayAudioOverview?: () => void;
  isGeneratingAudio?: boolean;
}

/**
 * Ultra-Clean Floating Infographic Touch Controls
 * Mobile-first thumb-friendly pill for switching views, zooming A4 poster, and triggering HD downloads.
 */
export const InfographicTouchControls: React.FC<InfographicTouchControlsProps> = ({
  displayMode,
  setDisplayMode,
  zoomLevel,
  setZoomLevel,
  onFitScreen,
  onExportPNG,
  isExporting = false,
}) => {
  return (
    <div className="no-print fixed bottom-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 p-1.5 rounded-full bg-slate-900/95 backdrop-blur-xl border border-slate-700/80 shadow-[0_12px_36px_rgba(0,0,0,0.6)] text-white max-w-[95vw] select-none">
      {/* Mode Switcher: Mobile Cards vs A4 Sheet */}
      <div className="flex items-center gap-1 bg-black/50 p-1 rounded-full border border-white/10 shrink-0">
        <button
          type="button"
          onClick={() => setDisplayMode("mobile_cards")}
          className={`min-h-[38px] px-3 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
            displayMode === "mobile_cards"
              ? "bg-[#796AEF] text-white shadow-xs"
              : "text-slate-400 hover:text-white"
          }`}
          title="Switch to Mobile Vertical View"
        >
          <Smartphone className="w-3.5 h-3.5" />
          <span>Mobile</span>
        </button>
        <button
          type="button"
          onClick={() => setDisplayMode("a4_sheet")}
          className={`min-h-[38px] px-3 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
            displayMode === "a4_sheet"
              ? "bg-[#796AEF] text-white shadow-xs"
              : "text-slate-400 hover:text-white"
          }`}
          title="Switch to 1-Page A4 Poster View"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>A4 Sheet</span>
        </button>
      </div>

      {/* Zoom controls only relevant in A4 sheet view */}
      {displayMode === "a4_sheet" && (
        <div className="flex items-center gap-0.5 border-l border-white/10 pl-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setZoomLevel((prev) => Math.max(0.35, prev - 0.1))}
            className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-white/10 active:bg-white/20 text-slate-300 hover:text-white transition cursor-pointer"
            title="Zoom Out"
            aria-label="Zoom Out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setZoomLevel(1)}
            className="h-9 px-2 text-xs font-mono font-bold text-slate-300 hover:text-white transition cursor-pointer"
            title="Reset to 100%"
          >
            {Math.round(zoomLevel * 100)}%
          </button>
          <button
            type="button"
            onClick={() => setZoomLevel((prev) => Math.min(1.8, prev + 0.1))}
            className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-white/10 active:bg-white/20 text-slate-300 hover:text-white transition cursor-pointer"
            title="Zoom In"
            aria-label="Zoom In"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onFitScreen}
            className="h-9 px-2.5 rounded-full hover:bg-white/10 text-slate-300 hover:text-white text-xs font-semibold transition cursor-pointer flex items-center gap-1"
            title="Fit to Screen Width"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Fit</span>
          </button>
        </div>
      )}

      {/* Quick Mobile Download Button */}
      <button
        type="button"
        onClick={onExportPNG}
        disabled={isExporting}
        className="min-h-[38px] px-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white font-bold text-xs shadow-md transition-all disabled:opacity-50 cursor-pointer flex items-center gap-1.5 shrink-0"
        title="Download Ultra HD Poster (PNG)"
      >
        {isExporting ? (
          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
        ) : (
          <Download className="w-3.5 h-3.5" />
        )}
        <span>{isExporting ? "Saving..." : "Download"}</span>
      </button>
    </div>
  );
};

export default InfographicTouchControls;
