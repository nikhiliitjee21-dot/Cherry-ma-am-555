import React, { useState } from "react";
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
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 animate-fade-in">
      <div className="bg-slate-900 border border-slate-700/80 rounded-3xl max-w-3xl w-full flex flex-col shadow-2xl overflow-hidden max-h-[92vh]">
        {/* Header */}
        <div className="px-5 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-sky-500/15 text-sky-400 border border-sky-500/30 flex items-center justify-center text-sm shadow-inner">
              📸
            </span>
            <div>
              <h4 className="text-sm font-bold text-white tracking-tight">
                {snapshot.topicTitle || "Classroom Blackboard Snapshot"}
              </h4>
              <span className="text-[11px] font-mono text-sky-300">
                {snapshot.subject || subject} • CBSE Class 10
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
            title="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body: Exact Blackboard Screenshot */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 flex flex-col items-center justify-center bg-black/70 space-y-3.5">
          {snapshot.imgData ? (
            <div className="w-full flex items-center justify-center rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-2xl p-1">
              <img
                src={snapshot.imgData}
                alt={snapshot.topicTitle || "Blackboard lecture screenshot"}
                className="max-h-[62vh] w-auto max-w-full object-contain rounded-xl"
              />
            </div>
          ) : (
            <div className="p-12 text-slate-500 text-xs font-mono">
              No preview image available
            </div>
          )}

          {snapshot.description && (
            <div className="w-full bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 text-xs text-slate-300 leading-relaxed font-mono">
              <MathRenderer text={snapshot.description} />
            </div>
          )}
        </div>

        {/* Footer: Direct Actions */}
        <div className="px-5 py-3.5 bg-slate-950 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2.5 shrink-0">
          <div className="flex items-center gap-2">
            {/* Delete button */}
            <button
              type="button"
              onClick={() => onDelete(snapshot.id)}
              className="px-3.5 py-2 rounded-xl text-xs font-mono font-bold text-rose-400 hover:bg-rose-500/10 border border-rose-500/30 transition-colors cursor-pointer flex items-center gap-1.5 min-h-[44px]"
            >
              <Trash2 className="w-4 h-4" />
              <span>Delete Slide</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            {/* Download Image button */}
            <button
              type="button"
              onClick={handleDownloadImage}
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 min-h-[44px]"
              title="Download exact high-res image file"
            >
              <ImageIcon className="w-4 h-4 text-sky-400" />
              <span>Download Image</span>
            </button>

            {/* Download PDF button */}
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={isExportingPdf}
              className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shadow-sm min-h-[44px] disabled:opacity-50"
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
                  <span>Download as PDF</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
