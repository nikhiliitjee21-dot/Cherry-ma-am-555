/**
 * AdminPayoutApprovalModal.tsx
 * Admin Referral & Affiliate Payouts Domain (<150 LOC)
 */
import React, { useState, useEffect } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import { WithdrawalRecord } from "../../../utils/referralStore";
import { AdminPayoutSummaryCard } from "../../../components/admin/payoutApproval/AdminPayoutSummaryCard";
import {
  AdminPayoutApprovalForm,
  COMMON_REJECTION_REASONS,
} from "../../../components/admin/payoutApproval/AdminPayoutApprovalForm";
import { AdminPayoutApprovalModalProps } from "./types";

export const AdminPayoutApprovalModal: React.FC<AdminPayoutApprovalModalProps> = ({
  isOpen,
  onClose,
  record,
  withdrawal,
  mode,
  onApprove,
  onReject,
  onToast,
}) => {
  const effectiveRecord = record || withdrawal;
  const [utrNumber, setUtrNumber] = useState("");
  const [selectedReason, setSelectedReason] = useState(COMMON_REJECTION_REASONS[0]);
  const [customReason, setCustomReason] = useState("");
  const [copiedUpi, setCopiedUpi] = useState(false);

  // Initialize or generate sample UTR when opening approve mode
  useEffect(() => {
    if (isOpen && effectiveRecord) {
      if (mode === "approve") {
        const sampleUtr = `UTR-${new Date().getFullYear()}-${Math.floor(10000000 + Math.random() * 90000000)}`;
        setUtrNumber(sampleUtr);
      } else {
        setSelectedReason(COMMON_REJECTION_REASONS[0]);
        setCustomReason("");
      }
      setCopiedUpi(false);
    }
  }, [isOpen, effectiveRecord, mode]);

  if (!isOpen || !effectiveRecord) return null;

  const handleCopyUpi = () => {
    navigator.clipboard.writeText(effectiveRecord.upiId);
    setCopiedUpi(true);
    onToast?.(`Copied UPI ID: ${effectiveRecord.upiId}`, "info");
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "approve") {
      if (!utrNumber.trim()) {
        onToast?.("Please provide a valid Bank Transaction / UTR Reference number", "error");
        return;
      }
      onApprove(effectiveRecord.id, utrNumber.trim());
      onToast?.(`Payout approved! Settlement UTR: ${utrNumber.trim()}`, "success");
    } else {
      const finalReason = selectedReason === "Other (specify below)" ? customReason.trim() : selectedReason;
      if (!finalReason) {
        onToast?.("Please select or enter a rejection reason", "error");
        return;
      }
      onReject(effectiveRecord.id, finalReason);
      onToast?.("Withdrawal request rejected. Funds returned to student balance.", "info");
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
        {/* Header */}
        <div
          className={`p-4 sm:p-5 border-b flex items-center gap-3 ${
            mode === "approve"
              ? "bg-emerald-50/60 border-emerald-100 text-emerald-950"
              : "bg-red-50/60 border-red-100 text-red-950"
          }`}
        >
          <div
            className={`w-10 h-10 rounded-2xl flex items-center justify-center font-bold shrink-0 shadow-2xs ${
              mode === "approve"
                ? "bg-emerald-600 text-white"
                : "bg-red-600 text-white"
            }`}
          >
            {mode === "approve" ? (
              <CheckCircle2 className="w-5 h-5" />
            ) : (
              <XCircle className="w-5 h-5" />
            )}
          </div>
          <div>
            <h3 className="text-base font-black leading-tight">
              {mode === "approve" ? "Confirm Instant UPI Payout" : "Reject Withdrawal Request"}
            </h3>
            <p className="text-xs opacity-75 mt-0.5">
              {mode === "approve"
                ? "Complete bank transfer & enter official UTR number"
                : "Reimburse amount back to student's referral wallet"}
            </p>
          </div>
        </div>

        {/* Content & Form */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-5 space-y-4">
          <AdminPayoutSummaryCard
            record={effectiveRecord}
            copiedUpi={copiedUpi}
            onCopyUpi={handleCopyUpi}
            upiPayLink={`upi://pay?pa=${effectiveRecord.upiId}&pn=${encodeURIComponent(effectiveRecord.studentName || "Scholar")}&am=${effectiveRecord.amount || effectiveRecord.amountINR || 0}&cu=INR`}
          />

          <AdminPayoutApprovalForm
            mode={mode}
            utrNumber={utrNumber}
            setUtrNumber={setUtrNumber}
            selectedReason={selectedReason}
            setSelectedReason={setSelectedReason}
            customReason={customReason}
            setCustomReason={setCustomReason}
            onClose={onClose}
          />
        </form>
      </div>
    </div>
  );
};

export default AdminPayoutApprovalModal;
