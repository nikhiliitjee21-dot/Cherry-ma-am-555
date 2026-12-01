/**
 * LandscapeControlRail.tsx
 * 25% right-hand control rail for Horizontal Landscape Cinema Mode.
 * Designed for comfortable right-thumb manipulation while observing the 75% canvas.
 * Strict < 220 LOC.
 */
import React from "react";
import { Play, Pause, RotateCcw, StepForward, Minimize2, Sliders, Activity } from "lucide-react";
import { LabExperiment, AISimulationSpec } from "../labTypes";
import { LiveGaugeItem } from "../LabCanvasBottomGauges";

interface LandscapeControlRailProps {
  activeExp: LabExperiment;
  activeAISim: AISimulationSpec | null;
  isAISimMode?: boolean;
  params: Record<string, number>;
  onParamChange: (key: string, val: number) => void;
  isLive: boolean;
  onToggleLive: () => void;
  onStepForward: () => void;
  onReset: () => void;
  onCloseCinema: () => void;
  liveGauges?: LiveGaugeItem[];
}

export const LandscapeControlRail: React.FC<LandscapeControlRailProps> = ({
  activeExp,
  activeAISim,
  isAISimMode = false,
  params,
  onParamChange,
  isLive,
  onToggleLive,
  onStepForward,
  onReset,
  onCloseCinema,
  liveGauges = [],
}) => {
  const configs = isAISimMode && activeAISim ? activeAISim.parameters : activeExp.paramConfigs;

  return (
    <div className="w-[28%] min-w-[210px] max-w-[300px] h-full bg-[#0F172A] border-l border-slate-800 flex flex-col justify-between select-none z-20 text-slate-100 shadow-2xl">
      {/* 1. Header Bar: Title + Exit Button */}
      <div className="p-3 border-b border-slate-800/90 flex items-center justify-between gap-2 shrink-0 bg-slate-900/60 backdrop-blur-xs">
        <div className="flex items-center gap-1.5 min-w-0">
          <Sliders className="w-3.5 h-3.5 text-[#796AEF] shrink-0" />
          <span className="text-[11px] font-bold text-white tracking-wide truncate">
            Controls (25%)
          </span>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={onReset}
            title="Reset Simulation"
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer active:scale-95"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={onCloseCinema}
            title="Exit Cinema Mode"
            className="p-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-400 transition-colors cursor-pointer active:scale-95 border border-rose-500/30"
          >
            <Minimize2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 2. Scrollable Body: Live Telemetry + Parameter Sliders */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3 scrollbar-none">
        {/* Live Gauges Strip */}
        {liveGauges.length > 0 && (
          <div className="space-y-1.5">
            <div className="flex items-center gap-1 text-[9.5px] font-bold text-slate-400 uppercase tracking-wider">
              <Activity className="w-3 h-3 text-cyan-400" />
              <span>Real-Time Output</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {liveGauges.map((g, idx) => (
                <div
                  key={idx}
                  className="bg-slate-800/80 rounded-lg p-2 border border-slate-700/60 text-left"
                >
                  <div className="text-[9px] font-medium text-slate-400 truncate">{g.label}</div>
                  <div className="text-[11.5px] font-mono font-bold text-cyan-300 truncate mt-0.5">
                    {g.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Dynamic Sliders List */}
        <div className="space-y-2.5 pt-1">
          <div className="text-[9.5px] font-bold text-slate-400 uppercase tracking-wider text-left">
            Parameters
          </div>

          {configs.map((cfg) => {
            const currentVal = params[cfg.key] ?? ("defaultValue" in cfg ? cfg.defaultValue : cfg.min);
            return (
              <div
                key={cfg.key}
                className="bg-slate-800/50 p-2.5 rounded-xl border border-slate-800 hover:border-slate-700 transition-all text-left space-y-1.5"
              >
                <div className="flex items-center justify-between gap-1 text-[10.5px]">
                  <span className="font-semibold text-slate-200 truncate">{cfg.label}</span>
                  <span className="font-mono font-bold text-[#796AEF] bg-indigo-500/10 px-1.5 py-0.5 rounded text-[10px] border border-indigo-500/20 shrink-0">
                    {currentVal} {cfg.unit}
                  </span>
                </div>

                <input
                  type="range"
                  min={cfg.min}
                  max={cfg.max}
                  step={cfg.step}
                  value={currentVal}
                  onChange={(e) => onParamChange(cfg.key, parseFloat(e.target.value))}
                  className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-[#796AEF]"
                />

                <div className="flex items-center justify-between text-[8.5px] font-mono text-slate-400">
                  <span>{cfg.min}</span>
                  <span>{cfg.max} {cfg.unit}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Bottom Action Bar: Play / Pause / Step */}
      <div className="p-3 border-t border-slate-800 bg-slate-900/80 backdrop-blur-xs flex items-center justify-between gap-2 shrink-0">
        <button
          type="button"
          onClick={onToggleLive}
          className={`flex-1 py-2 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer active:scale-95 shadow-sm ${
            isLive
              ? "bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold"
              : "bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-extrabold"
          }`}
        >
          {isLive ? (
            <>
              <Pause className="w-3.5 h-3.5 fill-current" />
              <span>Pause</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Play</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onStepForward}
          disabled={isLive}
          title="Step Forward"
          className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-300 hover:text-white transition-colors cursor-pointer active:scale-95 shrink-0 border border-slate-700/80"
        >
          <StepForward className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

export default LandscapeControlRail;
