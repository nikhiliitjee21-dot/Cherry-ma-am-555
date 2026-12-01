import React from "react";
import { ShieldAlert, RefreshCw, ArrowLeft } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export interface PYQReportsBottomBarProps {
  onUploadNewPaper: () => void;
  onBackToDesk: () => void;
}

export const PYQReportsBottomBar: React.FC<PYQReportsBottomBarProps> = ({
  onUploadNewPaper,
  onBackToDesk,
}) => {
  const { t } = useLanguage();

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-2xs text-left">
      <div className="flex items-center gap-2 text-xs text-slate-600 font-medium">
        <ShieldAlert className="w-4 h-4 text-teal-600 shrink-0" />
        <span>All 3 reports can be individually downloaded as print-ready PDF documents.</span>
      </div>

      <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
        <button
          type="button"
          onClick={onUploadNewPaper}
          className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-mono font-bold transition-all cursor-pointer active:scale-98 flex items-center gap-1.5"
        >
          <RefreshCw className="w-3.5 h-3.5 text-slate-600" />
          <span>Upload Another PDF</span>
        </button>

        <button
          type="button"
          onClick={onBackToDesk}
          className="px-4 py-2 rounded-xl bg-[#0a3641] hover:bg-[#124e5d] text-[#c4f500] text-xs font-mono font-bold transition-all cursor-pointer active:scale-98 flex items-center gap-1.5 shadow-2xs"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-[#c4f500]" />
          <span>{t("backToDesk") || "Exit Hub"}</span>
        </button>
      </div>
    </div>
  );
};
