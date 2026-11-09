import React, { useState } from "react";
import { X, ShieldAlert, Snowflake } from "lucide-react";
import {
  StudentReferralSummary,
  FraudFlag,
  toggleFreezeStudentReferralAccount,
  addStudentFraudFlag,
  dismissStudentFraudFlag,
} from "../utils/referralStore";
import { AdminFreezeAccountCard } from "./admin/fraudControl/AdminFreezeAccountCard";
import { AdminFraudFlagList } from "./admin/fraudControl/AdminFraudFlagList";

interface AdminFraudControlModalProps {
  isOpen: boolean;
  onClose: () => void;
  student: StudentReferralSummary | null;
  onSuccess?: () => void;
  onToast?: (message: string, type?: "success" | "error" | "info" | "warning") => void;
}

export const AdminFraudControlModal: React.FC<AdminFraudControlModalProps> = ({
  isOpen,
  onClose,
  student,
  onSuccess,
  onToast,
}) => {
  const [freezeReason, setFreezeReason] = useState("");
  const [newFlagType, setNewFlagType] = useState<FraudFlag["type"]>("self_referral");
  const [newFlagSeverity, setNewFlagSeverity] = useState<"high" | "medium" | "low">("high");
  const [newFlagReason, setNewFlagReason] = useState("");
  const [showAddFlagForm, setShowAddFlagForm] = useState(false);

  if (!isOpen || !student) return null;

  const isFrozen = student.isFrozen || false;
  const flags = student.fraudFlags || [];

  const handleToggleFreeze = () => {
    const nextFreezeState = !isFrozen;
    const res = toggleFreezeStudentReferralAccount(
      student.studentId,
      student.studentName,
      nextFreezeState,
      freezeReason || "Administrative security lock triggered by admin"
    );

    if (res.success) {
      onToast?.(res.message, nextFreezeState ? "warning" : "success");
      onSuccess?.();
      onClose();
    } else {
      onToast?.(res.message, "error");
    }
  };

  const handleAddFlag = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFlagReason.trim()) {
      onToast?.("Please specify the fraud observation reason", "error");
      return;
    }

    const res = addStudentFraudFlag(student.studentId, student.studentName, {
      type: newFlagType,
      severity: newFlagSeverity,
      reason: newFlagReason.trim(),
    });

    if (res.success) {
      onToast?.(res.message, "info");
      setNewFlagReason("");
      setShowAddFlagForm(false);
      onSuccess?.();
    } else {
      onToast?.(res.message, "error");
    }
  };

  const handleDismissFlag = (flagId: string) => {
    const res = dismissStudentFraudFlag(student.studentId, student.studentName, flagId);
    if (res.success) {
      onToast?.(res.message, "info");
      onSuccess?.();
    } else {
      onToast?.(res.message, "error");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-2xl flex items-center justify-center font-bold text-white shadow-xs ${
                isFrozen
                  ? "bg-gradient-to-br from-cyan-600 to-blue-700"
                  : flags.length > 0
                  ? "bg-gradient-to-br from-amber-500 to-rose-600"
                  : "bg-gradient-to-br from-slate-700 to-slate-900"
              }`}
            >
              {isFrozen ? <Snowflake className="w-5 h-5" /> : <ShieldAlert className="w-5 h-5" />}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-tight">
                  Anti-Fraud &amp; Security Shield
                </h3>
                {isFrozen && (
                  <span className="px-2 py-0.5 rounded-full bg-cyan-100 text-cyan-800 font-mono font-black text-[9.5px]">
                    FROZEN ❄️
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                {student.studentName} ({student.referralCode})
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

        {/* Modal Body */}
        <div className="p-4 sm:p-5 space-y-4 overflow-y-auto no-scrollbar">
          {/* Freeze / Unfreeze Sub-Component */}
          <AdminFreezeAccountCard
            student={student}
            isFrozen={isFrozen}
            freezeReason={freezeReason}
            setFreezeReason={setFreezeReason}
            onToggleFreeze={handleToggleFreeze}
          />

          {/* Active Security & Fraud Flags Sub-Component */}
          <AdminFraudFlagList
            flags={flags}
            showAddFlagForm={showAddFlagForm}
            setShowAddFlagForm={setShowAddFlagForm}
            newFlagType={newFlagType}
            setNewFlagType={setNewFlagType}
            newFlagSeverity={newFlagSeverity}
            setNewFlagSeverity={setNewFlagSeverity}
            newFlagReason={newFlagReason}
            setNewFlagReason={setNewFlagReason}
            onAddFlag={handleAddFlag}
            onDismissFlag={handleDismissFlag}
          />
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/70 flex items-center justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 bg-slate-200/80 hover:bg-slate-300 text-slate-800 font-bold text-xs rounded-xl cursor-pointer transition-all"
          >
            Close Security Panel
          </button>
        </div>
      </div>
    </div>
  );
};
