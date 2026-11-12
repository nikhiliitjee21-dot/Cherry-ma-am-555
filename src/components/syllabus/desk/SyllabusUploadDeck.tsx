import React, { useState } from "react";
import { Upload, RefreshCw, FileText, Youtube, ArrowRight, Camera } from "lucide-react";
import { LearningUploadMode } from "./syllabusDeskTypes";
import { useLanguage } from "../../../context/LanguageContext";
import { ImageCropRotateModal } from "../../ImageCropRotateModal";

interface SyllabusUploadDeckProps {
  uploadMode: LearningUploadMode;
  isUploading?: boolean;
  handleFileUpload?: (file: File) => void;
  youtubeUrl?: string;
  setYoutubeUrl?: (url: string) => void;
  isYoutubeLoading?: boolean;
  setIsYoutubeLoading?: (loading: boolean) => void;
  extractYoutubeId?: (url: string) => string | null;
  onImportYouTube?: (url: string) => void;
  addToast?: (msg: string, type: "success" | "error" | "info") => void;
}

export const SyllabusUploadDeck: React.FC<SyllabusUploadDeckProps> = ({
  uploadMode,
  isUploading = false,
  handleFileUpload,
  youtubeUrl = "",
  setYoutubeUrl,
  isYoutubeLoading = false,
  extractYoutubeId,
  onImportYouTube,
  addToast,
}) => {
  const { t: translate } = useLanguage();
  const [contentTab, setContentTab] = useState<"upload" | "youtube">("upload");
  const [rawImageForCrop, setRawImageForCrop] = useState<string | null>(null);

  const youtubeVideoId = extractYoutubeId && youtubeUrl ? extractYoutubeId(youtubeUrl) : null;
  const youtubeThumbnail = youtubeVideoId
    ? `https://img.youtube.com/vi/${youtubeVideoId}/hqdefault.jpg`
    : null;

  // Channel 1: Camera Capture Flow (Opens ImageCropRotateModal so student can crop/rotate camera shot)
  const handleCameraCapture = (file: File) => {
    if (!file) return;
    if (file.size > 25 * 1024 * 1024) {
      addToast?.("Please choose a camera photo under 25MB.", "error");
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      setRawImageForCrop(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  // Channel 2: Direct File Upload Flow (PDF / Full Image / Text File)
  // Bypasses crop modal completely — uploads 100% of the selected image/PDF as-is
  const handleDirectFileUpload = (file: File) => {
    if (!file) return;
    if (file.size > 25 * 1024 * 1024) {
      addToast?.("Please choose a file under 25MB.", "error");
      return;
    }
    // Directly upload entire file intact without cropping
    handleFileUpload?.(file);
  };

  const handleDeskCropComplete = (croppedDataUrl: string, croppedFile: File) => {
    setRawImageForCrop(null);
    if (handleFileUpload) {
      handleFileUpload(croppedFile);
    }
    addToast?.("Camera photo cropped & uploaded! 📸", "success");
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleDirectFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleYouTubeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!youtubeUrl.trim()) {
      addToast?.("Please paste a valid YouTube video link.", "error");
      return;
    }
    if (onImportYouTube) {
      onImportYouTube(youtubeUrl.trim());
    } else {
      addToast?.("Importing lecture notes from YouTube... 🎥", "info");
    }
  };

  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl p-4 shadow-xs text-left space-y-3.5 select-none">
      {/* Header with Segmented Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
        <h4 className="text-xs font-sans font-bold uppercase text-slate-800 tracking-wider flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#796AEF]" />
          <span>{translate("uploadContent") || "UPLOAD CONTENT"}</span>
        </h4>

        {uploadMode === "explain" && (
          <div className="flex items-center bg-slate-50 p-1 rounded-xl border border-slate-200/80 shadow-2xs gap-1">
            <button
              type="button"
              onClick={() => setContentTab("upload")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer flex items-center gap-1.5 active:scale-95 ${
                contentTab === "upload"
                  ? "bg-[#796AEF] text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900 hover:bg-white font-semibold"
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>{translate("documentTab") || "Document"}</span>
            </button>
            <button
              type="button"
              onClick={() => setContentTab("youtube")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer flex items-center gap-1.5 active:scale-95 ${
                contentTab === "youtube"
                  ? "bg-[#796AEF] text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900 hover:bg-white font-semibold"
              }`}
            >
              <Youtube className="w-3.5 h-3.5" />
              <span>{translate("youtubeTab") || "YouTube"}</span>
            </button>
          </div>
        )}
      </div>

      {/* Tab 1: Upload Documents Dropzone */}
      {(uploadMode === "mistake" || uploadMode === "doubt" || contentTab === "upload") && (
        <div className="space-y-3">
          <div
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onClick={() => document.getElementById("file-syllabus-upload-deck")?.click()}
            className="border-2 border-dashed border-slate-200/90 hover:border-[#796AEF] bg-slate-50/60 hover:bg-indigo-50/20 rounded-2xl sm:rounded-3xl flex flex-col items-center justify-center text-center p-6 sm:p-8 space-y-3 transition-all duration-300 cursor-pointer group min-h-[160px] active:scale-[0.99] relative overflow-hidden shadow-2xs"
          >
            {/* 1. Direct PDF / Image Upload Input (Bypasses Cropper) */}
            <input
              type="file"
              id="file-syllabus-upload-deck"
              accept="image/*,.pdf,.txt,.md,.markdown,.png,.jpg,.jpeg,.webp"
              className="hidden"
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) {
                  handleDirectFileUpload(e.target.files[0]);
                  e.target.value = "";
                }
              }}
            />

            {/* 2. Direct Camera Capture Input (Opens Cropper/Rotator) */}
            <input
              type="file"
              id="camera-syllabus-upload-deck"
              accept="image/*"
              capture="environment"
              className="hidden"
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) {
                  handleCameraCapture(e.target.files[0]);
                  e.target.value = "";
                }
              }}
            />

            {isUploading ? (
              <div className="space-y-2.5 flex flex-col items-center z-10">
                <RefreshCw className="w-7 h-7 text-[#796AEF] animate-spin" />
                <p className="text-[11px] font-sans font-bold text-[#796AEF] uppercase tracking-wider animate-pulse leading-none">
                  {translate("analyzingContent") || "Analyzing Content..."}
                </p>
                <p className="text-[10px] text-slate-500 leading-normal max-w-[240px] font-normal">
                  {uploadMode === "mistake"
                    ? (translate("scanningMistakes") || "Scanning calculation lines and math steps...")
                    : uploadMode === "doubt"
                    ? (translate("extractingDoubts") || "Extracting questions & preparing blackboard doubt solver...")
                    : (translate("mappingUnits") || "Mapping index chapters & study units...")}
                </p>
              </div>
            ) : (
              <>
                <div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 group-hover:scale-105 group-hover:border-indigo-200 group-hover:shadow-sm transition-all shadow-xs text-[#796AEF]">
                  {uploadMode === "mistake" ? <Camera className="w-6 h-6" /> : <Upload className="w-6 h-6" />}
                </div>
                <div className="space-y-1 z-10">
                  <p className="text-xs sm:text-sm font-bold text-slate-900 leading-snug font-sans">
                    {uploadMode === "mistake"
                      ? (translate("uploadCopyPrompt") || "Upload or Snap Written Answer Copy / Math Steps")
                      : uploadMode === "doubt"
                      ? (translate("uploadDoubtPrompt") || "Upload Question Paper or Exam Doubt Notes")
                      : (translate("uploadBookPrompt") || "Upload Course Notes or Textbook PDF")}
                  </p>
                  <p className="text-[10px] sm:text-[11px] text-slate-500 leading-normal">
                    {uploadMode === "mistake"
                      ? "Tap to snap a photo with mobile camera or choose images/PDF (Max 25MB)"
                      : uploadMode === "explain"
                      ? "कैमरा फ़ोटो को क्रॉप कर सकते हैं, या PDF/इमेज पूरी फ़ाइल डायरेक्ट अपलोड करें (Max 25MB)"
                      : (translate("dragFilesHint") || "Drag PDF, PNG, JPG files here or tap to browse from device (Max 25MB)")}
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-2 pt-2" onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      onClick={() => document.getElementById("camera-syllabus-upload-deck")?.click()}
                      className="min-h-[42px] px-3.5 py-2 bg-indigo-50 hover:bg-indigo-100 text-[#796AEF] border border-indigo-200/80 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all active:scale-95 shadow-2xs cursor-pointer select-none"
                      title="Snap photo directly using mobile camera with crop & rotate options"
                    >
                      <Camera className="w-4 h-4 shrink-0" />
                      <span>{uploadMode === "explain" ? "Camera (फ़ोटो & क्रॉप)" : "Camera (फ़ोटो खींचें)"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => document.getElementById("file-syllabus-upload-deck")?.click()}
                      className="min-h-[42px] px-3.5 py-2 bg-white hover:bg-slate-100 text-slate-800 border border-slate-200/90 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all active:scale-95 shadow-2xs cursor-pointer select-none"
                      title="Upload complete PDF or image file intact without cropping"
                    >
                      <Upload className="w-4 h-4 shrink-0 text-slate-600" />
                      <span>{uploadMode === "explain" ? "Upload PDF / Image (पूरी फ़ाइल)" : "Upload PDF / Image"}</span>
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Tab 2: YouTube Lecture Importer */}
      {uploadMode === "explain" && contentTab === "youtube" && (
        <form onSubmit={handleYouTubeSubmit} className="space-y-3 pt-1">
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-slate-700 block">
              {translate("youtubeUrlLabel") || "YouTube Video URL"}
            </label>
            <div className="relative">
              <input
                type="url"
                value={youtubeUrl}
                onChange={(e) => setYoutubeUrl?.(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=..."
                className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#796AEF]"
              />
              <Youtube className="w-4 h-4 text-red-500 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {/* Real-time Video Thumbnail Preview - Centered and full-width matching form inputs */}
          {youtubeThumbnail && (
            <div className="w-full flex justify-center py-0.5">
              <div className="w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-900 relative aspect-video flex items-center justify-center shadow-xs">
                <img
                  src={youtubeThumbnail}
                  alt="YouTube Lecture Preview"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-slate-900/25 flex items-center justify-center">
                  <span className="w-11 h-11 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg transition-transform hover:scale-110 active:scale-95">
                    ▶
                  </span>
                </div>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={isYoutubeLoading || !youtubeUrl.trim()}
            className="w-full py-2.5 px-4 bg-[#796AEF] hover:bg-indigo-700 disabled:opacity-50 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer active:scale-95"
          >
            {isYoutubeLoading ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>{translate("extractingLecture") || "Extracting Lecture Notes..."}</span>
              </>
            ) : (
              <>
                <span>{translate("importAndTeach") || "Import & Teach on Blackboard"}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </form>
      )}

      {rawImageForCrop && (
        <ImageCropRotateModal
          rawImageSrc={rawImageForCrop}
          onCropComplete={handleDeskCropComplete}
          onCancel={() => setRawImageForCrop(null)}
          addToast={addToast}
        />
      )}
    </div>
  );
};

export default SyllabusUploadDeck;
