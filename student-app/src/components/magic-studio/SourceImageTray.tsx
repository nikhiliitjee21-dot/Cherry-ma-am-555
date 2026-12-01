/**
 * SourceImageTray.tsx
 * Ultra-clean mobile-first multi-page photo upload and thumbnail preview tray.
 * Styled with rounded-3xl container and #796AEF brand palette.
 * Adheres strictly to < 300 LOC cap.
 */
import React, { useRef } from "react";
import { Camera, FileText, X, Plus, Trash2, UploadCloud } from "lucide-react";

interface SourceImageTrayProps {
  images: string[];
  onAddImageFile: (file: File) => void;
  onRemoveImage: (index: number) => void;
  onClearAll: () => void;
  disabled?: boolean;
  onUploadClick?: () => void;
}

export const SourceImageTray: React.FC<SourceImageTrayProps> = ({
  images,
  onAddImageFile,
  onRemoveImage,
  onClearAll,
  disabled = false,
  onUploadClick,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      for (let i = 0; i < files.length; i++) {
        if (images.length + i < 10) {
          onAddImageFile(files[i]);
        }
      }
    }
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleTriggerUpload = () => {
    if (onUploadClick) {
      onUploadClick();
    } else {
      fileInputRef.current?.click();
    }
  };

  return (
    <div className="w-full bg-white rounded-3xl border border-slate-200/90 p-4 sm:p-4.5 space-y-3.5 shadow-2xs text-left">
      {/* Header Row: Squircle Icon + Title + Counter Pill + Clear Action */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-[#5540E8] shrink-0">
            <Camera className="w-4.5 h-4.5 text-[#5540E8]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-sm font-black text-slate-900 tracking-tight">
                Source Pages & PDFs
              </h4>
              <span className="text-[10px] font-bold text-[#5540E8] bg-[#EEF0FE] border border-indigo-100/80 px-2 py-0.5 rounded-full">
                {images.length}/10
              </span>
            </div>
            <p className="text-[11px] text-slate-500 font-medium">
              Textbook photos, handwritten notes, or PDF docs
            </p>
          </div>
        </div>

        {images.length > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            disabled={disabled}
            className="flex items-center gap-1 text-[11px] font-bold text-rose-600 hover:text-rose-700 active:scale-95 transition-transform cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear</span>
          </button>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,application/pdf,.pdf"
        multiple
        className="hidden"
        onChange={handleFileChange}
      />

      {/* Thumbnails Row or Empty Dropzone */}
      {images.length === 0 ? (
        <div
          onClick={handleTriggerUpload}
          className="w-full py-6 px-4 rounded-2xl border-2 border-dashed border-indigo-200 hover:border-[#5540E8] bg-indigo-50/30 hover:bg-indigo-50/60 flex flex-col items-center justify-center gap-2 transition-all cursor-pointer active:scale-[0.99] text-center"
        >
          <div className="w-12 h-12 rounded-2xl bg-white border border-indigo-100 shadow-2xs flex items-center justify-center text-[#5540E8]">
            <UploadCloud className="w-6 h-6 text-[#5540E8]" />
          </div>
          <div className="space-y-0.5">
            <span className="text-xs font-bold text-slate-900 block">
              Tap to Snap or Upload Pages
            </span>
            <span className="text-[10.5px] text-slate-500 font-medium block">
              Supports Camera photos, Gallery, or PDF pages (Up to 10)
            </span>
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-2.5 overflow-x-auto scrollbar-none py-1">
          {images.map((imgSrc, idx) => {
            const isPdf = imgSrc.startsWith("data:application/pdf");
            return (
              <div
                key={idx}
                className="relative shrink-0 w-20 h-24 rounded-2xl overflow-hidden border-2 border-indigo-200 bg-white shadow-2xs group"
              >
                {isPdf ? (
                  <div className="w-full h-full bg-rose-50/80 border border-rose-100 flex flex-col items-center justify-center p-1.5 text-center">
                    <FileText className="w-6 h-6 text-rose-600 mb-1" />
                    <span className="text-[8px] font-black uppercase tracking-wider text-rose-700 bg-white px-1.5 py-0.5 rounded shadow-2xs border border-rose-200">
                      PDF
                    </span>
                  </div>
                ) : (
                  <img
                    src={imgSrc}
                    alt={`Page ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                )}
                <span className="absolute bottom-1 left-1 bg-slate-900/80 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-md">
                  {isPdf ? `Doc.${idx + 1}` : `P.${idx + 1}`}
                </span>
                <button
                  type="button"
                  onClick={() => onRemoveImage(idx)}
                  disabled={disabled}
                  className="absolute top-1 right-1 w-5 h-5 bg-rose-600 text-white rounded-full flex items-center justify-center text-[10px] shadow-xs hover:bg-rose-700 active:scale-90 cursor-pointer"
                  title="Remove item"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            );
          })}

          {images.length < 10 && (
            <button
              type="button"
              onClick={handleTriggerUpload}
              disabled={disabled}
              className="shrink-0 w-20 h-24 rounded-2xl border-2 border-dashed border-indigo-200 hover:border-[#5540E8] bg-indigo-50/40 hover:bg-indigo-50/70 flex flex-col items-center justify-center gap-1.5 transition-all text-[#5540E8] active:scale-95 cursor-pointer"
            >
              <Plus className="w-5 h-5" />
              <span className="text-[10px] font-bold">Add More</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default SourceImageTray;
