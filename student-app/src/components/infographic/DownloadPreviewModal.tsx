import React from "react";
import { CheckCircle2, X, Download, FileText } from "lucide-react";

export interface DownloadModalData {
  url: string;
  filename: string;
  blobUrl?: string;
}

export interface DownloadPreviewModalProps {
  data: DownloadModalData | null;
  onClose: () => void;
  onExportPDF: () => void;
  onToast: (msg: string) => void;
}

/**
 * Ultra-Clean Download Confirmation & Preview Modal
 * Free of clutter, extraneous tips, or duplicate complex buttons.
 */
export const DownloadPreviewModal: React.FC<DownloadPreviewModalProps> = ({
  data,
  onClose,
  onExportPDF,
  onToast,
}) => {
  if (!data) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in no-export select-none">
      <div className="bg-slate-900 border border-slate-700/80 text-white rounded-3xl max-w-md w-full p-5 shadow-2xl flex flex-col gap-4">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2.5">
            <span className="p-1.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              <CheckCircle2 className="w-5 h-5" />
            </span>
            <div>
              <h3 className="font-bold text-sm sm:text-base text-white">
                Poster Downloaded!
              </h3>
              <p className="text-[11px] text-slate-400 truncate max-w-[220px]">
                {data.filename}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 active:bg-white/30 text-slate-300 hover:text-white transition cursor-pointer flex items-center justify-center"
            title="Close"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Crisp Poster Thumbnail Preview */}
        <div className="w-full bg-slate-950 rounded-2xl p-2 flex items-center justify-center border border-slate-800/80 max-h-[280px] overflow-hidden">
          <img
            src={data.url}
            alt="Infographic Preview"
            className="w-auto h-full max-h-[260px] object-contain rounded-lg shadow-md"
          />
        </div>

        {/* Ultra-Clean Actions */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            onClick={() => {
              const a = document.createElement("a");
              a.href = data.blobUrl || data.url;
              a.download = data.filename;
              a.rel = "noopener noreferrer";
              document.body.appendChild(a);
              a.click();
              document.body.removeChild(a);
              onToast("Download started again! 📁");
            }}
            className="min-h-[42px] px-3 rounded-xl bg-white/10 hover:bg-white/15 active:scale-95 text-white font-semibold text-xs transition cursor-pointer flex items-center justify-center gap-2 border border-white/10"
          >
            <Download className="w-4 h-4 text-slate-300" />
            <span>Download PNG</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onExportPDF();
            }}
            className="min-h-[42px] px-3 rounded-xl bg-[#796AEF] hover:bg-indigo-600 active:scale-95 text-white font-bold text-xs transition cursor-pointer flex items-center justify-center gap-1.5 shadow-md"
          >
            <FileText className="w-4 h-4" />
            <span>Download PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DownloadPreviewModal;
