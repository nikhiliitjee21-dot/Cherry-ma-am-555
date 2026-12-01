import React from "react";
import { Scan, X } from "lucide-react";

interface ImageCropHeaderProps {
  onCancel: () => void;
}

export const ImageCropHeader: React.FC<ImageCropHeaderProps> = ({ onCancel }) => {
  return (
    <div className="flex items-center justify-between text-white bg-slate-900/90 backdrop-blur-md px-4 py-3 rounded-2xl border border-slate-800 shadow-lg shrink-0">
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-xl bg-indigo-600/30 border border-indigo-400/40 flex items-center justify-center text-[#796AEF]">
          <Scan className="w-4 h-4 text-indigo-400" />
        </div>
        <div>
          <h3 className="font-bold text-xs sm:text-sm tracking-tight text-white flex items-center gap-1.5">
            <span>Select Question to Solve</span>
            <span className="text-[9px] font-mono font-bold px-1.5 py-0.2 rounded-full bg-indigo-500/30 text-indigo-300 border border-indigo-400/30">
              CROP
            </span>
          </h3>
          <p className="text-[10px] text-slate-400">
            Frame only the question or equation you want to scan
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={onCancel}
        className="p-2 rounded-xl hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
        aria-label="Close"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
