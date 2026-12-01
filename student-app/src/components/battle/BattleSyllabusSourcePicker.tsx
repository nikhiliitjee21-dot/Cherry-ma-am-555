import React, { RefObject } from "react";
import { Upload, CheckCircle2, X } from "lucide-react";
import { SyllabusSourceType } from "./battleTypes";
import { useLanguage } from "../../context/LanguageContext";

export interface BattleSyllabusSourcePickerProps {
  syllabusSourceType: SyllabusSourceType;
  setSyllabusSourceType: (type: SyllabusSourceType) => void;
  uploadedFile: File | null;
  setUploadedFile: (file: File | null) => void;
  selectedChapter: string;
  setSelectedChapter: (chapter: string) => void;
  isDragging: boolean;
  fileInputRef: RefObject<HTMLInputElement | null>;
  onDragOver: (e: React.DragEvent) => void;
  onDragLeave: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const BattleSyllabusSourcePicker: React.FC<BattleSyllabusSourcePickerProps> = ({
  syllabusSourceType,
  setSyllabusSourceType,
  uploadedFile,
  setUploadedFile,
  selectedChapter,
  setSelectedChapter,
  isDragging,
  fileInputRef,
  onDragOver,
  onDragLeave,
  onDrop,
  onFileChange,
}) => {
  const { t } = useLanguage();

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-[10.5px] font-bold text-[#1E293B] uppercase tracking-wider">
          {t("quizSyllabusBasis") || "Quiz Syllabus Basis:"}
        </label>
        <div className="flex bg-[#F6F7FB] p-0.5 rounded-xl border border-[#EFF1F5] text-[10px] font-bold">
          <button
            type="button"
            onClick={() => setSyllabusSourceType("upload")}
            className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
              syllabusSourceType === "upload"
                ? "bg-[#796AEF] text-white shadow-2xs"
                : "text-[#4A4E5A] hover:text-[#1E293B]"
            }`}
          >
            📄 {t("uploadPdfNotes") || "Upload PDF / Notes"}
          </button>
          <button
            type="button"
            onClick={() => setSyllabusSourceType("chapter")}
            className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
              syllabusSourceType === "chapter"
                ? "bg-[#796AEF] text-white shadow-2xs"
                : "text-[#4A4E5A] hover:text-[#1E293B]"
            }`}
          >
            📚 {t("selectChapter") || "Select Chapter"}
          </button>
        </div>
      </div>

      {syllabusSourceType === "upload" ? (
        <div
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          onDrop={onDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`p-3.5 rounded-2xl border-2 border-dashed transition-all text-center cursor-pointer ${
            isDragging
              ? "border-[#796AEF] bg-[#796AEF]/10 scale-[1.01]"
              : uploadedFile
              ? "border-[#796AEF]/40 bg-[#796AEF]/5"
              : "border-[#EFF1F5] bg-[#F6F7FB] hover:bg-white"
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.png,.jpg,.jpeg,.webp,.txt"
            className="hidden"
            onChange={onFileChange}
          />
          {uploadedFile ? (
            <div className="flex items-center justify-between gap-2 text-left">
              <div className="flex items-center gap-2 min-w-0">
                <div className="p-2 rounded-xl bg-[#796AEF] text-white shrink-0 shadow-2xs">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-bold text-[#1E293B] truncate">
                    {uploadedFile.name}
                  </div>
                  <div className="text-[9.5px] text-[#796AEF] font-mono font-bold">
                    {(uploadedFile.size / (1024 * 1024)).toFixed(2)} MB • AI will extract questions from this file
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setUploadedFile(null);
                }}
                className="p-1 text-slate-400 hover:text-rose-500 rounded-lg cursor-pointer"
                title="Remove file"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center gap-1">
              <Upload className="w-5 h-5 text-slate-400" />
              <p className="text-[11px] font-bold text-slate-700">
                Click or drag & drop chapter PDF / Class Notes
              </p>
              <p className="text-[9.5px] text-slate-400">
                AI will extract concepts & MCQs directly from this document
              </p>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-1.5">
          <select
            value={selectedChapter}
            onChange={(e) => setSelectedChapter(e.target.value)}
            className="w-full text-xs font-semibold px-3 py-2.5 rounded-xl border border-[#EFF1F5] bg-[#F6F7FB] focus:bg-white text-[#1E293B] focus:outline-none focus:border-[#796AEF]"
          >
            <option value="Quadratic Equations & AP">Class 10 Math: Quadratic Equations & AP</option>
            <option value="Trigonometry & Heights/Distances">Class 10 Math: Trigonometry & Heights/Distances</option>
            <option value="Carbon & its Compounds">Class 10 Science: Carbon & its Compounds</option>
            <option value="Light: Reflection & Refraction">Class 10 Science: Light: Reflection & Refraction</option>
            <option value="Electricity & Circuits">Class 10 Science: Electricity & Circuits</option>
            <option value="Life Processes & Control">Class 10 Science: Life Processes & Control</option>
            <option value="Coordinate Geometry & Triangles">Class 10 Math: Coordinate Geometry & Triangles</option>
          </select>
        </div>
      )}
    </div>
  );
};
