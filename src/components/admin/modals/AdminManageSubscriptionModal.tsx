import React from "react";
import { CreditCard, X, Clock, CheckCircle2, XCircle, Tag, Check, Copy, Receipt } from "lucide-react";
import { StudentCRMRecord } from "../types";
import { SubscriptionPlan, StudentSubscriptionRecord } from "../../../utils/subscriptionStore";

interface AdminManageSubscriptionModalProps {
  student: StudentCRMRecord | null;
  onClose: () => void;
  plans: SubscriptionPlan[];
  studentSubscriptions: StudentSubscriptionRecord[];
  selectedPlanForApproval: string;
  setSelectedPlanForApproval: (val: string) => void;
  approvalNotesInput: string;
  setApprovalNotesInput: (val: string) => void;
  isProcessingAction: boolean;
  copiedUtrId: string | null;
  onCopyUtr: (utr: string) => void;
  onQuickApprove: (student: StudentCRMRecord, planId?: string) => void;
  onExtend: (student: StudentCRMRecord, months: number) => void;
  onRevoke: (student: StudentCRMRecord) => void;
  onOpenReceipt: (sub: StudentSubscriptionRecord) => void;
}

export const AdminManageSubscriptionModal: React.FC<AdminManageSubscriptionModalProps> = ({
  student,
  onClose,
  plans,
  studentSubscriptions,
  selectedPlanForApproval,
  setSelectedPlanForApproval,
  approvalNotesInput,
  setApprovalNotesInput,
  isProcessingAction,
  copiedUtrId,
  onCopyUtr,
  onQuickApprove,
  onExtend,
  onRevoke,
  onOpenReceipt,
}) => {
  if (!student) return null;

  const isPaid = student.isPro || student.subscriptionStatus === "active";
  const isPending = student.subscriptionStatus === "pending_verification";
  const isSuspended = student.subscriptionStatus === "suspended";

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white rounded-3xl max-w-md w-full max-h-[90vh] overflow-y-auto border border-slate-200 shadow-2xl flex flex-col animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 border border-indigo-100 text-[#796AEF] flex items-center justify-center shadow-xs">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 leading-tight">Subscription & Access Control</h3>
              <p className="text-[11px] text-slate-500 font-medium">{student.name} • {student.grade}</p>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-4 space-y-4 text-xs">
          {/* Current Status Card */}
          <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-slate-500 text-[11px] font-bold uppercase tracking-wider">Current Status</span>
              {isPending && (
                <span className="px-2 py-0.5 rounded-lg bg-amber-100 border border-amber-300 text-amber-900 text-[10px] font-black flex items-center gap-1">
                  <Clock className="w-3 h-3 text-amber-700" />
                  <span>Pending Verification</span>
                </span>
              )}
              {isPaid && (
                <span className="px-2 py-0.5 rounded-lg bg-emerald-100 border border-emerald-300 text-emerald-800 text-[10px] font-black flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  <span>Pro Active</span>
                </span>
              )}
              {isSuspended && (
                <span className="px-2 py-0.5 rounded-lg bg-rose-100 border border-rose-300 text-rose-800 text-[10px] font-bold flex items-center gap-1">
                  <XCircle className="w-3 h-3 text-rose-600" />
                  <span>Access Suspended</span>
                </span>
              )}
              {!isPaid && !isPending && !isSuspended && (
                <span className="px-2 py-0.5 rounded-lg bg-slate-200 text-slate-700 text-[10px] font-bold">Free Tier</span>
              )}
            </div>

            <div className="flex items-center justify-between text-[11px] pt-1 border-t border-slate-200/60">
              <span className="text-slate-600">Assigned Plan:</span>
              <span className="font-bold text-indigo-700">{student.subscriptionPlan || "Standard Free"}</span>
            </div>

            {student.subscriptionExpires && (
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-slate-600">Validity Expiry:</span>
                <span className="font-bold text-slate-800">{student.subscriptionExpires}</span>
              </div>
            )}
          </div>

          {/* UTR Reference Details */}
          <div className="p-3 bg-amber-50/80 rounded-2xl border border-amber-200 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-amber-900 uppercase tracking-wider flex items-center gap-1">
                <Tag className="w-3 h-3" />
                <span>Payment Reference (UTR)</span>
              </span>
              <span className="text-[10px] font-bold text-amber-700">Amount: ₹{student.paymentAmount || 149}</span>
            </div>

            <div className="flex items-center justify-between bg-white p-2.5 rounded-xl border border-amber-300">
              <div className="min-w-0 pr-2">
                <p className="text-[10px] font-bold text-slate-400">UTR / Transaction ID</p>
                <p className="font-mono text-sm font-black text-slate-900 tracking-wider truncate">{student.utrNumber || "No UTR Submitted"}</p>
              </div>
              {student.utrNumber && (
                <button
                  onClick={() => onCopyUtr(student.utrNumber!)}
                  className="px-2.5 py-1.5 bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold rounded-lg text-xs transition-colors flex items-center gap-1 shrink-0 cursor-pointer"
                >
                  {copiedUtrId === student.utrNumber ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy UTR</span>
                    </>
                  )}
                </button>
              )}
            </div>

            {student.submittedAt && (
              <p className="text-[10px] text-amber-800">Submitted Timestamp: <span className="font-medium">{student.submittedAt}</span></p>
            )}
            {student.notes && (
              <p className="text-[10.5px] text-amber-900 bg-amber-100/50 p-2 rounded-lg italic">"{student.notes}"</p>
            )}
          </div>

          {/* Select Plan to Assign */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block">Assign Plan Tier</label>
            <select
              value={selectedPlanForApproval}
              onChange={(e) => setSelectedPlanForApproval(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-hidden focus:border-[#796AEF] focus:bg-white transition-all cursor-pointer"
            >
              {plans.map((p, idx) => (
                <option key={`${p.id || "plan"}_${idx}`} value={p.id}>
                  {p.name} ({p.durationLabel || `${p.durationMonths} Mo`}) — ₹{p.priceINR}
                </option>
              ))}
            </select>
          </div>

          {/* Admin Verification Notes */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block">Admin Verification Notes</label>
            <input
              type="text"
              value={approvalNotesInput}
              onChange={(e) => setApprovalNotesInput(e.target.value)}
              placeholder="e.g., Verified in bank ledger"
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:border-[#796AEF] focus:bg-white transition-all"
            />
          </div>

          {/* Quick Extend Validity Pills */}
          <div className="space-y-1.5 pt-1">
            <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block">Quick Validity Extension</label>
            <div className="grid grid-cols-4 gap-1.5">
              {[1, 3, 6, 12].map((m) => (
                <button
                  key={m}
                  onClick={() => onExtend(student, m)}
                  disabled={isProcessingAction}
                  className="py-1.5 bg-indigo-50 hover:bg-indigo-100 active:scale-95 text-[#796AEF] border border-indigo-200 font-bold rounded-xl text-xs transition-all cursor-pointer text-center"
                >
                  +{m} Mo
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => onQuickApprove(student, selectedPlanForApproval)}
              disabled={isProcessingAction}
              className="w-full h-11 bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isPending ? "Approve UTR & Activate Pro" : "Grant / Re-Activate Pro Access"}</span>
            </button>

            {isPaid && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    const matchedSub = studentSubscriptions.find(
                      (s) => s.studentId === student.id || s.id === student.id
                    );
                    onOpenReceipt(
                      matchedSub || {
                        id: student.id,
                        studentName: student.name,
                        planId: "semiannual_149",
                        planName: student.subscriptionPlan || "6 Months Special Pass",
                        amountINR: student.paymentAmount || 149,
                        status: "active",
                        isPro: true,
                        utrNumber: student.utrNumber,
                        submittedAt: student.submittedAt || new Date().toISOString(),
                        activatedAt: student.submittedAt || new Date().toISOString(),
                        expiresAt: student.subscriptionExpires,
                        approvedBy: student.approvedBy || "Admin",
                      }
                    );
                  }}
                  className="w-full py-2 bg-indigo-50 hover:bg-indigo-100 text-[#796AEF] border border-indigo-200 font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Receipt className="w-3.5 h-3.5" />
                  <span>Print Official Fee Receipt</span>
                </button>

                <button
                  onClick={() => onRevoke(student)}
                  disabled={isProcessingAction}
                  className="w-full py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <XCircle className="w-3.5 h-3.5 text-rose-600" />
                  <span>Suspend / Revoke Pro Access</span>
                </button>
              </>
            )}

            <button
              onClick={onClose}
              className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold text-xs rounded-xl transition-colors cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
