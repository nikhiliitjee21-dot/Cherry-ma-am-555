import React from "react";
import {
  CheckCircle2,
  XCircle,
  Copy,
  Check,
  ArrowUpRight,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";
import { WithdrawalRecord } from "../../../utils/referralStore";

interface AdminPayoutQueueItemProps {
  withdrawal: WithdrawalRecord;
  copiedId: string | null;
  onCopy: (text: string, id: string, label: string) => void;
  onApproveClick: (record: WithdrawalRecord) => void;
  onRejectClick: (record: WithdrawalRecord) => void;
  onInspectStudent?: (studentId: string) => void;
}

export const AdminPayoutQueueItem: React.FC<AdminPayoutQueueItemProps> = ({
  withdrawal: w,
  copiedId,
  onCopy,
  onApproveClick,
  onRejectClick,
  onInspectStudent,
}) => {
  const isPending = w.status === "pending" || w.status === "processing";
  const isPaid = w.status === "successful";
  const isRejected = w.status === "rejected";

  return (
    <div
      className={`bg-white rounded-2xl p-3.5 sm:p-4 border shadow-xs transition-all ${
        isPending
          ? "border-amber-300 ring-1 ring-amber-400/30 bg-gradient-to-r from-amber-50/20 to-white"
          : "border-slate-200"
      }`}
    >
      {/* Mobile-Friendly Row Top */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2.5 border-b border-slate-100">
        {/* Student Info & Ref */}
        <div className="flex items-start gap-2.5 min-w-0">
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 font-mono font-black text-xs ${
              isPending
                ? "bg-amber-100 text-amber-800"
                : isPaid
                ? "bg-emerald-100 text-emerald-800"
                : "bg-rose-100 text-rose-800"
            }`}
          >
            {isPending ? "⏳" : isPaid ? "₹" : "✕"}
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h4 className="font-black text-slate-900 text-xs sm:text-sm truncate">
                {w.studentName || "Scholar"}
              </h4>
              {w.grade && (
                <span className="px-1.5 py-0.2 rounded bg-slate-100 text-slate-600 text-[9.5px] font-bold font-mono">
                  {w.grade}
                </span>
              )}
              {onInspectStudent && w.studentId && (
                <button
                  type="button"
                  onClick={() => onInspectStudent(w.studentId!)}
                  className="text-[10px] text-indigo-600 hover:text-indigo-800 font-bold flex items-center gap-0.5 cursor-pointer"
                  title="Inspect referral tree"
                >
                  <span>Inspect</span>
                  <ArrowUpRight className="w-2.5 h-2.5" />
                </button>
              )}
            </div>

            <div className="text-[10px] text-slate-400 font-mono flex items-center gap-2 mt-0.5">
              <span>{w.referenceId}</span>
              <span>•</span>
              <span>{w.date}</span>
            </div>
          </div>
        </div>

        {/* Amount & Status Badge */}
        <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
          <div className="text-left sm:text-right">
            <span className="text-[9.5px] uppercase font-mono tracking-wider text-slate-400 block">
              Payout Amount
            </span>
            <span className="text-base sm:text-lg font-black text-slate-900 font-mono">
              ₹{w.amount}
            </span>
          </div>

          <div>
            {isPending && (
              <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-300 text-[10px] font-black uppercase tracking-wider font-mono flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
                Pending Review
              </span>
            )}
            {isPaid && (
              <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 text-[10px] font-black uppercase tracking-wider font-mono flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                Paid / Settled
              </span>
            )}
            {isRejected && (
              <span className="px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 border border-rose-300 text-[10px] font-black uppercase tracking-wider font-mono flex items-center gap-1">
                <XCircle className="w-3 h-3 text-rose-600" />
                Refunded
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Row: UPI handle, UTR details, & Admin Action Buttons */}
      <div className="pt-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* UPI Handle details */}
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold font-mono text-slate-500 uppercase">
              UPI ID:
            </span>
            <span className="text-xs font-black font-mono text-slate-900 bg-slate-100 px-2 py-0.5 rounded-md truncate select-all">
              {w.upiId}
            </span>
            <button
              type="button"
              onClick={() => onCopy(w.upiId, `upi_${w.id}`, "UPI ID")}
              className="text-slate-500 hover:text-slate-800 cursor-pointer p-0.5"
              title="Copy UPI ID"
            >
              {copiedId === `upi_${w.id}` ? (
                <Check className="w-3.5 h-3.5 text-emerald-600" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          {/* Paid details */}
          {isPaid && w.utrNumber && (
            <div className="text-[10.5px] text-emerald-800 font-mono flex items-center gap-1.5">
              <ShieldCheck className="w-3 h-3 text-emerald-600 shrink-0" />
              <span>
                UTR: <strong>{w.utrNumber}</strong>
              </span>
              <button
                type="button"
                onClick={() => onCopy(w.utrNumber!, `utr_${w.id}`, "UTR Number")}
                className="text-emerald-700 hover:text-emerald-900 cursor-pointer ml-1"
                title="Copy UTR"
              >
                {copiedId === `utr_${w.id}` ? (
                  <Check className="w-3 h-3" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
              {w.processedAt && (
                <span className="text-slate-400 text-[9.5px]">({w.processedAt})</span>
              )}
            </div>
          )}

          {/* Rejected details */}
          {isRejected && (
            <div className="text-[10.5px] text-rose-700 flex items-center gap-1">
              <AlertCircle className="w-3 h-3 text-rose-500 shrink-0" />
              <span>
                Reason: <strong>{w.rejectionReason || "Verification issue"}</strong> (Refunded to wallet)
              </span>
            </div>
          )}
        </div>

        {/* Actions for Admin */}
        <div className="flex items-center gap-2 shrink-0">
          {isPending ? (
            <>
              <button
                type="button"
                onClick={() => onApproveClick(w)}
                className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white rounded-xl text-xs font-black uppercase tracking-wider transition-all shadow-xs flex items-center gap-1.5 cursor-pointer active:scale-95"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Approve &amp; Pay</span>
              </button>

              <button
                type="button"
                onClick={() => onRejectClick(w)}
                className="px-3 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer active:scale-95 flex items-center gap-1"
              >
                <XCircle className="w-3.5 h-3.5" />
                <span>Reject</span>
              </button>
            </>
          ) : (
            <div className="text-[10px] font-mono text-slate-400">
              {isPaid ? "Processed" : "Resolved"}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
