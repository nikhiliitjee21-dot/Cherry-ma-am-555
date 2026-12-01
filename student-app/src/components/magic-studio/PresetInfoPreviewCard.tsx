/**
 * PresetInfoPreviewCard.tsx
 * Modern, high-contrast capability card explaining selected transformation preset.
 * Formatted to match My Hub / STEM Lab / Battle Arena rounded-3xl Bento design.
 * Strict < 200 LOC cap and brand design system (#796AEF).
 */
import React from "react";
import { Sparkles, Layers, Compass, UploadCloud } from "lucide-react";
import { MagicStudioPresetMeta } from "../../types/magicStudio";

interface PresetInfoPreviewCardProps {
  meta: MagicStudioPresetMeta;
  hasUploadedFiles: boolean;
  onTriggerUpload?: () => void;
}

export const PresetInfoPreviewCard: React.FC<PresetInfoPreviewCardProps> = ({
  meta,
  hasUploadedFiles,
  onTriggerUpload,
}) => {
  return (
    <div className="w-full bg-white border border-slate-200/90 rounded-3xl p-4 sm:p-5 text-left shadow-2xs space-y-3.5 transition-all">
      {/* Header with Preset Icon, Label, and Badge */}
      <div className="flex items-start justify-between gap-2.5 pb-3 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <span className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-2xl shadow-2xs shrink-0">
            {meta.icon}
          </span>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-sm sm:text-base font-black text-slate-900 tracking-tight">
                {meta.label}
              </h4>
              <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#EEF0FE] text-[#5540E8] border border-indigo-100 uppercase tracking-wide">
                {meta.badge}
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium mt-0.5">
              {meta.tagline}
            </p>
          </div>
        </div>
      </div>

      {/* Detailed Transformation Explanation */}
      <div className="space-y-2.5 text-xs text-slate-700 leading-relaxed">
        <div className="p-3 bg-slate-50/90 rounded-2xl border border-slate-200/70 space-y-1.5">
          <span className="text-[10.5px] font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>What this preset does:</span>
          </span>
          <p className="text-slate-700 text-xs leading-relaxed">
            {meta.description}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-0.5">
          <div className="p-3 bg-indigo-50/60 rounded-2xl border border-indigo-100/80 text-xs space-y-1">
            <span className="font-bold text-[#5540E8] flex items-center gap-1 text-[10.5px] uppercase tracking-wider">
              <Layers className="w-3.5 h-3.5" />
              <span>Output Style:</span>
            </span>
            <span className="text-slate-700 text-[11.5px] block font-medium">
              {meta.outputFormat}
            </span>
          </div>

          <div className="p-3 bg-emerald-50/60 rounded-2xl border border-emerald-100/80 text-xs space-y-1">
            <span className="font-bold text-emerald-700 flex items-center gap-1 text-[10.5px] uppercase tracking-wider">
              <Compass className="w-3.5 h-3.5" />
              <span>Best Used For:</span>
            </span>
            <span className="text-slate-700 text-[11.5px] block font-medium">
              {meta.bestFor}
            </span>
          </div>
        </div>
      </div>

      {/* Pre-Upload Callout Hint */}
      {!hasUploadedFiles && (
        <div className="pt-0.5">
          <div className="p-3.5 bg-amber-50/80 border border-amber-200/90 rounded-2xl flex items-center justify-between gap-3 text-amber-900 text-xs">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="text-lg shrink-0">📸</span>
              <span className="text-xs font-semibold leading-snug">
                Upload textbook pages or PDF above to generate this study card!
              </span>
            </div>
            {onTriggerUpload && (
              <button
                type="button"
                onClick={onTriggerUpload}
                className="shrink-0 py-2 px-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs active:scale-95 transition-all cursor-pointer shadow-2xs flex items-center gap-1.5"
              >
                <UploadCloud className="w-3.5 h-3.5" />
                <span>Upload</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default PresetInfoPreviewCard;
