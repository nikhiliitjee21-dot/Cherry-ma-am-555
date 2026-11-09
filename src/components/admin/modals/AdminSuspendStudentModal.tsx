/**
 * AdminSuspendStudentModal.tsx
 * Admin modal to Freeze/Suspend or Reactivate a student account with explicit reasons
 * Domain: Admin Modals (< 150 LOC)
 */
import React, { useState } from "react";
import { X, ShieldAlert, CheckCircle2, AlertOctagon, Loader2 } from "lucide-react";
import { StudentCRMRecord } from "../types";

interface AdminSuspendStudentModalProps {
  student: StudentCRMRecord | null;
  onClose: () => void;
  onSuspend: (student: StudentCRMRecord, reason: string) => Promise<void>;
  onReactivate: (student: StudentCRMRecord) => Promise<void>;
}

const REASON_PRESETS = [
  "Unverified / Invalid UTR submission",
  "Repeated classroom abuse or offensive inputs",
  "Account sharing & security breach suspicion",
  "Pending administrative verification review",
];

export const AdminSuspendStudentModal: React.FC<AdminSuspendStudentModalProps> = ({
  student,
  onClose,
  onSuspend,
  onReactivate,
}) => {
  if (!student) return null;

  const isCurrentlySuspended = !!student.isSuspended || student.subscriptionStatus === "suspended";
  const [selectedReason, setSelectedReason] = useState(REASON_PRESETS[0]);
  const [customReason, setCustomReason] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const finalReason = customReason.trim() || selectedReason;

  const handleAction = async () => {
    setIsSubmitting(true);
    try {
      if (isCurrentlySuspended) {
        await onReactivate(student);
      } else {
        await onSuspend(student, finalReason);
      }
      onClose();
    } catch (err) {
      console.error("Suspension action error:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white rounded-3xl max-w-md w-full border border-slate-200 shadow-2xl p-5 space-y-4 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div
              className={`w-10 h-10 rounded-2xl flex items-center justify-center ${
                isCurrentlySuspended
                  ? "bg-emerald-50 text-emerald-600 border border-emerald-200"
                  : "bg-rose-50 text-rose-600 border border-rose-200"
              }`}
            >
              {isCurrentlySuspended ? <CheckCircle2 className="w-5 h-5" /> : <ShieldAlert className="w-5 h-5" />}
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                {isCurrentlySuspended ? "Reactivate Student Account" : "Freeze / Suspend Account"}
              </h3>
              <p className="text-[11px] text-slate-500 font-medium">
                {student.name} ({student.grade} • {student.subject})
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        {isCurrentlySuspended ? (
          <div className="space-y-3">
            <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-2xl space-y-1.5 text-xs">
              <span className="font-bold text-rose-800 flex items-center gap-1.5">
                <AlertOctagon className="w-4 h-4" />
                <span>Account is Currently Frozen</span>
              </span>
              <p className="text-rose-700 text-[11px]">
                Reason: {student.suspensionReason || "Administrative restriction"}
              </p>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Reactivating will immediately restore full classroom access, voice AI sessions, and study materials for this student.
            </p>
          </div>
        ) : (
          <div className="space-y-3 text-xs">
            <p className="text-slate-600 text-xs">
              Suspended students will be immediately blocked from live classroom sessions and shown an administrative notice.
            </p>

            {/* Presets */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block">
                Select Reason for Suspension
              </label>
              <div className="space-y-1">
                {REASON_PRESETS.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setSelectedReason(preset);
                      setCustomReason("");
                    }}
                    className={`w-full text-left p-2 rounded-xl border text-[11px] transition-all cursor-pointer ${
                      selectedReason === preset && !customReason
                        ? "bg-rose-50 border-rose-300 text-rose-900 font-bold shadow-2xs"
                        : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    • {preset}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Notes */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block">
                Or Enter Custom Reason (Visible to Student)
              </label>
              <textarea
                value={customReason}
                onChange={(e) => setCustomReason(e.target.value)}
                placeholder="e.g. Please submit valid 12-digit UTR receipt to unblock..."
                rows={2}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:border-rose-400 outline-none transition-all resize-none"
              />
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="pt-2 flex flex-col gap-2">
          <button
            onClick={handleAction}
            disabled={isSubmitting}
            className={`w-full h-11 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98 ${
              isCurrentlySuspended
                ? "bg-emerald-600 hover:bg-emerald-700"
                : "bg-rose-600 hover:bg-rose-700"
            }`}
          >
            {isSubmitting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : isCurrentlySuspended ? (
              <CheckCircle2 className="w-4 h-4" />
            ) : (
              <ShieldAlert className="w-4 h-4" />
            )}
            <span>
              {isSubmitting
                ? "Updating Status..."
                : isCurrentlySuspended
                ? "Confirm & Reactivate Student"
                : "Confirm & Freeze Account Now"}
            </span>
          </button>

          <button
            onClick={onClose}
            className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold text-xs rounded-xl transition-colors cursor-pointer"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};
