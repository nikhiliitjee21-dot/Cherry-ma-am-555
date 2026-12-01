import React from "react";
import { Check, Copy, ExternalLink } from "lucide-react";
import { WithdrawalRecord } from "../../../utils/referralStore";

interface AdminPayoutSummaryCardProps {
  record: WithdrawalRecord;
  copiedUpi: boolean;
  onCopyUpi: () => void;
  upiPayLink: string;
}

export const AdminPayoutSummaryCard: React.FC<AdminPayoutSummaryCardProps> = ({
  record,
  copiedUpi,
  onCopyUpi,
  upiPayLink,
}) => {
  return (
    <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
      <div className="flex items-center justify-between">
        <div>
          <div className="font-black text-slate-900 text-xs sm:text-sm">
            {record.studentName || "Student"}
          </div>
          <div className="text-[10px] text-slate-500 font-medium">
            {record.grade || "Scholar"} {record.board ? `• ${record.board}` : ""}
          </div>
        </div>
        <div className="text-right">
          <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 block">
            Requested Payout
          </span>
          <span className="text-lg font-black text-emerald-600 font-mono">
            ₹{record.amount}
          </span>
        </div>
      </div>

      {/* UPI ID Row with 1-Tap Copy & App Launch */}
      <div className="pt-2 border-t border-slate-200/80 flex items-center justify-between gap-2">
        <div className="min-w-0 flex items-center gap-1.5">
          <span className="text-[10px] font-bold font-mono text-slate-500 uppercase">
            UPI:
          </span>
          <span className="text-xs font-black font-mono text-slate-800 truncate select-all">
            {record.upiId}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onCopyUpi}
            className="px-2 py-1 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg text-[10px] font-bold font-mono text-slate-700 transition-colors flex items-center gap-1 cursor-pointer"
            title="Copy UPI ID"
          >
            {copiedUpi ? (
              <Check className="w-3 h-3 text-emerald-600" />
            ) : (
              <Copy className="w-3 h-3" />
            )}
            <span>{copiedUpi ? "Copied" : "Copy UPI"}</span>
          </button>

          <a
            href={upiPayLink}
            target="_blank"
            rel="noreferrer"
            className="px-2 py-1 bg-indigo-50 hover:bg-indigo-100 text-[#796AEF] border border-indigo-200 rounded-lg text-[10px] font-bold font-mono transition-colors flex items-center gap-1"
            title="Open UPI Intent"
          >
            <ExternalLink className="w-3 h-3" />
            <span>Pay App</span>
          </a>
        </div>
      </div>
    </div>
  );
};
