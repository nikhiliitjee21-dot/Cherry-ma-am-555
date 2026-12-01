import React from "react";
import { Download } from "lucide-react";

interface PredictedPaperFooterProps {
  handlePrint: () => void;
  onClose: () => void;
}

export const PredictedPaperFooter: React.FC<PredictedPaperFooterProps> = ({
  handlePrint,
  onClose,
}) => {
  return (
    <div className="px-5 py-4 sm:px-8 sm:py-4 border-t border-slate-100 bg-white flex items-center justify-between gap-3 shrink-0 flex-wrap">
      <div className="text-xs text-slate-500 font-medium hidden sm:block font-mono">
        Maestry AI 2026 Predicted Examination Engine • Report 3/3
      </div>

      <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
        <button
          type="button"
          onClick={handlePrint}
          className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs font-mono flex items-center justify-center gap-1.5 transition-all cursor-pointer"
        >
          <Download className="w-4 h-4 text-slate-600" />
          <span>Print / PDF</span>
        </button>
        <button
          type="button"
          onClick={onClose}
          className="flex-1 sm:flex-none px-6 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs font-mono flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-sm"
        >
          <span>Close Paper</span>
        </button>
      </div>
    </div>
  );
};
