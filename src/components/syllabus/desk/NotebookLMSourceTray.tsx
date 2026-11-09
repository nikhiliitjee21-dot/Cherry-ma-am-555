import React, { useState, useRef } from "react";
import { UploadCloud, FileText, Image as ImageIcon, StickyNote, X, Trash2, Check, Plus } from "lucide-react";
import { ChapterSourceItem } from "../../../types";
import { compressImageIfNeeded } from "../../../utils/imageCompressor";

export interface NotebookLMSourceTrayProps {
  sources: ChapterSourceItem[];
  onAddSources: (newSources: ChapterSourceItem[]) => void;
  onRemoveSource: (id: string) => void;
  onClearAllSources: () => void;
  onToast?: (msg: string, type?: "success" | "error" | "info") => void;
  isGenerating?: boolean;
}

export const NotebookLMSourceTray: React.FC<NotebookLMSourceTrayProps> = ({
  sources,
  onAddSources,
  onRemoveSource,
  onClearAllSources,
  onToast,
  isGenerating = false,
}) => {
  const [showNoteEditor, setShowNoteEditor] = useState(false);
  const [noteContent, setNoteContent] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFiles = (files: FileList | File[]) => {
    const fileList = Array.from(files);
    if (!fileList.length) return;

    fileList.forEach((file: File) => {
      if (file.size > 12 * 1024 * 1024) {
        onToast?.(`"${file.name}" exceeds 12MB limit.`, "error");
        return;
      }

      const isImage = file.type.startsWith("image/");
      const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
      const isText =
        file.type.startsWith("text/") ||
        file.name.toLowerCase().endsWith(".txt") ||
        file.name.toLowerCase().endsWith(".md");

      if (isText) {
        const textReader = new FileReader();
        textReader.onload = (event) => {
          const content = typeof event.target?.result === "string" ? event.target.result : "";
          onAddSources([
            {
              id: `src-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
              name: file.name,
              type: "notes",
              text: content,
              sizeBytes: file.size,
            },
          ]);
          onToast?.(`Added "${file.name}"`, "info");
        };
        textReader.readAsText(file);
      } else if (isImage) {
        compressImageIfNeeded(file).then((dataUrl) => {
          if (!dataUrl) return;
          onAddSources([
            {
              id: `src-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
              name: file.name,
              type: "image",
              mimeType: "image/jpeg",
              fileBase64: dataUrl,
              previewUrl: dataUrl,
              sizeBytes: Math.round(dataUrl.length * 0.75),
            },
          ]);
          onToast?.(`Added "${file.name}"`, "info");
        });
      } else {
        const reader = new FileReader();
        reader.onload = (event) => {
          const dataUrl = typeof event.target?.result === "string" ? event.target.result : "";
          onAddSources([
            {
              id: `src-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
              name: file.name,
              type: "pdf",
              mimeType: file.type || "application/pdf",
              fileBase64: dataUrl,
              sizeBytes: file.size,
            },
          ]);
          onToast?.(`Added "${file.name}"`, "info");
        };
        reader.readAsDataURL(file);
      }
    });

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) processFiles(e.target.files);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files) processFiles(e.dataTransfer.files);
  };

  const handleSaveNote = () => {
    const trimmed = noteContent.trim();
    if (!trimmed) {
      onToast?.("Please enter notes content.", "info");
      return;
    }
    const title = `Notes (${trimmed.slice(0, 24)}...)`;
    onAddSources([
      {
        id: `note-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
        name: title,
        type: "notes",
        text: trimmed,
        sizeBytes: new Blob([trimmed]).size,
      },
    ]);
    setNoteContent("");
    setShowNoteEditor(false);
    onToast?.("Added notes source", "success");
  };

  const formatSize = (bytes?: number) => {
    if (!bytes) return "";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className="space-y-3">
      {/* Hidden Unified File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,image/*,.txt,.md,.doc,.docx"
        multiple
        onChange={handleFileChange}
        className="hidden"
        disabled={isGenerating}
      />

      {/* Merged Single Upload Zone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => !isGenerating && fileInputRef.current?.click()}
        className={`relative group rounded-2xl border-2 border-dashed p-4 text-center cursor-pointer transition-all ${
          isDragging
            ? "border-[#796AEF] bg-indigo-50/70 scale-[0.99]"
            : "border-slate-200 hover:border-[#796AEF]/60 bg-slate-50/70 hover:bg-indigo-50/30"
        }`}
      >
        <div className="flex flex-col items-center justify-center gap-2">
          <div className="w-11 h-11 rounded-2xl bg-white shadow-xs border border-slate-200/80 text-[#796AEF] flex items-center justify-center group-hover:scale-105 transition-transform">
            <UploadCloud className="w-6 h-6 stroke-[1.8]" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-800">
              Upload Documents & Images
            </p>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Tap to browse or drop PDF, Images, or Notes
            </p>
          </div>
        </div>
      </div>

      {/* Quick Option to Paste Text Notes */}
      <div className="flex items-center justify-between text-xs px-1">
        <button
          type="button"
          onClick={() => setShowNoteEditor((prev) => !prev)}
          disabled={isGenerating}
          className="text-[11px] font-semibold text-[#796AEF] hover:text-indigo-700 flex items-center gap-1 transition-colors cursor-pointer"
        >
          <StickyNote className="w-3.5 h-3.5" />
          <span>{showNoteEditor ? "Hide Notes Input" : "+ Paste Text Notes"}</span>
        </button>

        {sources.length > 0 && !isGenerating && (
          <button
            type="button"
            onClick={onClearAllSources}
            className="text-[11px] text-slate-400 hover:text-rose-600 font-semibold flex items-center gap-1 transition-colors cursor-pointer"
          >
            <Trash2 className="w-3 h-3" />
            <span>Clear All ({sources.length})</span>
          </button>
        )}
      </div>

      {/* Inline Text Notes Editor (if toggled) */}
      {showNoteEditor && (
        <div className="p-3 bg-white border border-indigo-100 rounded-2xl space-y-2 animate-fade-in text-left shadow-xs">
          <textarea
            rows={3}
            placeholder="Type or paste formulas, lecture notes, textbook points..."
            value={noteContent}
            onChange={(e) => setNoteContent(e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#796AEF]/30 focus:border-[#796AEF] resize-none"
          />
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowNoteEditor(false)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-500 hover:bg-slate-100 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSaveNote}
              className="px-3 py-1.5 rounded-xl text-xs font-bold text-white bg-[#796AEF] hover:bg-indigo-700 cursor-pointer flex items-center gap-1 shadow-xs active:scale-95"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Add Notes</span>
            </button>
          </div>
        </div>
      )}

      {/* Uploaded Sources List */}
      {sources.length > 0 && (
        <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
          {sources.map((src) => (
            <div
              key={src.id}
              className="p-2 bg-white border border-slate-200/90 rounded-xl flex items-center justify-between gap-2 text-xs shadow-2xs"
            >
              <div className="flex items-center gap-2 min-w-0">
                {src.type === "pdf" && (
                  <span className="p-1 rounded-lg bg-rose-50 text-rose-600 shrink-0 border border-rose-100">
                    <FileText className="w-3.5 h-3.5" />
                  </span>
                )}
                {src.type === "image" && (
                  src.previewUrl ? (
                    <img
                      src={src.previewUrl}
                      alt={src.name}
                      className="w-6 h-6 object-cover rounded-md border border-sky-200 shrink-0"
                    />
                  ) : (
                    <span className="p-1 rounded-lg bg-sky-50 text-sky-600 shrink-0 border border-sky-100">
                      <ImageIcon className="w-3.5 h-3.5" />
                    </span>
                  )
                )}
                {src.type === "notes" && (
                  <span className="p-1 rounded-lg bg-amber-50 text-amber-600 shrink-0 border border-amber-100">
                    <StickyNote className="w-3.5 h-3.5" />
                  </span>
                )}
                <div className="min-w-0 text-left">
                  <span className="font-semibold text-slate-800 block truncate text-xs">
                    {src.name}
                  </span>
                  <span className="text-[10px] text-slate-400 block truncate">
                    {src.type.toUpperCase()}{" "}
                    {src.sizeBytes ? `• ${formatSize(src.sizeBytes)}` : ""}
                  </span>
                </div>
              </div>

              {!isGenerating && (
                <button
                  type="button"
                  onClick={() => onRemoveSource(src.id)}
                  className="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer shrink-0"
                  title="Remove"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
