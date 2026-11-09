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
  { id: "free", label: "Free" },
  { id: "1:1", label: "1:1 Square" },
  { id: "4:3", label: "4:3 Doc" },
  { id: "3:4", label: "3:4 Page" },
  { id: "A4", label: "A4 Page" },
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
    <div className="bg-slate-900 border border-slate-800 p-3 rounded-2xl space-y-3 shadow-xl shrink-0">
      {/* Aspect Ratio Presets */}
      <div className="flex items-center justify-center gap-1.5 overflow-x-auto no-scrollbar text-xs">
        <span className="text-slate-400 font-mono text-[10px] uppercase font-bold shrink-0 mr-1">
          Aspect:
        </span>
        {ASPECT_PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            onClick={() => applyAspectPreset(preset.id)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
              aspectPreset === preset.id
                ? "bg-emerald-500 text-slate-950 font-bold"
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
            className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
            title="Rotate 90° Counter-Clockwise"
          >
            <RotateCcw className="w-4 h-4 text-emerald-400" />
            <span className="hidden sm:inline">Rotate Left</span>
          </button>
          <button
            type="button"
            onClick={rotateRight}
            className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
            title="Rotate 90° Clockwise"
          >
            <RotateCw className="w-4 h-4 text-emerald-400" />
            <span className="hidden sm:inline">Rotate Right</span>
          </button>
          <button
            type="button"
            onClick={resetAll}
            className="px-2.5 py-2 bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white rounded-xl text-xs font-medium transition-all cursor-pointer"
            title="Reset Crop & Rotation"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Confirm & Cancel Buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-bold transition-all cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={isProcessing}
            onClick={processCropAndExport}
            className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 rounded-xl text-xs sm:text-sm font-black flex items-center gap-1.5 shadow-lg transition-all cursor-pointer active:scale-95 disabled:opacity-50"
          >
            {isProcessing ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Cropping...</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>Crop & Attach Photo</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
