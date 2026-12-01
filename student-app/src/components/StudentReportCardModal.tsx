import React from "react";
import { createPortal } from "react-dom";
import {
  Printer,
  GraduationCap,
} from "lucide-react";

interface StudentReportCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  studentName?: string;
  grade?: string;
  subject?: string;
}

export const StudentReportCardModal: React.FC<StudentReportCardModalProps> = ({
  isOpen,
  onClose,
  studentName = "Scholar",
  grade = "Class 10",
  subject = "Science",
}) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const modalContent = (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-fade-in text-left">
      <div className="bg-white rounded-2xl max-w-lg w-full border border-slate-200/80 shadow-2xl overflow-hidden flex flex-col my-auto max-h-[90vh]">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between shrink-0 bg-white">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-100 text-[#796AEF] flex items-center justify-center font-bold shadow-2xs">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight">Academic Performance Report</h3>
              <p className="text-[11px] text-slate-500 font-medium">Cherry AI Verified Record</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center text-slate-400 hover:text-slate-700 font-mono text-xs cursor-pointer rounded-lg hover:bg-slate-100 transition-colors"
          >
            ✕ Close
          </button>
        </div>

        {/* Report Body */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-4">
          {/* Student Profile Overview */}
          <div className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-200/80 flex items-center justify-between shadow-2xs">
            <div>
              <h4 className="text-sm font-bold text-slate-900">{studentName}</h4>
              <p className="text-xs text-slate-500 font-medium">{grade} • {subject}</p>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold block">
                Overall Accuracy
              </span>
              <span className="text-lg sm:text-xl font-bold font-mono text-[#796AEF]">88.5%</span>
            </div>
          </div>

          {/* 3 Core Metrics */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="p-3 rounded-xl bg-slate-50/80 border border-slate-200/80 text-center shadow-2xs">
              <span className="text-[10px] font-mono text-slate-500 uppercase font-bold block mb-0.5">
                Sessions
              </span>
              <span className="text-base sm:text-lg font-bold font-mono text-slate-900">14</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-50/80 border border-slate-200/80 text-center shadow-2xs">
              <span className="text-[10px] font-mono text-slate-500 uppercase font-bold block mb-0.5">
                Study Time
              </span>
              <span className="text-base sm:text-lg font-bold font-mono text-emerald-700">185m</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-50/80 border border-slate-200/80 text-center shadow-2xs">
              <span className="text-[10px] font-mono text-slate-500 uppercase font-bold block mb-0.5">
                Concepts
              </span>
              <span className="text-base sm:text-lg font-bold font-mono text-[#796AEF]">32</span>
            </div>
          </div>

          {/* Unit Mastery Progress */}
          <div className="space-y-2.5">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-700 block">
              Subject Unit Mastery
            </span>
            <div className="space-y-2 bg-slate-50/50 p-3 rounded-xl border border-slate-200/70">
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-800 mb-1">
                  <span>Chemical Reactions & Equations</span>
                  <span className="font-mono text-[#796AEF]">92%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
                  <div className="h-full bg-[#796AEF] rounded-full" style={{ width: "92%" }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-800 mb-1">
                  <span>Electricity & Circuits</span>
                  <span className="font-mono text-emerald-700">85%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
                  <div className="h-full bg-emerald-600 rounded-full" style={{ width: "85%" }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-800 mb-1">
                  <span>Light - Reflection & Refraction</span>
                  <span className="font-mono text-amber-700">78%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
                  <div className="h-full bg-amber-500 rounded-full" style={{ width: "78%" }} />
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2.5 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={handlePrint}
              className="min-h-[44px] flex-1 py-2.5 px-4 rounded-xl bg-[#796AEF] hover:bg-indigo-700 text-white font-mono text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-2xs cursor-pointer active:scale-95"
            >
              <Printer className="w-4 h-4 text-white" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-mono text-xs font-bold transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  if (typeof document !== "undefined") {
    return createPortal(modalContent, document.body);
  }
  return modalContent;
};
