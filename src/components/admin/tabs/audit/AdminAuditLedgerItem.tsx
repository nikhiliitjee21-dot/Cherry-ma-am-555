import React from "react";
import { Copy, Receipt, Check } from "lucide-react";
import { StudentCRMRecord } from "../../types";
import { StudentSubscriptionRecord, getSubscriptionExpiryStatus } from "../../../../utils/subscriptionStore";

interface AdminAuditLedgerItemProps {
  student: StudentCRMRecord;
  studentSubscriptions: StudentSubscriptionRecord[];
  onCopyUtr: (utr: string) => void;
  onOpenReceipt: (sub: StudentSubscriptionRecord) => void;
  onQuickApprove: (student: StudentCRMRecord) => void;
}

export const AdminAuditLedgerItem: React.FC<AdminAuditLedgerItemProps> = ({
  student: std,
  studentSubscriptions,
  onCopyUtr,
  onOpenReceipt,
  onQuickApprove,
}) => {
  const subRecord = studentSubscriptions.find(
    (s) => s.studentId === std.id || s.id === std.id
  );
  const isPaid = std.isPro || std.subscriptionStatus === "active";
  const isPending = std.subscriptionStatus === "pending_verification";
  const expiryInfo = getSubscriptionExpiryStatus(std.subscriptionExpires);

  const receiptData: StudentSubscriptionRecord = subRecord || {
    id: std.id,
    studentName: std.name,
    planId: "semiannual_149",
    planName: std.subscriptionPlan || "6 Months Special Pass",
    amountINR: std.paymentAmount || 149,
    status: isPaid ? "active" : isPending ? "pending" : "expired",
    isPro: isPaid,
    utrNumber: std.utrNumber,
    submittedAt: std.submittedAt || new Date().toISOString(),
    activatedAt: std.submittedAt || new Date().toISOString(),
    expiresAt: std.subscriptionExpires,
    approvedBy: std.approvedBy || "Admin",
  };

  return (
    <div className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 hover:bg-slate-50/70 p-2 rounded-xl transition-colors">
      <div className="flex items-start gap-3 min-w-0">
        <div
          className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 ${
            isPaid
              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
              : isPending
              ? "bg-amber-50 text-amber-700 border border-amber-200 animate-pulse"
              : "bg-slate-100 text-slate-600"
          }`}
        >
          {std.name.charAt(0)}
        </div>
        <div className="space-y-0.5 min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs font-bold text-slate-900">{std.name}</span>
            <span className="text-[10px] text-slate-500">({std.grade})</span>
            {isPaid && (
              <span className="px-1.5 py-0.2 rounded-full bg-emerald-100 text-emerald-800 text-[9px] font-bold">
                PAID PRO
              </span>
            )}
            {isPending && (
              <span className="px-1.5 py-0.2 rounded-full bg-amber-100 text-amber-800 text-[9px] font-bold">
                UTR PENDING
              </span>
            )}
            {expiryInfo.isExpiringSoon && (
              <span className="px-1.5 py-0.2 rounded-full bg-rose-100 text-rose-800 text-[9px] font-bold">
                EXPIRING ({expiryInfo.daysRemaining}d)
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 text-[11px] text-slate-500 font-mono flex-wrap">
            <span>Plan: {std.subscriptionPlan || "Free"}</span>
            {std.utrNumber && (
              <button
                type="button"
                onClick={() => onCopyUtr(std.utrNumber!)}
                className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded flex items-center gap-1 hover:bg-indigo-100 cursor-pointer"
                title="Click to copy UTR"
              >
                <span>UTR: {std.utrNumber}</span>
                <Copy className="w-2.5 h-2.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-1 sm:pt-0 border-t sm:border-t-0 border-slate-100">
        <div className="text-left sm:text-right">
          <span className="text-xs font-black text-slate-900 block">
            ₹{std.paymentAmount || 149}
          </span>
          <span className="text-[10px] font-mono text-slate-400 block">
            {std.subscriptionExpires
              ? `Exp: ${new Date(std.subscriptionExpires).toLocaleDateString()}`
              : "No expiry"}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {isPaid && (
            <button
              type="button"
              onClick={() => onOpenReceipt(receiptData)}
              className="h-8 px-2.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-[#796AEF] border border-indigo-200 text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer"
              title="Generate Official Digital Fee Receipt"
            >
              <Receipt className="w-3.5 h-3.5" />
              <span>Receipt</span>
            </button>
          )}

          {isPending && (
            <button
              type="button"
              onClick={() => onQuickApprove(std)}
              className="h-8 px-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1 shadow-xs transition-colors cursor-pointer"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Approve</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
