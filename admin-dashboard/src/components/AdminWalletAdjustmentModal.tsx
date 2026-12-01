import React, { useState } from "react";
import { X, PlusCircle, MinusCircle } from "lucide-react";
import {
  StudentReferralSummary,
  adjustStudentWalletBalance,
} from "../utils/referralStore";
import { AdminWalletAdjustmentForm } from "./admin/walletAdjustment/AdminWalletAdjustmentForm";

interface AdminWalletAdjustmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  student: StudentReferralSummary | null;
  onSuccess?: () => void;
  onToast?: (message: string, type?: "success" | "error" | "info") => void;
}

export const AdminWalletAdjustmentModal: React.FC<AdminWalletAdjustmentModalProps> = ({
  isOpen,
  onClose,
  student,
  onSuccess,
  onToast,
}) => {
  const [adjustmentType, setAdjustmentType] = useState<"credit" | "debit">("credit");
  const [amount, setAmount] = useState<string>("50");
  const [reasonPreset, setReasonPreset] = useState<string>("Manual Bonus / Milestone Reward");
  const [customNotes, setCustomNotes] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen || !student) return null;

  const numericAmount = parseFloat(amount) || 0;
  const currentBalance = student.walletBalance || 0;
  const simulatedNewBalance =
    adjustmentType === "credit"
      ? currentBalance + numericAmount
      : Math.max(0, currentBalance - numericAmount);

  const presetReasons =
    adjustmentType === "credit"
      ? [
          "Manual Bonus / Milestone Reward",
          "Compensation for Pending Inquiry",
          "Competition / Leaderboard Prize",
          "Offline Cash Settlement Credit",
          "Custom Reason",
        ]
      : [
          "Fraudulent / Self-Referral Clawback",
          "Chargeback / Incorrect Credit Reversal",
          "Offline Direct Cash Paid by Admin",
          "Account Disciplinary Penalty",
          "Custom Reason",
        ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (numericAmount <= 0) {
      onToast?.("Please enter a valid amount greater than ₹0", "error");
      return;
    }

    if (adjustmentType === "debit" && numericAmount > currentBalance) {
      onToast?.(`Cannot debit more than the current wallet balance (₹${currentBalance})`, "error");
      return;
    }

    const finalNotes =
      reasonPreset === "Custom Reason"
        ? customNotes.trim() || `Admin manual ${adjustmentType}`
        : customNotes.trim()
        ? `${reasonPreset} - ${customNotes.trim()}`
        : reasonPreset;

    setIsSubmitting(true);
    try {
      const res = adjustStudentWalletBalance(
        student.studentId,
        student.studentName,
        adjustmentType,
        numericAmount,
        finalNotes
      );

      if (res.success) {
        onToast?.(res.message, "success");
        onSuccess?.();
        onClose();
      } else {
        onToast?.(res.message, "error");
      }
    } catch (err: any) {
      onToast?.(err?.message || "Failed to adjust balance", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-2xl flex items-center justify-center font-bold text-white shadow-xs ${
                adjustmentType === "credit"
                  ? "bg-gradient-to-br from-emerald-500 to-teal-600"
                  : "bg-gradient-to-br from-rose-500 to-red-600"
              }`}
            >
              {adjustmentType === "credit" ? (
                <PlusCircle className="w-5 h-5" />
              ) : (
                <MinusCircle className="w-5 h-5" />
              )}
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-tight">
                Manual Wallet Adjustment
              </h3>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                {student.studentName} • {student.grade || "Scholar"}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-200/70 hover:bg-slate-300 text-slate-600 flex items-center justify-center transition-all cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body Component */}
        <AdminWalletAdjustmentForm
          adjustmentType={adjustmentType}
          setAdjustmentType={setAdjustmentType}
          amount={amount}
          setAmount={setAmount}
          reasonPreset={reasonPreset}
          setReasonPreset={setReasonPreset}
          customNotes={customNotes}
          setCustomNotes={setCustomNotes}
          currentBalance={currentBalance}
          simulatedNewBalance={simulatedNewBalance}
          presetReasons={presetReasons}
          isSubmitting={isSubmitting}
          numericAmount={numericAmount}
          onSubmit={handleSubmit}
          onClose={onClose}
        />
      </div>
    </div>
  );
};
