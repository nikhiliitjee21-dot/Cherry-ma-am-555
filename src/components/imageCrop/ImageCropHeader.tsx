import React from "react";
import { Crop, X } from "lucide-react";

interface ImageCropHeaderProps {
  onCancel: () => void;
}

export const ImageCropHeader: React.FC<ImageCropHeaderProps> = ({ onCancel }) => {
  return (
    <div className="flex items-center justify-between text-white bg-slate-900/80 px-4 py-3 rounded-2xl border border-slate-800 shadow-lg shrink-0">
      <div className="flex items-center gap-2">
        <Crop className="w-5 h-5 text-emerald-400" />
        <h3 className="font-bold text-sm sm:text-base tracking-tight text-slate-100">
          Crop & Rotate Homework Photo
        </h3>
      </div>
      <button
        type="button"
        onClick={onCancel}
        className="p-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
        aria-label="Close"
      >
        <X className="w-5 h-5" />
      </button>
    </div>
  );
};
