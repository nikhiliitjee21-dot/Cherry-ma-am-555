import React from "react";
import { Sliders, RotateCcw, Minus, Plus } from "lucide-react";
import { LabExperiment, AISimulationSpec } from "./labTypes";
import { LabQuickToggles } from "./LabQuickToggles";

interface LabParameterDeckProps {
  activeExp: LabExperiment;
  activeAISim: AISimulationSpec | null;
  params: Record<string, number>;
  onParamChange: (key: string, val: number) => void;
  onReset: () => void;
  isAISimMode?: boolean;
}

export const LabParameterDeck: React.FC<LabParameterDeckProps> = ({
  activeExp,
  activeAISim,
  params,
  onParamChange,
  onReset,
  isAISimMode = false,
}) => {
  if (isAISimMode && !activeAISim) {
    return (
      <div
        id="lab-parameter-deck-root"
        className="w-full shrink-0 bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl p-3.5 sm:p-4 shadow-xs text-left space-y-3 select-none"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Sliders className="w-4 h-4 text-[#796AEF]" />
            <h4 className="text-xs sm:text-sm font-bold text-slate-800 font-sans">
              Parameters & Sliders
            </h4>
            <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 text-[10px] font-bold">
              Live
            </span>
          </div>
          <button
            type="button"
            onClick={onReset}
            className="px-2.5 py-1 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-600 hover:text-slate-900 text-xs font-bold flex items-center gap-1 active:scale-95 cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        </div>

        <div className="border-2 border-dashed border-slate-200 rounded-2xl p-4 sm:p-5 text-center text-xs font-bold text-slate-400 bg-slate-50/50">
          Generate or select an AI simulation to view live controls
        </div>
      </div>
    );
  }

  const paramConfigs = isAISimMode && activeAISim
    ? activeAISim.parameters.map((p) => ({
        key: p.key,
        label: p.label,
        min: p.min,
        max: p.max,
        step: p.step,
        unit: p.unit,
      }))
    : activeExp?.paramConfigs || [];

  const handleStepParam = (key: string, delta: number, min: number, max: number) => {
    const current = params[key] ?? min;
    const next = Math.max(min, Math.min(max, Math.round((current + delta) * 100) / 100));
    onParamChange(key, next);
  };

  return (
    <div
      id="lab-parameter-deck-root"
      className="w-full shrink-0 bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl p-3 sm:p-4 shadow-xs text-left space-y-3 select-none"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Sliders className="w-4 h-4 text-[#796AEF]" />
          <h4 className="text-xs sm:text-sm font-bold text-slate-800 font-sans">
            Parameters & Sliders
          </h4>
          <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 text-[10px] font-bold">
            Live
          </span>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="px-2.5 py-1 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-600 hover:text-slate-900 text-xs font-bold flex items-center gap-1 active:scale-95 cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* 2-Column Grid of Sliders */}
      <div className="grid grid-cols-2 gap-2">
        {paramConfigs.map((cfg, idx) => {
          const val = params[cfg.key] ?? cfg.min;
          return (
            <div
              key={`${cfg.key}-${idx}`}
              className="p-2 sm:p-2.5 rounded-xl sm:rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-1.5 min-w-0"
            >
              <div className="flex items-center justify-between gap-1 min-w-0">
                <span className="text-[10px] sm:text-[11px] font-bold text-slate-800 truncate" title={cfg.label}>
                  {cfg.label}
                </span>
                <span className="text-[9.5px] sm:text-[10px] font-mono font-bold text-[#796AEF] bg-indigo-50 border border-indigo-100 px-1.5 py-0.5 rounded-md shrink-0">
                  {val} {cfg.unit}
                </span>
              </div>

              {/* Slider Row with [-] and [+] Micro Buttons */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleStepParam(cfg.key, -cfg.step, cfg.min, cfg.max)}
                  className="w-5 h-5 sm:w-6 sm:h-6 rounded-md bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 flex items-center justify-center shrink-0 cursor-pointer active:scale-95 shadow-3xs"
                >
                  <Minus className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                </button>

                <input
                  type="range"
                  min={cfg.min}
                  max={cfg.max}
                  step={cfg.step}
                  value={val}
                  onChange={(e) => onParamChange(cfg.key, parseFloat(e.target.value))}
                  className="flex-1 accent-[#796AEF] h-1.5 bg-slate-200 rounded-lg cursor-pointer min-w-0"
                />

                <button
                  type="button"
                  onClick={() => handleStepParam(cfg.key, cfg.step, cfg.min, cfg.max)}
                  className="w-5 h-5 sm:w-6 sm:h-6 rounded-md bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 flex items-center justify-center shrink-0 cursor-pointer active:scale-95 shadow-3xs"
                >
                  <Plus className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Toggles Sub-component (Only for Preset Ready Experiments) */}
      {!isAISimMode && (
        <LabQuickToggles
          activeExp={activeExp}
          params={params}
          onParamChange={onParamChange}
        />
      )}
    </div>
  );
};

export default LabParameterDeck;
