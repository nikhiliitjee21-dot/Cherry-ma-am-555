import React from "react";
import { Zap, X, Copy, Printer, Check, Search } from "lucide-react";
import { TriggerToActionReport } from "../../types/triggerToActionTypes";

interface TriggerToActionHeaderProps {
  report: TriggerToActionReport | null;
  searchQuery: string;
  onSearchChange: (val: string) => void;
  copied: boolean;
  onCopyCheatSheet: () => void;
  onPrint: () => void;
  onClose: () => void;
}

export const TriggerToActionHeader: React.FC<TriggerToActionHeaderProps> = ({
  report,
  searchQuery,
  onSearchChange,
  copied,
  onCopyCheatSheet,
  onPrint,
  onClose,
}) => {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 px-5 py-4 border-b border-slate-700/80 bg-slate-900/90 backdrop-blur-md sticky top-0 z-20">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0 shadow-inner">
          <Zap className="w-5 h-5 fill-amber-400/20" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
              Exam Hall Trigger-to-Action Cheat Code
            </h3>
            {report?.subject && (
              <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                {report.subject} ({report.grade})
              </span>
            )}
          </div>
          <p className="text-xs text-slate-400">
            Never freeze in the exam hall. Spot the trigger word, write the mandatory first step, apply the core formula.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
        {/* Search Input */}
        <div className="relative flex-1 sm:w-48 md:w-60">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search trigger word, chapter..."
            className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-amber-400 transition-colors"
          />
        </div>

        {/* Copy Cheat Sheet */}
        <button
          onClick={onCopyCheatSheet}
          title="Copy Markdown Cheat Sheet"
          className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors cursor-pointer shrink-0"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
        </button>

        {/* Print Button */}
        <button
          onClick={onPrint}
          title="Print Cheat Sheet Table"
          className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors cursor-pointer shrink-0"
        >
          <Printer className="w-4 h-4" />
        </button>

        {/* Close */}
        <button
          onClick={onClose}
          className="p-2 rounded-lg bg-slate-800 hover:bg-rose-500/20 text-slate-400 hover:text-rose-300 border border-slate-700 transition-colors cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
