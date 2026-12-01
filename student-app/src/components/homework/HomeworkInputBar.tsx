import React, { RefObject } from "react";
import { Sparkles, Send, Crop, Trash2, Smile, Paperclip, Camera } from "lucide-react";
import { HomeworkFormat } from "./homeworkTypes";

export interface HomeworkInputBarProps {
  imagePreview: string | null;
  selectedImage: File | null;
  homeworkFormat: HomeworkFormat;
  setHomeworkFormat: (format: HomeworkFormat) => void;
  inputText: string;
  setInputText: (text: string) => void;
  isLoading: boolean;
  onSendMessage: () => void;
  onOpenCrop: (src: string) => void;
  onRemoveAttachedImage: () => void;
  fileInputRef: RefObject<HTMLInputElement | null>;
  cameraInputRef: RefObject<HTMLInputElement | null>;
  onGallerySelect: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onCameraSelect: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onHintClick: () => void;
}

export const HomeworkInputBar: React.FC<HomeworkInputBarProps> = ({
  imagePreview,
  selectedImage,
  homeworkFormat,
  setHomeworkFormat,
  inputText,
  setInputText,
  isLoading,
  onSendMessage,
  onOpenCrop,
  onRemoveAttachedImage,
  fileInputRef,
  cameraInputRef,
  onGallerySelect,
  onCameraSelect,
  onHintClick,
}) => {
  return (
    <div className="px-2 py-2 sm:px-3 sm:py-2.5 bg-white border-t border-slate-200/90 shrink-0 text-left relative z-20 w-full box-border overflow-hidden">
      {/* Attached image preview banner overlay */}
      {imagePreview && (
        <div className="mb-2 p-2 bg-indigo-50 border border-indigo-200 rounded-xl flex items-center justify-between shadow-2xs">
          <div className="flex items-center gap-2 min-w-0">
            <img src={imagePreview} alt="Preview" className="w-10 h-10 rounded-lg object-cover border border-indigo-300 shrink-0" />
            <div className="min-w-0">
              <p className="text-[11px] font-bold text-indigo-950 truncate">Homework Photo Attached 📸</p>
              <p className="text-[9px] text-indigo-700 truncate">{selectedImage?.name || "Cropped Photo"}</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onOpenCrop(imagePreview)}
              className="px-2 py-1 bg-white hover:bg-indigo-100 text-[#796AEF] rounded-lg text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer border border-indigo-200"
              title="Crop or rotate photo"
            >
              <Crop className="w-3.5 h-3.5 text-[#796AEF]" />
              <span className="hidden sm:inline">Crop/Rotate</span>
            </button>
            <button
              type="button"
              onClick={onRemoveAttachedImage}
              className="text-slate-600 hover:text-rose-600 p-1.5 rounded-lg cursor-pointer transition-colors"
              title="Remove photo"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Answer Format / Style Quick Chips Bar */}
      <div className="mb-2 flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-[11px] font-sans">
        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider shrink-0 flex items-center gap-1 pl-0.5">
          <Sparkles className="w-3 h-3 text-[#796AEF]" /> Format:
        </span>
        
        <button
          type="button"
          onClick={() => setHomeworkFormat("auto")}
          className={`px-2.5 py-1 rounded-xl border text-[11px] transition-all cursor-pointer shrink-0 ${
            homeworkFormat === "auto"
              ? "bg-[#796AEF] text-white border-[#796AEF] shadow-xs font-bold"
              : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-indigo-50 hover:text-indigo-700 font-semibold"
          }`}
          title="AI automatically detects question type and generates best solution"
        >
          ⚡ Auto-Detect
        </button>

        <button
          type="button"
          onClick={() => setHomeworkFormat("mcq_one_word")}
          className={`px-2.5 py-1 rounded-xl border text-[11px] transition-all cursor-pointer shrink-0 ${
            homeworkFormat === "mcq_one_word"
              ? "bg-[#796AEF] text-white border-[#796AEF] shadow-xs font-bold"
              : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-indigo-50 hover:text-indigo-700 font-semibold"
          }`}
          title="Direct Option & 1-line reason for MCQs or One-Word questions"
        >
          🎯 MCQ / 1-Word
        </button>

        <button
          type="button"
          onClick={() => setHomeworkFormat("short_answer")}
          className={`px-2.5 py-1 rounded-xl border text-[11px] transition-all cursor-pointer shrink-0 ${
            homeworkFormat === "short_answer"
              ? "bg-[#796AEF] text-white border-[#796AEF] shadow-xs font-bold"
              : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-indigo-50 hover:text-indigo-700 font-semibold"
          }`}
          title="3-4 crisp exam points for 2-3 mark questions"
        >
          📝 Short Answer
        </button>

        <button
          type="button"
          onClick={() => setHomeworkFormat("long_answer")}
          className={`px-2.5 py-1 rounded-xl border text-[11px] transition-all cursor-pointer shrink-0 ${
            homeworkFormat === "long_answer"
              ? "bg-[#796AEF] text-white border-[#796AEF] shadow-xs font-bold"
              : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-indigo-50 hover:text-indigo-700 font-semibold"
          }`}
          title="Detailed headings and full derivation for 5-mark long questions"
        >
          📚 Long Answer
        </button>

        <button
          type="button"
          onClick={() => setHomeworkFormat("fill_match")}
          className={`px-2.5 py-1 rounded-xl border text-[11px] transition-all cursor-pointer shrink-0 ${
            homeworkFormat === "fill_match"
              ? "bg-[#796AEF] text-white border-[#796AEF] shadow-xs font-bold"
              : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-indigo-50 hover:text-indigo-700 font-semibold"
          }`}
          title="Formatted as filled blanks or 2-column match table"
        >
          🧩 Fill Blanks / Match
        </button>
      </div>

      <form 
        onSubmit={(e) => {
          e.preventDefault();
          onSendMessage();
        }}
        className="flex items-center gap-1.5 sm:gap-2 w-full min-w-0"
      >
        {/* Gallery File input element */}
        <input
          type="file"
          ref={fileInputRef}
          accept="image/*,.pdf"
          onChange={onGallerySelect}
          className="hidden"
        />

        {/* Camera File input element */}
        <input
          type="file"
          ref={cameraInputRef}
          accept="image/*"
          capture="environment"
          onChange={onCameraSelect}
          className="hidden"
        />

        {/* Floating White Input Box Pill */}
        <div className="flex-1 min-w-0 w-0 bg-slate-50 rounded-2xl border border-slate-200/90 focus-within:border-[#796AEF] focus-within:ring-2 focus-within:ring-indigo-500/20 flex items-center px-2 sm:px-3 py-1 sm:py-1.5 shadow-2xs transition-all overflow-hidden">
          {/* Emoji / Sparkles icon button */}
          <button
            type="button"
            onClick={onHintClick}
            className="text-slate-500 hover:text-[#796AEF] p-1 sm:p-1.5 rounded-full transition-colors cursor-pointer shrink-0"
            title="Emoji & Hints"
          >
            <Smile className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          {/* Paperclip attachment button - Directly opens gallery */}
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="text-slate-500 hover:text-[#796AEF] p-1 sm:p-1.5 rounded-full transition-colors cursor-pointer shrink-0"
            title="Upload Homework Photo from Gallery"
          >
            <Paperclip className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          {/* Text Input */}
          <input 
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Type your homework question..."
            className="flex-1 min-w-0 w-0 bg-transparent border-none focus:outline-none text-slate-800 placeholder-slate-400 text-xs sm:text-sm px-1 sm:px-2 py-1 font-medium font-sans"
          />

          {/* Camera button shortcut */}
          <button
            type="button"
            onClick={() => cameraInputRef.current?.click()}
            className="text-slate-500 hover:text-[#796AEF] p-1 sm:p-1.5 rounded-full transition-colors cursor-pointer shrink-0"
            title="Take Camera Photo"
          >
            <Camera className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Send Button */}
        <button
          type="submit"
          disabled={(!inputText.trim() && !selectedImage) || isLoading}
          className="w-10 h-10 rounded-2xl bg-[#796AEF] hover:bg-indigo-700 disabled:opacity-40 text-white flex items-center justify-center transition-all cursor-pointer shrink-0 shadow-md shadow-indigo-500/20 active:scale-95"
          title="Send Message"
        >
          <Send className="w-4 h-4 sm:w-4.5 sm:h-4.5 ml-0.5" />
        </button>
      </form>
    </div>
  );
};
