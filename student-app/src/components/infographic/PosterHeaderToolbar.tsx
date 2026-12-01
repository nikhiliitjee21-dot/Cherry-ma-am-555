import React from "react";
import {
  ArrowLeft,
  Download,
  FileText,
  RefreshCw,
} from "lucide-react";

export interface PosterHeaderToolbarProps {
  cleanMainTitle: string;
  cleanSubject: string;
  cleanChapter: string;
  cleanGrade: string;
  zoomLevel?: number;
  setZoomLevel?: React.Dispatch<React.SetStateAction<number>>;
  onClose?: () => void;
  onStartLecture?: (title: string) => void;
  onPlayAudioOverview?: () => void;
  isGeneratingAudio?: boolean;
  onCopyMarkdown?: () => void;
  onCopyImage?: () => void;
  onSaveToBinder?: () => void;
  savedToBinder?: boolean;
  isSavingBinder?: boolean;
  onPrint?: () => void;
  onExportPDF: () => void;
  onRegenerate?: () => void;
  onExportPNG: () => void;
  isExporting: boolean;
}

/**
 * Ultra-Clean Minimalist Header Toolbar
 * Stripped of redundant buttons (copy, print, binder, extraneous emojis)
 * Focuses purely on clean navigation, title recognition, and crisp download triggers.
 */
export const PosterHeaderToolbar: React.FC<PosterHeaderToolbarProps> = ({
  cleanMainTitle,
  cleanSubject,
  cleanGrade,
  onClose,
  onExportPDF,
  onRegenerate,
  onExportPNG,
  isExporting,
}) => {
  return (
    <header className="no-print bg-[#0C201A]/95 backdrop-blur-md border-b border-emerald-900/50 text-white px-3 sm:px-5 py-2.5 flex items-center justify-between gap-2 shrink-0 z-20 select-none">
      {/* Left: Clean Back Button & Minimal Title */}
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-full hover:bg-white/10 active:bg-white/20 text-slate-200 hover:text-white transition-colors cursor-pointer shrink-0 flex items-center justify-center"
            title="Back to Study Desk"
            aria-label="Back"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        )}

        <div className="text-left min-w-0">
          <h2 className="text-xs sm:text-sm md:text-base font-bold text-white tracking-tight truncate max-w-[160px] xs:max-w-[220px] sm:max-w-xs md:max-w-md">
            {cleanMainTitle}
          </h2>
          <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-medium truncate">
            <span className="text-indigo-400 font-semibold">{cleanSubject}</span>
            <span>•</span>
            <span>{cleanGrade}</span>
          </div>
        </div>
      </div>


      {/* Right: Ultra-Clean Download Actions */}
      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        {onRegenerate && (
          <button
            type="button"
            onClick={onRegenerate}
            disabled={isExporting}
            className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 active:bg-white/20 text-slate-300 hover:text-white transition cursor-pointer flex items-center justify-center border border-white/10 disabled:opacity-50"
            title="Regenerate Poster"
            aria-label="Regenerate Poster"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        )}

        {/* Clean PDF Download Trigger */}
        <button
          type="button"
          onClick={onExportPDF}
          disabled={isExporting}
          className="min-h-[38px] px-2.5 sm:px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 active:scale-95 text-slate-200 hover:text-white font-semibold text-xs transition cursor-pointer border border-white/15 flex items-center gap-1.5 disabled:opacity-50"
          title="Download Print-Ready A4 PDF"
        >
          <FileText className="w-3.5 h-3.5 text-indigo-300" />
          <span className="hidden xs:inline">PDF</span>
        </button>

        {/* Primary Download HD PNG Trigger */}
        <button
          type="button"
          onClick={onExportPNG}
          disabled={isExporting}
          className="min-h-[38px] px-3.5 sm:px-4 py-1.5 rounded-xl bg-[#796AEF] hover:bg-indigo-600 active:scale-95 text-white font-bold text-xs shadow-md transition-all disabled:opacity-50 cursor-pointer flex items-center gap-1.5 shrink-0"
          title="Download Ultra HD 2.0x Poster"
        >
          {isExporting ? (
            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Download className="w-4 h-4" />
          )}
          <span>{isExporting ? "Saving..." : "Download HD"}</span>
        </button>
      </div>
    </header>
  );
};

export default PosterHeaderToolbar;
