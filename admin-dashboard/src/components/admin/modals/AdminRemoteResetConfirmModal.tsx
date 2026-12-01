/**
 * AdminRemoteResetConfirmModal.tsx
 * Admin modal to remotely trigger cache, session, and state re-sync for a student (< 190 LOC)
 * Domain: Admin CRM
 */
import React, { useState } from "react";
import { X, RefreshCw, Zap, RotateCcw, AlertTriangle, Loader2 } from "lucide-react";
import { StudentCRMRecord } from "../types";
import { RemoteResetAction } from "../../../types";

interface AdminRemoteResetConfirmModalProps {
  student: StudentCRMRecord | null;
  onClose: () => void;
  onConfirmReset: (params: {
    student: StudentCRMRecord;
    action: RemoteResetAction;
    reason: string;
  }) => Promise<void>;
}

const RESET_OPTIONS: Array<{
  action: RemoteResetAction;
  title: string;
  desc: string;
  icon: any;
}> = [
  {
    action: "cache_reset",
    title: "Clear Temporary Cache & Whiteboard",
    desc: "Clears stuck LaTeX typewriter drafts, whiteboard snapshots, and temporary browser memory without logging out the student.",
    icon: RefreshCw,
  },
  {
    action: "session_reset",
    title: "Restart Live Classroom Pipeline",
    desc: "Re-initializes WebSocket connection, voice audio buffers, and Cherry teaching state machine.",
    icon: Zap,
  },
  {
    action: "full_refresh",
    title: "Full Account State Rebuild & Re-sync",
    desc: "Comprehensive re-fetch of subscription ledger, profile, and local desks to resolve complex desync.",
    icon: RotateCcw,
  },
];

const PRESET_REASONS = [
  "Stuck whiteboard typewriter or audio stream",
  "Subscription status desynchronized from cloud ledger",
  "Corrupted session cache causing browser freeze",
  "Routine administrative cache clean-up",
];

export const AdminRemoteResetConfirmModal: React.FC<AdminRemoteResetConfirmModalProps> = ({
  student,
  onClose,
  onConfirmReset,
}) => {
  if (!student) return null;

  const [selectedAction, setSelectedAction] = useState<RemoteResetAction>("cache_reset");
  const [reason, setReason] = useState(PRESET_REASONS[0]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await onConfirmReset({
        student,
        action: selectedAction,
        reason,
      });
      onClose();
    } catch (err) {
      console.error("Remote reset failed:", err);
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
            <div className="w-10 h-10 rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Remote Session & Cache Reset</h3>
              <p className="text-[11px] text-slate-500 font-medium">{student.name} ({student.grade})</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {/* Action selection */}
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-slate-700 block">Select Reset Scope</label>
            <div className="space-y-1.5">
              {RESET_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                const isSelected = selectedAction === opt.action;
                return (
                  <div
                    key={opt.action}
                    onClick={() => setSelectedAction(opt.action)}
                    className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-start gap-2.5 ${
                      isSelected
                        ? "bg-indigo-50/70 border-indigo-300 ring-1 ring-[#796AEF]"
                        : "bg-slate-50 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 mt-0.5 ${isSelected ? "text-[#796AEF]" : "text-slate-500"}`} />
                    <div className="text-left">
                      <p className={`text-xs font-bold ${isSelected ? "text-slate-900" : "text-slate-700"}`}>
                        {opt.title}
                      </p>
                      <p className="text-[10.5px] text-slate-500 leading-tight mt-0.5">{opt.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Reason preset buttons */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-slate-700 block">Reason for Reset</label>
            <div className="flex flex-wrap gap-1">
              {PRESET_REASONS.map((r, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setReason(r)}
                  className={`px-2 py-0.5 text-[10px] font-medium rounded-lg border transition-all cursor-pointer ${
                    reason === r
                      ? "bg-indigo-50 border-indigo-200 text-[#796AEF] font-bold"
                      : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {r.split(" ")[0]} {r.split(" ")[1]}...
                </button>
              ))}
            </div>
            <input
              type="text"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              required
              className="w-full h-8 px-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:border-[#796AEF] outline-none"
            />
          </div>

          {/* Warning Notice */}
          <div className="p-2.5 bg-amber-50/80 border border-amber-200 rounded-xl flex items-start gap-2 text-[11px] text-amber-800">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
            <p>
              This command will signal the student's device immediately via real-time WebSocket/Firestore. The student will remain logged in with fresh data.
            </p>
          </div>

          {/* Buttons */}
          <div className="flex gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="flex-1 h-10 border border-slate-200 text-slate-700 font-bold text-xs rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 h-10 bg-[#796AEF] hover:bg-indigo-700 active:scale-98 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <RotateCcw className="w-4 h-4" />}
              <span>{isSubmitting ? "Dispatching..." : "Send Reset Command"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
