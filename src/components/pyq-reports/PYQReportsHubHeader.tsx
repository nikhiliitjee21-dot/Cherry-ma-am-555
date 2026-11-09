import React from "react";
import { ArrowLeft, FileCheck, Database, RefreshCw, X } from "lucide-react";
import { StudentDetailsSummary } from "./pyqReportTypes";
import { useLanguage } from "../../context/LanguageContext";

export interface PYQReportsHubHeaderProps {
  studentDetails: StudentDetailsSummary;
  uploadedPYQName: string;
  onBackToDesk: () => void;
  onUploadNewPaper: () => void;
}

export const PYQReportsHubHeader: React.FC<PYQReportsHubHeaderProps> = ({
  studentDetails,
  uploadedPYQName,
  onBackToDesk,
  onUploadNewPaper,
}) => {
  const { t } = useLanguage();

  return (
    <div className="bg-[#0a3641] text-white px-4 sm:px-6 py-3 sm:py-3.5 flex items-center justify-between shrink-0 shadow-md z-30 border-b border-teal-800/80">
      {/* Left Section: Back Button & Title */}
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        <button
          type="button"
          onClick={onBackToDesk}
          className="p-2 -ml-1 text-teal-200 hover:text-white hover:bg-white/10 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 text-xs font-mono font-bold shrink-0 active:scale-95"
          title="Return to Syllabus Desk"
        >
          <ArrowLeft className="w-4 h-4 text-[#c4f500]" />
          <span className="hidden xs:inline">{t("backToDesk") || "Back to Desk"}</span>
        </button>

        <div className="h-5 w-px bg-teal-700/60 shrink-0 hidden xs:block" />

        <div className="flex items-center gap-2 min-w-0">
          <div className="w-2.5 h-2.5 rounded-full bg-[#c4f500] animate-pulse shrink-0" />
          <div>
            <h2 className="text-xs sm:text-sm md:text-base font-black tracking-tight text-white uppercase truncate font-mono flex items-center gap-2">
              <span>PYQ Intelligence & Reports Hub</span>
              <span className="hidden md:inline-flex text-[9px] bg-teal-900/90 text-teal-200 px-2 py-0.5 rounded-md font-mono border border-teal-700/50">
                {studentDetails.grade} • {studentDetails.board || "CBSE"}
              </span>
            </h2>
            <p className="text-[10px] text-teal-200/80 font-medium hidden sm:block truncate">
              Targeting <strong>{studentDetails.subject}</strong> 10-Year Recurring Patterns & 2026 Predictions
            </p>
          </div>
        </div>
      </div>

      {/* Right Section: Source PDF Badge & Close Button */}
      <div className="flex items-center gap-2 shrink-0">
        {uploadedPYQName ? (
          <div className="hidden sm:flex items-center gap-1.5 bg-teal-950/80 border border-teal-600/50 px-2.5 py-1 rounded-xl">
            <FileCheck className="w-3.5 h-3.5 text-[#c4f500] shrink-0" />
            <span className="text-[10.5px] font-bold text-teal-100 font-mono truncate max-w-[130px] md:max-w-[200px]">
              {uploadedPYQName}
            </span>
          </div>
        ) : (
          <div className="hidden sm:flex items-center gap-1.5 bg-amber-950/80 border border-amber-600/50 px-2.5 py-1 rounded-xl">
            <Database className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span className="text-[10.5px] font-bold text-amber-200 font-mono">
              10-Yr National DB
            </span>
          </div>
        )}

        <button
          type="button"
          onClick={onUploadNewPaper}
          className="px-2.5 py-1.5 text-xs font-mono font-bold bg-white/10 hover:bg-white/20 text-teal-100 hover:text-white rounded-xl transition-all flex items-center gap-1.5 cursor-pointer border border-teal-500/30 text-[11px] shrink-0"
          title="Upload Different Paper PDF"
        >
          <RefreshCw className="w-3.5 h-3.5 text-[#c4f500]" />
          <span className="hidden sm:inline">Change PDF</span>
        </button>

        <button
          type="button"
          onClick={onBackToDesk}
          className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-xl transition-all cursor-pointer shrink-0"
          title="Close Hub"
        >
          <X className="w-5 h-5 text-rose-300" />
        </button>
      </div>
    </div>
  );
};
