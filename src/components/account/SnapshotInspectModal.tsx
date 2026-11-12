import React, { useState, useEffect } from "react";
import { X, Trash2, FileDown, Image as ImageIcon, Loader2 } from "lucide-react";
import { MathRenderer } from "../MathRenderer";
import { exportSnapshotToPdf, downloadSnapshotImage } from "../../utils/pdf/snapshotPdfExporter";

export interface SnapshotInspectModalProps {
  snapshot: any | null;
  subject?: string;
  onClose: () => void;
  onDelete: (id: string) => void;
}

export const SnapshotInspectModal: React.FC<SnapshotInspectModalProps> = ({
  snapshot,
  subject = "Science",
  onClose,
  onDelete,
}) => {
  const [isExportingPdf, setIsExportingPdf] = useState(false);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!snapshot) return null;

  const handleDownloadPdf = async () => {
    setIsExportingPdf(true);
    try {
      await exportSnapshotToPdf(snapshot);
    } catch (err) {
      console.error("Modal PDF export failed:", err);
    } finally {
      setIsExportingPdf(false);
    }
  };

  const handleDownloadImage = () => {
    downloadSnapshotImage(snapshot);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-5 animate-fade-in select-none"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-slate-900 border border-slate-700/80 rounded-2xl sm:rounded-3xl max-w-3xl w-full flex flex-col shadow-2xl overflow-hidden max-h-[94vh] sm:max-h-[92vh]"
      >
        {/* Header */}
        <div className="px-4 py-3 sm:px-5 sm:py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5 min-w-0 pr-2">
            <span className="w-8 h-8 rounded-xl bg-sky-500/15 text-sky-400 border border-sky-500/30 flex items-center justify-center text-sm shadow-inner shrink-0">
              📸
            </span>
            <div className="min-w-0">
              <h4 className="text-xs sm:text-sm font-bold text-white tracking-tight truncate">
                {snapshot.topicTitle || "Classroom Blackboard Snapshot"}
              </h4>
              <span className="text-[10px] sm:text-[11px] font-mono text-sky-300 truncate block">
                {snapshot.subject || subject} • CBSE Class 10
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center active:scale-95 shrink-0"
            title="Close modal"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body: Exact Blackboard Screenshot */}
        <div className="p-3 sm:p-6 overflow-y-auto flex-1 flex flex-col items-center justify-center bg-black/80 space-y-3">
          {snapshot.imgData ? (
            <div className="w-full flex items-center justify-center rounded-xl sm:rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-2xl p-1">
              <img
                src={snapshot.imgData}
                alt={snapshot.topicTitle || "Blackboard lecture screenshot"}
                className="max-h-[52vh] sm:max-h-[62vh] w-auto max-w-full object-contain rounded-lg sm:rounded-xl"
              />
            </div>
          ) : (
            <div className="p-12 text-slate-500 text-xs font-mono">
              No preview image available
            </div>
          )}

          {snapshot.description && (
            <div className="w-full bg-slate-900/90 border border-slate-800 rounded-xl p-3 sm:p-3.5 text-xs text-slate-300 leading-relaxed font-mono select-text">
              <MathRenderer text={snapshot.description} />
            </div>
          )}
        </div>

        {/* Footer: Direct Actions (Mobile Thumb Optimized) */}
        <div className="px-3.5 py-3 sm:px-5 sm:py-3.5 bg-slate-950 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 shrink-0">
          {/* Primary Actions Group */}
          <div className="flex items-center gap-2 w-full sm:w-auto order-1 sm:order-2">
            {/* Download PDF button (Primary Action) */}
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={isExportingPdf}
              className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-sm min-h-[44px] active:scale-95 disabled:opacity-50 select-none"
              title="Download as print-ready A4 PDF"
            >
              {isExportingPdf ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Generating PDF...</span>
                </>
              ) : (
                <>
                  <FileDown className="w-4 h-4" />
                  <span>Download PDF</span>
                </>
              )}
            </button>

            {/* Download Image button */}
            <button
              type="button"
              onClick={handleDownloadImage}
              className="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 min-h-[44px] active:scale-95 select-none shrink-0"
              title="Download exact high-res image file"
            >
              <ImageIcon className="w-4 h-4 text-sky-400" />
              <span>Image</span>
            </button>
          </div>

          {/* Secondary: Delete button */}
          <div className="flex items-center justify-end sm:justify-start w-full sm:w-auto order-2 sm:order-1">
            <button
              type="button"
              onClick={() => {
                onDelete(snapshot.id);
                onClose();
              }}
              className="w-full sm:w-auto px-3.5 py-2 rounded-xl text-xs font-mono font-bold text-rose-400 hover:text-rose-300 hover:bg-rose-500/15 border border-rose-500/30 transition-all cursor-pointer flex items-center justify-center gap-1.5 min-h-[38px] sm:min-h-[44px] active:scale-95 select-none"
              title="Delete Snapshot"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete Slide</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
