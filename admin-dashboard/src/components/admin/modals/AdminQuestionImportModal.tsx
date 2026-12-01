/**
 * AdminQuestionImportModal.tsx
 * Ultra-Clean Mobile-Responsive JSON Import & Backup Modal for Admin Question Bank.
 * 100% Brand Color Aligned (#796AEF, #10B981, #F59E0B, #1E1B4B).
 * 
 * Features:
 * - File upload (.json) or direct text paste
 * - Live validation & questions count counter
 * - Flexible strategy: Merge (append new) or Overwrite (full replace)
 * - Safe error reporting
 */
import React, { useState } from "react";
import {
  X,
  Upload,
  FileText,
  AlertTriangle,
  CheckCircle2,
  Layers,
  Sparkles,
} from "lucide-react";
import { importAdminQuestionsJson } from "../../../services/adminQuestionBankService";

interface AdminQuestionImportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImportSuccess: (totalCount: number) => void;
}

export const AdminQuestionImportModal: React.FC<AdminQuestionImportModalProps> = ({
  isOpen,
  onClose,
  onImportSuccess,
}) => {
  const [jsonText, setJsonText] = useState<string>("");
  const [overwrite, setOverwrite] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [fileName, setFileName] = useState<string>("");

  if (!isOpen) return null;

  // Validate JSON preview
  let parsedCount = 0;
  let validationError = "";

  if (jsonText.trim()) {
    try {
      const parsed = JSON.parse(jsonText);
      if (Array.isArray(parsed)) {
        parsedCount = parsed.length;
      } else {
        validationError = "Invalid JSON: Root element must be an array of questions.";
      }
    } catch (e: any) {
      validationError = "JSON syntax error: " + (e?.message || "Invalid format");
    }
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(`${file.name} (${Math.round(file.size / 1024)} KB)`);

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      setJsonText(content);
      setErrorMsg("");
    };
    reader.onerror = () => {
      setErrorMsg("Failed to read JSON file.");
    };
    reader.readAsText(file);
  };

  const handleImportSubmit = () => {
    if (!jsonText.trim()) {
      setErrorMsg("Please provide JSON content to import.");
      return;
    }

    const res = importAdminQuestionsJson(jsonText, overwrite);
    if (res.success) {
      onImportSuccess(res.count);
      onClose();
    } else {
      setErrorMsg(res.error || "Failed to import questions.");
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 animate-fade-in font-sans select-none"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl sm:rounded-3xl max-w-lg w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 1. Header */}
        <div className="px-4 sm:px-6 py-3.5 border-b border-slate-200/90 flex items-center justify-between bg-slate-50/80 shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-[#796AEF]/15 border border-[#796AEF]/25 flex items-center justify-center text-[#796AEF]">
              <Upload className="w-4 h-4" />
            </span>
            <div>
              <h2 className="text-sm sm:text-base font-black text-slate-900 leading-snug">
                Import Question Bank JSON
              </h2>
              <span className="text-[10.5px] font-bold text-slate-500 block">
                Load questions, diagrams, and rubrics from backup
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 active:scale-95 transition-all cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 2. Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 text-left">
          {(errorMsg || validationError) && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{errorMsg || validationError}</span>
            </div>
          )}

          {/* File Picker */}
          <div>
            <label className="border-2 border-dashed border-slate-200 hover:border-[#796AEF] bg-slate-50/60 hover:bg-violet-50/30 rounded-2xl p-4 flex flex-col items-center justify-center cursor-pointer transition-colors text-center group">
              <Upload className="w-6 h-6 text-[#796AEF] group-hover:scale-110 transition-transform mb-1" />
              <span className="text-xs font-bold text-slate-800">
                Choose .json file from your computer/device
              </span>
              <span className="text-[10px] text-slate-400 mt-0.5">
                Previously exported question bank file
              </span>
              <input
                type="file"
                accept=".json,application/json"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
            {fileName && (
              <div className="mt-1.5 flex items-center justify-between text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl">
                <span className="truncate max-w-[280px] font-bold">{fileName}</span>
                <span className="text-[10px] font-bold text-emerald-600">Loaded</span>
              </div>
            )}
          </div>

          {/* Or Paste Raw JSON */}
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label className="text-[10px] font-black uppercase text-slate-500">
                Or Paste Raw JSON Array
              </label>
              {parsedCount > 0 && !validationError && (
                <span className="text-[10.5px] font-black text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  <span>{parsedCount} Questions Detected</span>
                </span>
              )}
            </div>
            <textarea
              rows={6}
              value={jsonText}
              onChange={(e) => {
                setJsonText(e.target.value);
                setErrorMsg("");
              }}
              placeholder='[ { "id": "q-1", "day": 1, "topic": "...", ... } ]'
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-[11px] font-mono text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#796AEF]/30 leading-relaxed"
            />
          </div>

          {/* Import Strategy Options */}
          <div className="p-3 bg-slate-50 border border-slate-200/90 rounded-2xl space-y-2">
            <span className="text-[10px] font-black uppercase text-slate-500 block">
              Import Strategy
            </span>

            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="radio"
                name="strategy"
                checked={!overwrite}
                onChange={() => setOverwrite(false)}
                className="mt-0.5 text-[#796AEF] focus:ring-0 cursor-pointer"
              />
              <div className="text-xs">
                <span className="font-bold text-slate-900 block">
                  Merge with Existing Questions (Recommended)
                </span>
                <span className="text-[11px] text-slate-500 leading-snug block">
                  Preserves existing questions and only appends new questions with unique IDs.
                </span>
              </div>
            </label>

            <label className="flex items-start gap-2.5 cursor-pointer pt-1 border-t border-slate-200/60">
              <input
                type="radio"
                name="strategy"
                checked={overwrite}
                onChange={() => setOverwrite(true)}
                className="mt-0.5 text-rose-600 focus:ring-0 cursor-pointer"
              />
              <div className="text-xs">
                <span className="font-bold text-rose-800 block">
                  Overwrite Entire Bank
                </span>
                <span className="text-[11px] text-slate-500 leading-snug block">
                  Replaces all current questions in local storage with the imported set.
                </span>
              </div>
            </label>
          </div>
        </div>

        {/* 3. Footer */}
        <div className="px-4 sm:px-6 py-3 border-t border-slate-200 flex items-center justify-end gap-2 bg-slate-50/50 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 active:scale-95 transition-all cursor-pointer min-h-[40px]"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleImportSubmit}
            disabled={parsedCount === 0 || !!validationError}
            className={`flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-black active:scale-95 transition-all cursor-pointer shadow-xs min-h-[40px] ${
              parsedCount > 0 && !validationError
                ? "bg-[#796AEF] hover:bg-[#6857E4] text-white"
                : "bg-slate-200 text-slate-400 cursor-not-allowed shadow-none"
            }`}
          >
            <Upload className="w-4 h-4" />
            <span>Import {parsedCount > 0 ? `(${parsedCount})` : ""}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
