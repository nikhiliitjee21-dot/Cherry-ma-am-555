/**
 * LabNumericalProblemModal.tsx
 * Full-screen dedicated page for inputting arbitrary physics numerical problems
 * and exploring "📚 Popular Physics Numerical Templates".
 * Strict < 190 LOC.
 */
import React, { useState } from "react";
import { ArrowLeft, Sparkles, Loader2, AlertCircle, X } from "lucide-react";
import { PopularTemplatesDeck } from "./PopularTemplatesDeck";
import { PopularNumericalTemplate } from "./popularTemplatesData";
import { formatStandardGrade, extractGradeNumber } from "../gradeFilterHelper";

interface LabNumericalProblemModalProps {
  isOpen: boolean;
  onClose: () => void;
  studentGrade?: string;
  problemInput: string;
  onChangeInput: (text: string) => void;
  onSubmit: (text?: string, template?: PopularNumericalTemplate) => Promise<void>;
  isSolving: boolean;
  errorMsg: string | null;
}

export const LabNumericalProblemModal: React.FC<LabNumericalProblemModalProps> = ({
  isOpen,
  onClose,
  studentGrade = "Class 8",
  problemInput,
  onChangeInput,
  onSubmit,
  isSolving,
  errorMsg,
}) => {
  const [selectedTemplateId, setSelectedTemplateId] = useState<string | null>(null);

  if (!isOpen) return null;

  const displayGrade = formatStandardGrade(studentGrade);
  const gradeNum = extractGradeNumber(studentGrade);
  const isMiddleSchool = gradeNum !== null && gradeNum <= 8;

  const placeholderText = isMiddleSchool
    ? `e.g. A cyclist travels at a constant speed of 6 m/s. Calculate distance in 20 seconds, or find the resistance of a 3V torch bulb drawing 0.5A current...`
    : `e.g. A 10 kg block is placed on a 35° rough incline (μ = 0.28). Connected via pulley to a 6.3 kg hanging mass. Find whether the system accelerates...`;

  const tipText = isMiddleSchool
    ? `💡 Tip: Paste any numerical problem directly from your ${displayGrade} NCERT Science textbook or homework.`
    : `💡 Tip: Paste any question directly from HC Verma, Irodov, NCERT, or JEE/NEET PYQs.`;

  const handleSelectTemplate = (template: PopularNumericalTemplate) => {
    setSelectedTemplateId(template.id);
    onChangeInput(template.problemText);
    onSubmit(template.problemText, template);
  };

  const handleInputChange = (text: string) => {
    setSelectedTemplateId(null);
    onChangeInput(text);
  };

  return (
    <div className="fixed inset-0 z-[999999] w-screen w-full h-[100dvh] h-screen max-w-none max-h-none rounded-none shadow-none border-0 overflow-hidden flex flex-col bg-[#F8FAFC] text-slate-800 font-sans select-none animate-fadeIn">
      {/* 1. Full-Screen Native Header */}
      <header className="w-full bg-white border-b border-slate-200/90 px-3.5 py-3 sm:px-5 sm:py-3.5 flex items-center justify-between gap-3 shrink-0 shadow-3xs">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onClose}
            disabled={isSolving}
            className="p-2 -ml-1 rounded-xl hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer active:scale-95 shrink-0"
            title="Go Back"
          >
            <ArrowLeft className="w-5 h-5 text-slate-700" />
          </button>

          <div className="w-8.5 h-8.5 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-[#796AEF] shrink-0">
            <Sparkles className="w-4.5 h-4.5 text-[#796AEF]" />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h1 className="text-xs sm:text-sm font-extrabold text-slate-900 tracking-tight leading-none truncate">
                AI Physics Numerical Visualiser
              </h1>
              <span className="hidden xs:inline-flex px-1.5 py-0.5 rounded-md bg-indigo-50 border border-indigo-200/80 text-[#796AEF] text-[9px] font-mono font-bold shrink-0">
                {displayGrade}
              </span>
            </div>
            <p className="text-[10px] text-slate-500 font-medium truncate mt-0.5">
              Converts {displayGrade} problems into real-time interactive simulations
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          disabled={isSolving}
          className="p-2 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer shrink-0"
        >
          <X className="w-4.5 h-4.5" />
        </button>
      </header>

      {/* 2. Scrollable Body Content */}
      <main className="flex-1 w-full overflow-y-auto p-4 sm:p-6 space-y-4 max-w-xl mx-auto text-left">
        {/* Custom Text Input Card */}
        <div className="w-full bg-white rounded-2xl border border-slate-200/90 p-3.5 sm:p-4 shadow-3xs space-y-2">
          <div className="flex items-center justify-between gap-2">
            <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <span>Enter or Paste Your Numerical Problem:</span>
            </label>
            <span className="text-[10px] text-slate-400 font-medium bg-slate-100 px-2 py-0.5 rounded-full">
              English or Hinglish
            </span>
          </div>

          <textarea
            value={problemInput}
            onChange={(e) => handleInputChange(e.target.value)}
            disabled={isSolving}
            rows={4}
            placeholder={placeholderText}
            className="w-full p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 text-slate-900 placeholder-slate-400 text-xs sm:text-[13px] leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#796AEF] focus:bg-white transition-all resize-none shadow-inner"
          />

          <p className="text-[10.5px] text-slate-400">
            {tipText}
          </p>
        </div>

        {/* Error Alert */}
        {errorMsg && (
          <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 flex items-center gap-2.5 text-xs">
            <AlertCircle className="w-4.5 h-4.5 shrink-0 text-rose-500" />
            <span className="font-medium">{errorMsg}</span>
          </div>
        )}

        {/* 📚 Popular Physics Numerical Templates Deck */}
        <PopularTemplatesDeck
          studentGrade={studentGrade}
          onSelectTemplate={handleSelectTemplate}
          isSolving={isSolving}
          selectedTemplateId={selectedTemplateId}
        />
      </main>

      {/* 3. Pinned Bottom CTA Action Bar (Covers Nav, Clean Full-Width) */}
      <footer className="w-full bg-white border-t border-slate-200 px-4 py-3 sm:py-3.5 shrink-0 shadow-lg">
        <div className="max-w-xl mx-auto flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={isSolving}
            className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={() => onSubmit()}
            disabled={isSolving || !problemInput.trim()}
            className="flex-1 max-w-sm py-2.5 px-4 rounded-xl bg-[#796AEF] hover:bg-[#6857ea] disabled:opacity-50 text-white text-xs font-bold shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
          >
            {isSolving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Extracting Physics & Auto-Tuning Lab...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Visualise & Auto-Set Lab</span>
              </>
            )}
          </button>
        </div>
      </footer>
    </div>
  );
};

export default LabNumericalProblemModal;
