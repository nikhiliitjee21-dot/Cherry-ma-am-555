import React from "react";
import { Sliders, X, RotateCcw, Minus, Plus } from "lucide-react";
import { LabExperiment, AISimulationSpec } from "./labTypes";

interface LabZenSlidersDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeExp: LabExperiment;
  activeAISim: AISimulationSpec | null;
  params: Record<string, number>;
  onParamChange: (key: string, val: number) => void;
  onReset: () => void;
  isAISimMode?: boolean;
}

export const LabZenSlidersDrawer: React.FC<LabZenSlidersDrawerProps> = ({
  isOpen,
  onClose,
  activeExp,
  activeAISim,
  params,
  onParamChange,
  onReset,
  isAISimMode = false,
}) => {
  if (!isOpen) return null;

  const paramConfigs = isAISimMode && activeAISim
    ? activeAISim.parameters.map((p) => ({
        key: p.key,
        label: p.label,
        min: p.min,
        max: p.max,
        step: p.step,
        unit: p.unit,
        symbol: p.symbol,
      }))
    : activeExp.parameters || [];

  return (
    <div className="absolute inset-x-3 bottom-14 sm:inset-x-auto sm:right-4 sm:bottom-16 sm:w-84 z-50 animate-in fade-in slide-in-from-bottom-4 duration-200">
      <div className="bg-slate-900/90 backdrop-blur-md border border-slate-700/80 rounded-2xl p-3.5 shadow-2xl space-y-3 text-left">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <div className="flex items-center gap-1.5 text-white">
            <Sliders className="w-3.5 h-3.5 text-[#796AEF]" />
            <span className="text-xs font-bold tracking-wide">Quick Controls</span>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onReset}
              className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
              title="Reset Parameters"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
              title="Close Drawer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Sliders list */}
        <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1 scrollbar-thin">
          {paramConfigs.map((param) => {
            const currentVal = params[param.key] ?? param.min;
            return (
              <div key={param.key} className="space-y-1 bg-slate-950/40 p-2 rounded-xl border border-slate-800/60">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-medium text-slate-300 truncate max-w-[170px]">
                    {param.label}
                  </span>
                  <span className="font-mono font-bold text-emerald-400">
                    {currentVal} {param.unit}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onParamChange(param.key, Math.max(param.min, currentVal - param.step))}
                    className="w-5 h-5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center text-[10px] shrink-0"
                  >
                    <Minus className="w-2.5 h-2.5" />
                  </button>
                  <input
                    type="range"
                    min={param.min}
                    max={param.max}
                    step={param.step}
                    value={currentVal}
                    onChange={(e) => onParamChange(param.key, parseFloat(e.target.value))}
                    className="flex-1 accent-[#796AEF] h-1.5 bg-slate-800 rounded-lg cursor-pointer"
                  />
                  <button
                    type="button"
                    onClick={() => onParamChange(param.key, Math.min(param.max, currentVal + param.step))}
                    className="w-5 h-5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center text-[10px] shrink-0"
                  >
                    <Plus className="w-2.5 h-2.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
