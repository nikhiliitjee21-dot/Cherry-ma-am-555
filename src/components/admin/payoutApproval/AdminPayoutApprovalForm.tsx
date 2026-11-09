import React from "react";
import {
  CheckCircle2,
  XCircle,
  ShieldCheck,
  RefreshCw,
  AlertCircle,
} from "lucide-react";
import { WithdrawalRecord } from "../../../utils/referralStore";

export const COMMON_REJECTION_REASONS = [
  "Invalid UPI ID / VPA handle does not exist",
  "Bank account frozen or inactive",
  "Account holder name mismatch",
  "Transaction rejected by receiver's bank",
  "Duplicate withdrawal request",
];

interface AdminPayoutApprovalFormProps {
  mode: "approve" | "reject";
  record: WithdrawalRecord;
  utrNumber: string;
  setUtrNumber: (val: string) => void;
  selectedReason: string;
  setSelectedReason: (val: string) => void;
  customReason: string;
  setCustomReason: (val: string) => void;
  onRegenerateUtr: () => void;
  onSubmit: (e: React.FormEvent) => void;
  onClose: () => void;
}

export const AdminPayoutApprovalForm: React.FC<AdminPayoutApprovalFormProps> = ({
  mode,
  record,
  utrNumber,
  setUtrNumber,
  selectedReason,
  setSelectedReason,
  customReason,
  setCustomReason,
  onRegenerateUtr,
  onSubmit,
  onClose,
}) => {
  return (
    <form onSubmit={onSubmit} className="space-y-3.5">
      {mode === "approve" ? (
        /* APPROVAL: UTR Number Input */
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-[10.5px] font-mono uppercase font-bold text-slate-700 block">
              Bank UTR / Transaction Reference Number <span className="text-rose-500">*</span>
            </label>
            <button
              type="button"
              onClick={onRegenerateUtr}
              className="text-[10px] text-indigo-600 hover:text-indigo-800 font-bold flex items-center gap-0.5 cursor-pointer"
            >
              <RefreshCw className="w-2.5 h-2.5" />
              <span>Gen UTR</span>
            </button>
          </div>

          <input
            type="text"
            required
            value={utrNumber}
            onChange={(e) => setUtrNumber(e.target.value)}
            placeholder="e.g. UTR-2026-98127391 or 421938210928"
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-mono font-bold text-slate-900 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
          />

          <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded-xl text-[10.5px] text-emerald-800 flex items-start gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
            <span>
              Confirming will mark this payout as <strong>Successful</strong>, notify the student, and deduct the commission from the platform pending ledger.
            </span>
          </div>
        </div>
      ) : (
        /* REJECTION: Reason selection & Wallet Refund Notice */
        <div className="space-y-2.5">
          <label className="text-[10.5px] font-mono uppercase font-bold text-slate-700 block">
            Select Rejection Reason <span className="text-rose-500">*</span>
          </label>

          <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
            {COMMON_REJECTION_REASONS.map((reason) => (
              <label
                key={reason}
                className={`flex items-center gap-2 p-2 rounded-xl text-[11px] border cursor-pointer transition-all ${
                  selectedReason === reason
                    ? "bg-rose-50/70 border-rose-300 text-rose-900 font-bold"
                    : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                }`}
              >
                <input
                  type="radio"
                  name="rejection_reason"
                  checked={selectedReason === reason}
                  onChange={() => setSelectedReason(reason)}
                  className="accent-rose-600"
                />
                <span className="truncate">{reason}</span>
              </label>
            ))}
          </div>

          <div className="space-y-1 pt-1">
            <span className="text-[10px] font-mono text-slate-500">
              Or write custom note (optional):
            </span>
            <input
              type="text"
              value={customReason}
              onChange={(e) => setCustomReason(e.target.value)}
              placeholder="e.g. Please update to active PhonePe handle and retry"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-rose-500"
            />
          </div>

          {/* Instant Refund Guarantee Notice */}
          <div className="p-2.5 bg-amber-50 border border-amber-200 rounded-xl text-[10.5px] text-amber-900 flex items-start gap-1.5">
            <AlertCircle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
            <span>
              <strong>Auto-Refund:</strong> Rejecting will automatically restore{" "}
              <strong className="text-emerald-700 font-mono">₹{record.amount}</strong> back into{" "}
              <strong>{record.studentName || "the student"}</strong>&apos;s live wallet balance so they can re-request.
            </span>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-2 pt-1">
        <button
          type="submit"
          className={`flex-1 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider text-white transition-all shadow-sm cursor-pointer active:scale-95 flex items-center justify-center gap-1.5 ${
            mode === "approve"
              ? "bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800"
              : "bg-rose-600 hover:bg-rose-700 active:bg-rose-800"
          }`}
        >
          {mode === "approve" ? (
            <>
              <CheckCircle2 className="w-4 h-4" />
              <span>Confirm Payout &amp; Save UTR</span>
            </>
          ) : (
            <>
              <XCircle className="w-4 h-4" />
              <span>Confirm Rejection &amp; Refund</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onClose}
          className="px-4 border border-slate-200 text-slate-600 hover:bg-slate-100 rounded-xl text-xs font-bold transition-colors cursor-pointer"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};
