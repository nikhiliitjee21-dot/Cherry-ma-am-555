import React from "react";
import { RotateCw, RotateCcw, RefreshCw, CheckCircle2 } from "lucide-react";
import { AspectPreset } from "./types";

interface ImageCropControlsProps {
  aspectPreset: AspectPreset;
  applyAspectPreset: (preset: AspectPreset) => void;
  rotateLeft: () => void;
  rotateRight: () => void;
  resetAll: () => void;
  onCancel: () => void;
  processCropAndExport: () => void;
  isProcessing: boolean;
}

const ASPECT_PRESETS: { id: AspectPreset; label: string }[] = [
  { id: "free", label: "Free (फ्री)" },
  { id: "4:3", label: "Question (प्रश्न)" },
  { id: "1:1", label: "1:1 Square" },
  { id: "3:4", label: "Page (पेज)" },
  { id: "A4", label: "A4 Doc" },
];

export const ImageCropControls: React.FC<ImageCropControlsProps> = ({
  aspectPreset,
  applyAspectPreset,
  rotateLeft,
  rotateRight,
  resetAll,
  onCancel,
  processCropAndExport,
  isProcessing,
}) => {
  return (
    <div className="bg-slate-900/90 backdrop-blur-md border border-slate-800 p-3 rounded-2xl space-y-3 shadow-xl shrink-0">
      {/* Aspect Ratio Presets */}
      <div className="flex items-center justify-center gap-1.5 overflow-x-auto no-scrollbar text-xs">
        <span className="text-slate-400 font-mono text-[10px] uppercase font-bold shrink-0 mr-1">
          Preset:
        </span>
        {ASPECT_PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            onClick={() => applyAspectPreset(preset.id)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
              aspectPreset === preset.id
                ? "bg-[#796AEF] text-white font-bold shadow-xs"
                : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            {preset.label}
          </button>
        ))}
      </div>

      {/* Action Buttons: Rotate & Confirm */}
      <div className="flex items-center justify-between gap-2">
        {/* Rotation Controls */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={rotateLeft}
            className="px-2.5 sm:px-3 py-2 bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-200 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
            title="Rotate 90° Left"
          >
            <RotateCcw className="w-3.5 h-3.5 text-indigo-400" />
            <span className="hidden sm:inline">Rotate</span>
          </button>
          <button
            type="button"
            onClick={rotateRight}
            className="px-2.5 sm:px-3 py-2 bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-200 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
            title="Rotate 90° Right"
          >
            <RotateCw className="w-3.5 h-3.5 text-indigo-400" />
            <span className="hidden sm:inline">Rotate</span>
          </button>
          <button
            type="button"
            onClick={resetAll}
            className="px-2.5 py-2 bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-400 hover:text-white rounded-xl text-xs font-medium transition-all cursor-pointer"
            title="Reset to Full View"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Confirm & Cancel Buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="px-3 py-2 bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-300 rounded-xl text-xs font-semibold transition-all cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={isProcessing}
            onClick={processCropAndExport}
            className="px-4 sm:px-5 py-2 bg-gradient-to-r from-indigo-600 via-[#796AEF] to-indigo-600 hover:from-indigo-500 hover:to-indigo-500 text-white rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 shadow-lg active:scale-95 transition-all cursor-pointer disabled:opacity-50"
          >
            {isProcessing ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Cropping...</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>Crop & Solve Question 🚀</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
