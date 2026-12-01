import React from "react";
import { StudentReferralSummary, ReferralAccountState, WithdrawalRecord } from "../../../utils/referralStore";

interface AdminReferralWithdrawalsTabProps {
  summary: StudentReferralSummary;
  fullAccount: ReferralAccountState;
  onApprovePayout?: (record: WithdrawalRecord) => void;
  onRejectPayout?: (record: WithdrawalRecord) => void;
}

export const AdminReferralWithdrawalsTab: React.FC<AdminReferralWithdrawalsTabProps> = ({
  summary,
  fullAccount,
  onApprovePayout,
  onRejectPayout,
}) => {
  return (
    <div className="space-y-2">
      <div className="text-xs font-bold text-slate-800 flex items-center justify-between">
        <span>UPI Cashout Transactions</span>
        <span className="text-[10.5px] font-mono text-slate-500">
          Total Cashed Out: ₹{fullAccount.withdrawnAmount}
        </span>
      </div>
      {fullAccount.withdrawals.length === 0 ? (
        <div className="p-6 text-center text-slate-400 text-xs bg-slate-50 rounded-2xl border border-slate-200">
          No withdrawal requests made yet.
        </div>
      ) : (
        <div className="space-y-2">
          {fullAccount.withdrawals.map((wd, wIdx) => {
            const isPending = wd.status === "pending" || wd.status === "processing";
            const isPaid = wd.status === "successful";
            const isRejected = wd.status === "rejected";

            return (
              <div
                key={`admin-wd-${wIdx}-${wd.id || wIdx}`}
                className={`p-3 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 ${
                  isPending
                    ? "bg-amber-50/60 border-amber-300 ring-1 ring-amber-400/20"
                    : isPaid
                    ? "bg-slate-50 border-slate-200"
                    : "bg-rose-50/40 border-rose-200"
                }`}
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                    <span className="font-mono text-sm font-black text-slate-900">₹{wd.amount}</span>
                    {isPending && (
                      <span className="px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider bg-amber-100 text-amber-800 border border-amber-300 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
                        Pending Review
                      </span>
                    )}
                    {isPaid && (
                      <span className="px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-800 border border-emerald-300">
                        Paid / Settled
                      </span>
                    )}
                    {isRejected && (
                      <span className="px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider bg-rose-100 text-rose-800 border border-rose-300">
                        Refunded to Wallet
                      </span>
                    )}
                  </div>
                  <div className="text-[10.5px] font-mono font-bold text-slate-700">
                    UPI: {wd.upiId}
                  </div>
                  <div className="text-[9.5px] text-slate-400 font-mono">
                    {wd.date} • Ref: {wd.referenceId}
                    {wd.utrNumber && ` • UTR: ${wd.utrNumber}`}
                    {wd.rejectionReason && ` • Reason: ${wd.rejectionReason}`}
                  </div>
                </div>

                {/* Actions for Pending inside Inspection Modal */}
                {isPending && (onApprovePayout || onRejectPayout) && (
                  <div className="flex items-center gap-1.5 shrink-0 pt-1 sm:pt-0">
                    {onApprovePayout && (
                      <button
                        type="button"
                        onClick={() => {
                          onApprovePayout({
                            ...wd,
                            studentId: summary.studentId,
                            studentName: summary.studentName,
                            studentEmail: summary.studentEmail,
                            grade: summary.grade,
                            board: summary.board,
                          });
                        }}
                        className="px-2.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[10.5px] font-bold uppercase tracking-wider transition-all cursor-pointer"
                      >
                        Approve &amp; Pay
                      </button>
                    )}
                    {onRejectPayout && (
                      <button
                        type="button"
                        onClick={() => {
                          onRejectPayout({
                            ...wd,
                            studentId: summary.studentId,
                            studentName: summary.studentName,
                            studentEmail: summary.studentEmail,
                            grade: summary.grade,
                            board: summary.board,
                          });
                        }}
                        className="px-2 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-lg text-[10.5px] font-bold uppercase tracking-wider transition-all cursor-pointer"
                      >
                        Reject
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
