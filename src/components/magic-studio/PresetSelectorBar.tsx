/**
 * PresetSelectorBar.tsx
 * Horizontal touch-friendly preset strip for all 10 Magic Studio transformations.
 * Adheres strictly to < 300 LOC cap and brand design system (#796AEF).
 */
import React from "react";
import { DEFAULT_MAGIC_PRESETS, MagicStudioPresetId, MagicStudioResult } from "../../types/magicStudio";

interface PresetSelectorBarProps {
  activePreset: MagicStudioPresetId;
  onSelectPreset: (id: MagicStudioPresetId) => void;
  resultsMap?: Record<string, MagicStudioResult>;
  isGenerating?: boolean;
}

export const PresetSelectorBar: React.FC<PresetSelectorBarProps> = ({
  activePreset,
  onSelectPreset,
  resultsMap = {},
  isGenerating = false
}) => {
  return (
    <div className="w-full space-y-2">
      <div className="flex items-center justify-between px-0.5">
        <span className="text-[11px] font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#796AEF]" />
          Choose 1-Click Transformation (14 Presets)
        </span>
        <span className="text-[9px] text-[#796AEF] font-bold bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded-full uppercase">
          Zero Typing
        </span>
      </div>

      {/* Horizontal Scroll Strip */}
      <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-1 px-0.5 scroll-smooth">
        {DEFAULT_MAGIC_PRESETS.map((preset) => {
          const isActive = activePreset === preset.id;
          const isCached = Boolean(resultsMap[preset.id]);
          const isCurrentGenerating = isActive && isGenerating;

          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => onSelectPreset(preset.id)}
              disabled={isGenerating}
              className={`shrink-0 py-2 px-3 rounded-xl flex items-center gap-2 border transition-all duration-200 cursor-pointer select-none active:scale-95 ${
                isActive
                  ? "bg-[#796AEF] text-white border-[#796AEF] shadow-xs font-bold ring-2 ring-[#796AEF]/25"
                  : isCached
                  ? "bg-indigo-50/70 border-indigo-200 text-slate-800 font-semibold hover:border-[#796AEF]"
                  : "bg-white border-slate-200/90 text-slate-700 font-medium hover:border-slate-300 shadow-2xs"
              }`}
            >
              <span className="text-base">{preset.icon}</span>
              <div className="text-left">
                <div className="text-xs font-bold tracking-tight leading-tight flex items-center gap-1">
                  <span>{preset.label}</span>
                  {isCached && !isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" title="Ready" />
                  )}
                  {isCurrentGenerating && (
                    <span className="animate-spin text-[10px]">⏳</span>
                  )}
                </div>
                <div
                  className={`text-[9px] ${
                    isActive ? "text-indigo-100" : "text-slate-500"
                  }`}
                >
                  {preset.badge}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default PresetSelectorBar;
