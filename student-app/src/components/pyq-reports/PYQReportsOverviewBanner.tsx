import React from "react";
import { FileCheck } from "lucide-react";
import { StudentDetailsSummary } from "./pyqReportTypes";

export interface PYQReportsOverviewBannerProps {
  studentDetails: StudentDetailsSummary;
  uploadedPYQName: string;
  onUploadNewPaper: () => void;
}

export const PYQReportsOverviewBanner: React.FC<PYQReportsOverviewBannerProps> = ({
  studentDetails,
  uploadedPYQName,
  onUploadNewPaper,
}) => {
  return (
    <div className="space-y-4 text-left">
      {/* Active File Banner on Mobile */}
      {uploadedPYQName && (
        <div className="sm:hidden flex items-center justify-between bg-white border border-teal-200 rounded-2xl p-3 shadow-2xs">
          <div className="flex items-center gap-2 min-w-0">
            <FileCheck className="w-4 h-4 text-teal-700 shrink-0" />
            <span className="text-xs font-bold text-teal-950 font-mono truncate">
              {uploadedPYQName}
            </span>
          </div>
          <button
            type="button"
            onClick={onUploadNewPaper}
            className="text-[11px] text-teal-700 hover:text-teal-950 font-bold underline shrink-0 cursor-pointer ml-2"
          >
            Change
          </button>
        </div>
      )}

      {/* Overview Intelligence Banner */}
      <div className="bg-gradient-to-r from-[#0a3641] via-teal-950 to-slate-950 text-white rounded-3xl p-5 sm:p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-5 border border-teal-800/40">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[9.5px] font-mono font-bold uppercase tracking-widest text-[#c4f500] px-2.5 py-0.5 rounded-md bg-white/10 border border-white/10">
              ⚡ 3-Tier Predictive Exam Engine
            </span>
            <span className="text-[9.5px] font-mono text-teal-300 bg-teal-900/60 px-2.5 py-0.5 rounded-md">
              Evaluation Scope: 2016 – 2026
            </span>
          </div>
          <h3 className="text-base sm:text-xl font-black text-white tracking-tight">
            Question Paper Analyzed • Generate, View & Download Reports
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
            Aapka question paper analyze ho chuka hai. Neeche diye gaye teeno reports me se kisi bhi report ko tap karke <strong>full-screen detailed analysis view, print ya PDF download</strong> karein.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0 self-stretch sm:self-auto justify-between sm:justify-start">
          <div className="text-center px-4 py-2 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-xs flex-1 sm:flex-none">
            <p className="text-[10px] text-slate-300 font-mono uppercase tracking-wider">Subject</p>
            <p className="text-sm font-black text-[#c4f500]">{studentDetails.subject}</p>
          </div>
          <div className="text-center px-4 py-2 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-xs flex-1 sm:flex-none">
            <p className="text-[10px] text-slate-300 font-mono uppercase tracking-wider">Target Board</p>
            <p className="text-sm font-black text-teal-300">{studentDetails.board || "CBSE"}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
