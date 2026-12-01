/**
 * LabCanvasBottomGauges.tsx
 * High-precision Telemetry Cockpit & Controls Dock for STEM Lab Simulation Stage.
 * Features stream-lined live telemetry readouts, compact zoom tools, and smooth slider shortcut.
 *
 * Strict < 115 LOC, 100% modular.
 */
import React from "react";
import { Sliders, ZoomIn, ZoomOut, Hand, Activity } from "lucide-react";

export interface LiveGaugeItem {
  label: string;
  value: string;
  color: "cyan" | "amber" | "emerald";
}

interface LabCanvasBottomGaugesProps {
  liveGauges: LiveGaugeItem[];
  zoomLevel: number;
  onZoomIn?: () => void;
  onZoomOut?: () => void;
  onResetZoom?: () => void;
  isPanning?: boolean;
  onTogglePan?: () => void;
  onScrollToSliders: () => void;
}

export const LabCanvasBottomGauges: React.FC<LabCanvasBottomGaugesProps> = ({
  liveGauges,
  zoomLevel,
  onZoomIn,
  onZoomOut,
  onResetZoom,
  isPanning = false,
  onTogglePan,
  onScrollToSliders,
}) => {
  return (
    <div className="bg-[#0B0F19]/95 backdrop-blur-md px-3 py-1.5 border-t border-slate-800/90 flex items-center justify-between gap-2 z-20 text-xs select-none">
      {/* Left: Cockpit Telemetry Readouts */}
      <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-0.5 min-w-0">
        <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider shrink-0 flex items-center gap-1">
          <Activity className="w-3 h-3 text-[#796AEF]" />
          <span className="hidden xs:inline">LIVE:</span>
        </span>

        {liveGauges.length > 0 ? (
          liveGauges.map((g, idx) => (
            <div
              key={`${g.label}-${idx}`}
              className={`px-2 py-0.5 rounded-lg border text-[11px] font-mono font-bold shrink-0 transition-all ${
                g.color === "cyan"
                  ? "bg-cyan-950/70 border-cyan-500/40 text-cyan-300"
                  : g.color === "amber"
                  ? "bg-amber-950/70 border-amber-500/40 text-amber-300"
                  : "bg-emerald-950/70 border-emerald-500/40 text-emerald-300"
              }`}
            >
              <span className="text-slate-400 mr-1">{g.label}:</span>
              <span>{g.value}</span>
            </div>
          ))
        ) : (
          <span className="text-[11px] font-mono text-slate-500 italic">Ready to simulate</span>
        )}
      </div>

      {/* Right: Compact Zoom Pill & Sliders Shortcut */}
      <div className="flex items-center gap-1.5 shrink-0">
        {/* Streamlined Zoom Pill */}
        <div className="inline-flex items-center bg-slate-900 border border-slate-800 px-1 py-0.5 rounded-xl text-slate-400 text-[10px] font-mono shadow-xs">
          {onZoomOut && (
            <button
              type="button"
              onClick={onZoomOut}
              className="p-1 hover:text-white hover:bg-slate-800 rounded transition-colors cursor-pointer"
              title="Zoom Out"
            >
              <ZoomOut className="w-3 h-3" />
            </button>
          )}

          <button
            type="button"
            onClick={onResetZoom}
            className="px-1.5 hover:text-white transition-colors cursor-pointer font-bold"
            title="Reset Zoom to 100%"
          >
            <span>{zoomLevel}%</span>
          </button>

          {onZoomIn && (
            <button
              type="button"
              onClick={onZoomIn}
              className="p-1 hover:text-white hover:bg-slate-800 rounded transition-colors cursor-pointer"
              title="Zoom In"
            >
              <ZoomIn className="w-3 h-3" />
            </button>
          )}

          {onTogglePan && (
            <button
              type="button"
              onClick={onTogglePan}
              className={`p-1 rounded transition-colors cursor-pointer ml-0.5 ${
                isPanning ? "text-cyan-400 bg-cyan-950/80" : "hover:text-white hover:bg-slate-800"
              }`}
              title="Toggle Pan Tool"
            >
              <Hand className="w-3 h-3" />
            </button>
          )}
        </div>

        {/* Sliders Scroll Shortcut */}
        <button
          type="button"
          onClick={onScrollToSliders}
          className="px-2.5 py-1 rounded-xl bg-[#796AEF] hover:bg-indigo-600 text-white text-[11px] font-bold flex items-center gap-1 shadow-xs cursor-pointer active:scale-95 transition-all"
          title="Scroll down to experiment sliders"
        >
          <Sliders className="w-3 h-3" />
          <span className="hidden xs:inline">Sliders</span>
          <span>↓</span>
        </button>
      </div>
    </div>
  );
};

export default LabCanvasBottomGauges;
