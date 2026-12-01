/**
 * LabCanvasTopHUD.tsx
 * Consolidated, uncluttered Top HUD for the STEM Lab Simulation Stage.
 * Features an integrated media playback pill, unified view options, and clean mobile ergonomics.
 *
 * Strict < 120 LOC, 100% modular.
 */
import React from "react";
import { Play, Pause, StepForward, RotateCcw, PlusCircle } from "lucide-react";
import { LabExperiment, AISimulationSpec } from "./labTypes";
import { LabViewOptionsDropdown } from "./LabViewOptionsDropdown";

interface LabCanvasTopHUDProps {
  activeExp: LabExperiment;
  activeAISim: AISimulationSpec | null;
  isAISimMode?: boolean;
  generatingTopic?: string;
  isLive: boolean;
  onToggleLive: () => void;
  onStepForward: () => void;
  onReset: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onOpenCinema?: () => void;
  isZenMode?: boolean;
  onToggleZenMode?: () => void;
  onLogReading: () => void;
  logCount?: number;
}

export const LabCanvasTopHUD: React.FC<LabCanvasTopHUDProps> = ({
  activeExp,
  activeAISim,
  isAISimMode = false,
  generatingTopic = "",
  isLive,
  onToggleLive,
  onStepForward,
  onReset,
  isFullscreen,
  onToggleFullscreen,
  onOpenCinema,
  isZenMode = false,
  onToggleZenMode,
  onLogReading,
  logCount = 0,
}) => {
  const currentTitle = isAISimMode
    ? activeAISim?.title || (generatingTopic ? `Generating: ${generatingTopic}` : "AI Sim Studio")
    : activeExp.title;

  return (
    <div className="bg-[#0F172A]/95 backdrop-blur-md px-3 sm:px-4 py-2 border-b border-slate-800/90 flex items-center justify-between gap-2 z-30 select-none">
      {/* Left: Experiment Icon & Title with Status Indicator */}
      <div className="flex items-center gap-2 min-w-0">
        <span className="text-base shrink-0">
          {isAISimMode ? "✨" : activeExp.icon}
        </span>
        <div className="flex items-center gap-1.5 min-w-0">
          <span
            className={`w-2 h-2 rounded-full shrink-0 ${
              isLive ? "bg-emerald-400 animate-pulse" : "bg-amber-400"
            }`}
            title={isLive ? "Simulation Running" : "Simulation Paused"}
          />
          <span
            className="text-xs font-bold text-white tracking-wide truncate max-w-[145px] xs:max-w-[190px] sm:max-w-[240px]"
            title={currentTitle}
          >
            {currentTitle}
          </span>
        </div>
      </div>

      {/* Right: Consolidated Control Strips */}
      <div className="flex items-center gap-1.5 shrink-0">
        {/* 1. Integrated Media Playback Pill */}
        <div className="inline-flex items-center bg-slate-900/90 border border-slate-800 rounded-xl p-0.5 shadow-xs">
          <button
            type="button"
            onClick={onToggleLive}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer transition-all active:scale-95 ${
              isLive
                ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40"
                : "bg-amber-500/20 text-amber-400 border border-amber-500/40"
            }`}
            title={isLive ? "Pause Simulation" : "Start Simulation"}
          >
            {isLive ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            <span className="hidden xs:inline">{isLive ? "Live" : "Pause"}</span>
          </button>

          <button
            type="button"
            onClick={onStepForward}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            title="Step Forward 0.05s"
          >
            <StepForward className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={onReset}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            title="Reset Simulation"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 2. Unified View Options Dropdown (Zen, 75% Cinema, Fullscreen) */}
        <LabViewOptionsDropdown
          isFullscreen={isFullscreen}
          onToggleFullscreen={onToggleFullscreen}
          onOpenCinema={onOpenCinema}
          isZenMode={isZenMode}
          onToggleZenMode={onToggleZenMode}
        />

        {/* 3. Log Reading Action */}
        <button
          type="button"
          onClick={onLogReading}
          className="px-2.5 py-1.5 rounded-xl bg-[#796AEF] hover:bg-indigo-600 text-white text-xs font-bold flex items-center gap-1 shadow-xs transition-all active:scale-95 cursor-pointer"
          title="Log Current Reading"
        >
          <PlusCircle className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Log</span>
          {logCount > 0 && (
            <span className="min-w-[16px] h-4 px-1 rounded-full bg-white/25 text-[9px] flex items-center justify-center font-bold">
              {logCount}
            </span>
          )}
        </button>
      </div>
    </div>
  );
};

export default LabCanvasTopHUD;
