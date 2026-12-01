import React from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, X } from "lucide-react";
import { StudentDetailsSummary } from "./syllabusDeskTypes";

export interface VisualCheatSheetFullScreenModalProps {
  isOpen: boolean;
  onClose: () => void;
  subject?: string;
  studentDetails?: StudentDetailsSummary;
  hideDefaultHeader?: boolean;
  noPadding?: boolean;
  children: React.ReactNode;
}

export const VisualCheatSheetFullScreenModal: React.FC<VisualCheatSheetFullScreenModalProps> = ({
  isOpen,
  onClose,
  subject = "Science",
  studentDetails,
  hideDefaultHeader = false,
  noPadding = false,
  children,
}) => {
  if (!isOpen) return null;

  const content = (
    <div className="fixed inset-0 z-[999999] bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-0 sm:p-4 overflow-hidden font-sans">
      <div className="w-full max-w-md sm:max-w-lg h-[100dvh] sm:h-[92vh] sm:rounded-3xl sm:border sm:border-slate-200/90 shadow-2xl overflow-hidden flex flex-col bg-[#F8FAFC] text-slate-800 relative animate-fade-in">
        {/* Clean App Bar Header (optional) */}
        {!hideDefaultHeader && (
          <div className="h-14 px-4 bg-white border-b border-slate-200/80 flex items-center justify-between gap-2 shrink-0 z-10 shadow-2xs">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] -ml-2 px-2.5 py-1.5 rounded-xl hover:bg-slate-100 text-slate-700 hover:text-slate-900 flex items-center gap-1.5 text-xs font-bold transition-all active:scale-95 cursor-pointer"
              title="Return to Desk"
              aria-label="Back to Desk"
            >
              <ArrowLeft className="w-4 h-4 text-[#796AEF]" />
              <span>Back</span>
            </button>

            <span className="text-[11px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full truncate max-w-[180px]">
              {subject} {studentDetails?.grade ? `• ${studentDetails.grade}` : ""}
            </span>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Viewport with children */}
        <div className={`flex-1 overflow-y-auto ${noPadding ? "p-0" : "p-3.5 sm:p-4 space-y-4"}`}>
          {children}
        </div>
      </div>
    </div>
  );

  return typeof document !== "undefined" ? createPortal(content, document.body) : content;
};

export default VisualCheatSheetFullScreenModal;
