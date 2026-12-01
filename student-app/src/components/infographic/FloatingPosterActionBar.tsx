import React from "react";
import { Download, FileText, RefreshCw } from "lucide-react";

export interface FloatingPosterActionBarProps {
  onExportPNG: () => void;
  onExportPDF: () => void;
  onCopyImage?: () => void;
  onPrint?: () => void;
  isExporting: boolean;
}

/**
 * Ultra-Clean Minimal Floating Action Bar (Fallback)
 */
export const FloatingPosterActionBar: React.FC<FloatingPosterActionBarProps> = ({
  onExportPNG,
  onExportPDF,
  isExporting,
}) => {
  return (
    <div className="no-print fixed bottom-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 p-1.5 rounded-full bg-slate-900/95 backdrop-blur-xl border border-slate-700/80 shadow-[0_12px_36px_rgba(0,0,0,0.6)] text-xs text-white max-w-sm mx-auto select-none">
      <button
        type="button"
        onClick={onExportPNG}
        disabled={isExporting}
        className="min-h-[38px] px-4 rounded-full bg-[#796AEF] hover:bg-indigo-600 active:scale-95 text-white font-bold transition cursor-pointer flex items-center gap-1.5 shadow-md disabled:opacity-50"
        title="Download Ultra HD Poster (PNG)"
      >
        {isExporting ? (
          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
        ) : (
          <Download className="w-4 h-4" />
        )}
        <span>{isExporting ? "Saving..." : "Download HD"}</span>
      </button>

      <button
        type="button"
        onClick={onExportPDF}
        disabled={isExporting}
        className="min-h-[38px] px-3.5 rounded-full bg-white/10 hover:bg-white/15 active:scale-95 text-slate-200 font-semibold transition cursor-pointer flex items-center gap-1.5 border border-white/10 disabled:opacity-50"
        title="Download Print-Ready A4 PDF"
      >
        <FileText className="w-3.5 h-3.5 text-indigo-300" />
        <span>PDF</span>
      </button>
    </div>
  );
};

export default FloatingPosterActionBar;
