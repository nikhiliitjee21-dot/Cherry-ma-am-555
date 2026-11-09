import React, { useState } from "react";
import {
  Play,
  Pause,
  StepForward,
  Grid,
  Sliders,
  ZoomIn,
  ZoomOut,
  X,
  Sparkles,
} from "lucide-react";
import { LabExperiment, AISimulationSpec } from "./labTypes";
import { LabZenSlidersDrawer } from "./LabZenSlidersDrawer";
import { LiveGaugeItem } from "./LabCanvasBottomGauges";

interface LabZenOverlayProps {
  activeExp: LabExperiment;
  activeAISim: AISimulationSpec | null;
  isAISimMode?: boolean;
  isLive: boolean;
  onToggleLive: () => void;
  onStepForward: () => void;
  showGrid: boolean;
  onToggleGrid: () => void;
  zoomLevel: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetZoom: () => void;
  onExitZen: () => void;
  params: Record<string, number>;
  onParamChange: (key: string, val: number) => void;
  onResetParams: () => void;
  liveGauges?: LiveGaugeItem[];
}

export const LabZenOverlay: React.FC<LabZenOverlayProps> = ({
  activeExp,
  activeAISim,
  isAISimMode = false,
  isLive,
  onToggleLive,
  onStepForward,
  showGrid,
  onToggleGrid,
  zoomLevel,
  onZoomIn,
  onZoomOut,
  onResetZoom,
  onExitZen,
  params,
  onParamChange,
  onResetParams,
  liveGauges = [],
}) => {
  const [showSliders, setShowSliders] = useState(false);

  const title = isAISimMode && activeAISim ? activeAISim.title : activeExp.title;
  const icon = isAISimMode && activeAISim ? "✨" : activeExp.icon;

  return (
    <>
      {/* Top Floating Glassmorphic Island */}
      <div className="absolute top-3 inset-x-3 sm:inset-x-6 z-40 flex items-center justify-between gap-2 pointer-events-none">
        {/* Title Badge */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/85 backdrop-blur-md border border-slate-700/60 shadow-lg text-white pointer-events-auto min-w-0">
          <span className="text-sm shrink-0">{icon}</span>
          <span className="text-xs font-bold truncate max-w-[120px] sm:max-w-[200px]">
            {title}
          </span>
          <span className="px-1.5 py-0.2 rounded-full bg-[#796AEF]/30 text-[#a59bf5] border border-[#796AEF]/40 text-[9px] font-bold uppercase tracking-wider shrink-0 flex items-center gap-0.5">
            <Sparkles className="w-2.5 h-2.5 text-[#796AEF]" />
            <span>Zen</span>
          </span>
        </div>

        {/* Floating Actions Strip */}
        <div className="flex items-center gap-1 sm:gap-1.5 px-2.5 py-1 rounded-full bg-slate-900/85 backdrop-blur-md border border-slate-700/60 shadow-lg pointer-events-auto shrink-0">
          {/* Grid Toggle */}
          <button
            type="button"
            onClick={onToggleGrid}
            className={`p-1.5 rounded-full transition-all ${
              showGrid
                ? "bg-[#796AEF]/30 text-[#796AEF] border border-[#796AEF]/50"
                : "text-slate-400 hover:text-white"
            }`}
            title={showGrid ? "Hide Grid" : "Show Grid"}
          >
            <Grid className="w-3.5 h-3.5" />
          </button>

          {/* Live / Pause */}
          <button
            type="button"
            onClick={onToggleLive}
            className={`px-2 py-1 rounded-full text-[11px] font-bold flex items-center gap-1 transition-all ${
              isLive
                ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40"
                : "bg-amber-500/20 text-amber-400 border border-amber-500/40"
            }`}
          >
            {isLive ? <Pause className="w-2.5 h-2.5" /> : <Play className="w-2.5 h-2.5" />}
            <span className="hidden sm:inline">{isLive ? "Live" : "Paused"}</span>
          </button>

          {/* Step */}
          <button
            type="button"
            onClick={onStepForward}
            className="p-1.5 rounded-full text-slate-300 hover:text-white transition-colors"
            title="Step 0.05s"
          >
            <StepForward className="w-3.5 h-3.5" />
          </button>

          {/* Sliders Drawer Toggle */}
          <button
            type="button"
            onClick={() => setShowSliders((s) => !s)}
            className={`p-1.5 rounded-full transition-all ${
              showSliders
                ? "bg-[#796AEF] text-white shadow-xs"
                : "text-slate-300 hover:text-white"
            }`}
            title="Adjust Parameters"
          >
            <Sliders className="w-3.5 h-3.5" />
          </button>

          {/* Zoom controls */}
          <div className="hidden sm:flex items-center gap-0.5 border-l border-slate-700/80 pl-1 ml-0.5">
            <button
              type="button"
              onClick={onZoomOut}
              className="p-1 text-slate-400 hover:text-white"
              title="Zoom Out"
            >
              <ZoomOut className="w-3 h-3" />
            </button>
            <button
              type="button"
              onClick={onResetZoom}
              className="text-[10px] font-mono text-slate-400 hover:text-white px-1"
              title="Reset Zoom"
            >
              {zoomLevel}%
            </button>
            <button
              type="button"
              onClick={onZoomIn}
              className="p-1 text-slate-400 hover:text-white"
              title="Zoom In"
            >
              <ZoomIn className="w-3 h-3" />
            </button>
          </div>

          {/* Exit Zen Button */}
          <button
            type="button"
            onClick={onExitZen}
            className="p-1.5 ml-1 rounded-full bg-rose-500/20 text-rose-300 hover:bg-rose-500 hover:text-white transition-all border border-rose-500/30"
            title="Exit Zen Mode"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Quick Sliders Floating Drawer */}
      <LabZenSlidersDrawer
        isOpen={showSliders}
        onClose={() => setShowSliders(false)}
        activeExp={activeExp}
        activeAISim={activeAISim}
        params={params}
        onParamChange={onParamChange}
        onReset={onResetParams}
        isAISimMode={isAISimMode}
      />

      {/* Bottom Floating Minimal Gauges Pill */}
      {liveGauges.length > 0 && (
        <div className="absolute bottom-3 inset-x-0 z-30 flex justify-center pointer-events-none">
          <div className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/85 backdrop-blur-md border border-slate-700/60 shadow-lg pointer-events-auto">
            {liveGauges.slice(0, 3).map((g, gIdx) => (
              <div key={`${g.label}-${gIdx}`} className="flex items-center gap-1 text-[11px]">
                <span className="text-slate-400">{g.label}:</span>
                <span
                  className={`font-mono font-bold ${
                    g.color === "cyan"
                      ? "text-cyan-400"
                      : g.color === "emerald"
                      ? "text-emerald-400"
                      : "text-amber-400"
                  }`}
                >
                  {g.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
};
