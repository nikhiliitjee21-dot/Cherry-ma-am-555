/**
 * LabLandscapeCinemaView.tsx
 * Full-screen Horizontal Cinema Mode (75% Canvas + 25% Control Rail).
 * Provides an ultra-wide desktop-grade laboratory experience on mobile devices.
 * Strict < 200 LOC.
 */
import React, { useRef } from "react";
import { Sparkles, Minimize2, Tv } from "lucide-react";
import { LabExperiment, AISimulationSpec } from "../labTypes";
import { LiveGaugeItem } from "../LabCanvasBottomGauges";
import { useLabCanvasDraw } from "../useLabCanvasDraw";
import { OpticsInteractiveState } from "../renderOptics";
import { LandscapeControlRail } from "./LandscapeControlRail";

interface LabLandscapeCinemaViewProps {
  isOpen: boolean;
  onClose: () => void;
  activeExp: LabExperiment;
  activeAISim: AISimulationSpec | null;
  isAISimMode?: boolean;
  params: Record<string, number>;
  onParamChange: (key: string, val: number) => void;
  isLive: boolean;
  onToggleLive: () => void;
  onStepForward: () => void;
  onReset: () => void;
  simTime: number;
  liveGauges?: LiveGaugeItem[];
}

export const LabLandscapeCinemaView: React.FC<LabLandscapeCinemaViewProps> = ({
  isOpen,
  onClose,
  activeExp,
  activeAISim,
  isAISimMode = false,
  params,
  onParamChange,
  isLive,
  onToggleLive,
  onStepForward,
  onReset,
  simTime,
  liveGauges = [],
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const opticsStateRef = useRef<OpticsInteractiveState>({
    isDraggingObject: false,
    objX: 0,
    objY: 0,
    hoveringObject: false,
  });

  // Mount 60 FPS Canvas drawing hook configured for full-height Cinema mode
  useLabCanvasDraw({
    canvasRef,
    activeExp,
    activeAISim,
    params,
    simTime,
    isAISimMode,
    zoomLevel: 100,
    isZenMode: true, // enables full parent clientHeight
    showGrid: true,
    opticsStateRef,
  });

  if (!isOpen) return null;

  const currentTitle = isAISimMode
    ? activeAISim?.title || "AI Simulation Lab"
    : activeExp.title;
  const currentFormula = isAISimMode
    ? activeAISim?.conceptFormula
    : activeExp.conceptFormula;

  return (
    <div className="fixed inset-0 z-[999999] w-screen h-[100dvh] bg-[#020617] flex flex-row overflow-hidden select-none animate-fadeIn">
      {/* 1. Left 75% Cinema Canvas Container */}
      <div className="flex-1 h-full relative flex flex-col bg-[#020617] overflow-hidden">
        {/* Floating Top Header on Canvas */}
        <div className="absolute top-2 left-3 right-3 z-10 flex items-center justify-between gap-2 pointer-events-none">
          {/* Left Title & 75% Cinema Badge */}
          <div className="flex items-center gap-2 pointer-events-auto bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-800 shadow-md">
            <span className="text-sm shrink-0">
              {isAISimMode ? "✨" : activeExp.icon}
            </span>
            <div className="min-w-0">
              <span className="text-xs font-bold text-white tracking-wide truncate max-w-[200px] sm:max-w-[320px] block">
                {currentTitle}
              </span>
            </div>
            <span className="hidden sm:inline-flex items-center gap-1 text-[9.5px] font-mono font-bold text-[#796AEF] bg-indigo-500/10 px-2 py-0.5 rounded-md border border-indigo-500/20 shrink-0">
              <Tv className="w-3 h-3 text-[#796AEF]" />
              <span>75% Cinema Canvas</span>
            </span>
          </div>

          {/* Formula Pill & Quick Exit Button */}
          <div className="flex items-center gap-2 pointer-events-auto">
            {currentFormula && (
              <div className="hidden md:flex items-center gap-1.5 bg-slate-900/80 backdrop-blur-md px-2.5 py-1.5 rounded-xl border border-slate-800 text-[10px] font-mono text-cyan-300">
                <span className="text-[9px] text-slate-400 font-sans">Formula:</span>
                <span className="truncate max-w-[240px]">{currentFormula}</span>
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-xl bg-slate-900/80 hover:bg-rose-500/20 text-slate-300 hover:text-rose-400 border border-slate-800 hover:border-rose-500/30 backdrop-blur-md transition-all cursor-pointer active:scale-95 shadow-md"
              title="Exit Cinema Mode (Esc)"
            >
              <Minimize2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 60 FPS Active Canvas */}
        <div className="flex-1 w-full h-full relative">
          <canvas
            ref={canvasRef}
            className="w-full h-full block touch-none cursor-crosshair"
          />
        </div>

        {/* Bottom Floating Hint */}
        <div className="absolute bottom-2 left-3 z-10 pointer-events-none">
          <div className="flex items-center gap-1 text-[9px] font-medium text-slate-400 bg-slate-950/70 backdrop-blur-xs px-2 py-1 rounded-lg border border-slate-800/60">
            <Sparkles className="w-3 h-3 text-amber-400 shrink-0" />
            <span>Real-time 60 FPS • Adjust right rail sliders to observe vectors</span>
          </div>
        </div>
      </div>

      {/* 2. Right 25% Control Rail */}
      <LandscapeControlRail
        activeExp={activeExp}
        activeAISim={activeAISim}
        isAISimMode={isAISimMode}
        params={params}
        onParamChange={onParamChange}
        isLive={isLive}
        onToggleLive={onToggleLive}
        onStepForward={onStepForward}
        onReset={onReset}
        onCloseCinema={onClose}
        liveGauges={liveGauges}
      />
    </div>
  );
};

export default LabLandscapeCinemaView;
