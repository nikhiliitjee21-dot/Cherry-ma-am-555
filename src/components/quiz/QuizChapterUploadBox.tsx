/**
 * QuizChapterUploadBox.tsx
 * Ultra-clean Mobile-First Chapter & Notes Upload Dropzone
 * Supports Camera Photo Snap, PDF/Image Browsing, Gemini Vision scanning indicator
 * Strict < 180 LOC, 100% modular.
 */
import React, { useRef, useState } from "react";
import { Camera, FileUp, Sparkles, RefreshCw, CheckCircle2, AlertCircle, FileText } from "lucide-react";
import { uploadChapterForQuiz, UploadQuizChapterResult } from "../../services/quizDocumentService";

interface QuizChapterUploadBoxProps {
  onChapterUploaded: (result: UploadQuizChapterResult) => void;
  uploadedChapterName: string | null;
  uploadedTopicCount: number;
  onClearUploadedChapter: () => void;
  sessionId?: string | null;
  onToast: (text: string, type: "success" | "info" | "error") => void;
}

export const QuizChapterUploadBox: React.FC<QuizChapterUploadBoxProps> = ({
  onChapterUploaded,
  uploadedChapterName,
  uploadedTopicCount,
  onClearUploadedChapter,
  sessionId,
  onToast,
}) => {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadingCount, setUploadingCount] = useState(1);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);

  const cameraInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFiles = async (selectedFiles: FileList | File[]) => {
    const arr = Array.from(selectedFiles);
    if (arr.length === 0) return;

    if (arr.length > 10) {
      onToast("Selected first 10 images for chapter scanning.", "info");
    }

    const validFiles = arr.slice(0, 10);
    const oversized = validFiles.find((f) => f.size > 15 * 1024 * 1024);
    if (oversized) {
      const err = `File "${oversized.name}" exceeds 15MB limit. Please upload smaller images.`;
      setUploadError(err);
      onToast(err, "error");
      return;
    }

    setUploadError(null);
    setIsUploading(true);
    setUploadingCount(validFiles.length);

    try {
      const result = await uploadChapterForQuiz(validFiles, sessionId);
      onChapterUploaded(result);
      onToast(
        `Extracted ${result.topics.length} topics across ${validFiles.length} page${validFiles.length > 1 ? "s" : ""}! 🎯`,
        "success"
      );
    } catch (err: any) {
      console.warn("Failed to upload chapter:", err);
      const errMsg = err?.message || "Failed to scan document with Gemini Vision. Please try again.";
      setUploadError(errMsg);
      onToast(errMsg, "error");
    } finally {
      setIsUploading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFiles(e.target.files);
    }
    e.target.value = "";
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFiles(e.dataTransfer.files);
    }
  };

  return (
    <div className="space-y-2.5 text-left select-none">
      {/* Hidden File Inputs */}
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={handleInputChange}
      />
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,application/pdf"
        multiple
        className="hidden"
        onChange={handleInputChange}
      />

      {/* 1. Loading State */}
      {isUploading && (
        <div className="bg-indigo-50/70 border-2 border-dashed border-[#796AEF]/60 rounded-2xl p-6 text-center space-y-2.5 animate-pulse">
          <div className="w-10 h-10 rounded-full bg-white shadow-xs mx-auto flex items-center justify-center text-[#796AEF]">
            <Sparkles className="w-5 h-5 animate-spin" />
          </div>
          <div className="space-y-0.5">
            <h5 className="text-xs font-bold text-slate-900">
              Cherry Ma'am is reading your chapter{uploadingCount > 1 ? ` (${uploadingCount} pages)` : ""}...
            </h5>
            <p className="text-[11px] text-[#796AEF] font-medium font-mono">
              Extracting syllabus topics, formulas & theorems with Gemini Vision 📖✨
            </p>
          </div>
        </div>
      )}

      {/* 2. Success State: Chapter Extracted */}
      {!isUploading && uploadedChapterName && (
        <div className="bg-white border border-slate-200/80 rounded-2xl p-3.5 shadow-xs flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-[9.5px] font-mono font-bold uppercase text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded">
                  Uploaded Chapter
                </span>
                <span className="text-[10px] font-mono text-slate-400">· {uploadedTopicCount} Topics</span>
              </div>
              <h5 className="text-xs font-bold text-slate-900 truncate mt-0.5">
                {uploadedChapterName}
              </h5>
            </div>
          </div>

          <button
            type="button"
            onClick={onClearUploadedChapter}
            className="min-h-[36px] px-2.5 py-1 text-[11px] font-bold text-slate-600 hover:text-rose-600 border border-slate-200 hover:border-rose-200 bg-slate-50 hover:bg-rose-50 rounded-xl transition-all cursor-pointer shrink-0 active:scale-95 flex items-center gap-1"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Change</span>
          </button>
        </div>
      )}

      {/* 3. Default Empty Upload Box with Dual Camera / PDF Triggers */}
      {!isUploading && !uploadedChapterName && (
        <div
          onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
          onDragLeave={() => setIsDragOver(false)}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-2xl p-4 sm:p-5 text-center space-y-3 transition-colors ${
            isDragOver
              ? "border-[#796AEF] bg-indigo-50/50"
              : "border-slate-200/90 bg-white hover:border-slate-300"
          }`}
        >
          <div className="space-y-1">
            <h5 className="text-xs font-bold text-slate-900">
              Upload Textbook Chapter or Homework Pages
            </h5>
            <p className="text-[11px] text-slate-500 font-medium">
              Snap photos or select up to 10 images (or PDF chapter) to generate targeted MCQs.
            </p>
          </div>

          {/* Dual Action Buttons */}
          <div className="grid grid-cols-2 gap-2 pt-1 max-w-sm mx-auto">
            <button
              type="button"
              onClick={() => cameraInputRef.current?.click()}
              className="min-h-[46px] py-2 px-3 bg-indigo-50 hover:bg-indigo-100/70 border border-indigo-200/80 text-[#796AEF] text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer active:scale-95 shadow-2xs"
            >
              <Camera className="w-4 h-4" />
              <span>Take Photo 📸</span>
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="min-h-[46px] py-2 px-3 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer active:scale-95 shadow-2xs"
            >
              <FileUp className="w-4 h-4 text-slate-500" />
              <span>Browse PDF/Img (1–10) 📎</span>
            </button>
          </div>

          <p className="text-[10px] font-mono text-slate-400">
            Supports PDF or select up to 10 JPG/PNG images
          </p>
        </div>
      )}

      {/* Error Feedback */}
      {uploadError && (
        <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200/70 text-rose-700 text-[11px] flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
          <span className="leading-snug">{uploadError}</span>
        </div>
      )}
    </div>
  );
};

export default QuizChapterUploadBox;
