/**
 * AdminBonusGrantModal.tsx
 * Admin modal for granting manual bonus Pro validity days (< 190 LOC)
 * Domain: Admin CRM & Subscriptions
 */
import React, { useState } from "react";
import { X, Gift, Calendar, Check, Loader2, Sparkles, ShieldCheck } from "lucide-react";
import { StudentCRMRecord } from "../types";
import { grantBonusProValidity } from "../../../services/studentCrmNotesService";

interface AdminBonusGrantModalProps {
  student: StudentCRMRecord | null;
  onClose: () => void;
  currentUser?: any;
  onSuccess?: (message: string) => void;
}

const PRESET_DAYS = [
  { days: 7, label: "+7 Days (1 Week)" },
  { days: 15, label: "+15 Days (Half Month)" },
  { days: 30, label: "+30 Days (1 Month)" },
  { days: 60, label: "+60 Days (2 Months)" },
];

const PRESET_REASONS = [
  "Academic Excellence & High Quiz Accuracy",
  "Customer Support Compensation",
  "Scholarship Pass Granted",
  "Referral Milestone Reward",
];

export const AdminBonusGrantModal: React.FC<AdminBonusGrantModalProps> = ({
  student,
  onClose,
  currentUser,
  onSuccess,
}) => {
  if (!student) return null;

  const [days, setDays] = useState(15);
  const [reason, setReason] = useState(PRESET_REASONS[0]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (days <= 0) return;

    setIsSubmitting(true);
    try {
      const currentExp = student.subscriptionExpires ? new Date(student.subscriptionExpires).getTime() : undefined;
      const res = await grantBonusProValidity({
        studentId: student.id,
        studentName: student.name,
        bonusDays: days,
        reason,
        adminEmail: currentUser?.email || "Admin",
        currentExpiresAt: currentExp && !isNaN(currentExp) ? currentExp : undefined,
      });


      onSuccess?.(
        `🎉 Successfully granted +${days} days Pro to ${student.name}! Valid till ${new Date(
          res.newExpiresAt
        ).toLocaleDateString()}`
      );
      onClose();
    } catch (err: any) {
      console.error("Bonus grant failed:", err);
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
              <Gift className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Grant Bonus Pro Validity</h3>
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

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {/* Preset Days selection */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-slate-700 block">Select Bonus Duration</label>
            <div className="grid grid-cols-2 gap-1.5">
              {PRESET_DAYS.map((p) => (
                <button
                  key={p.days}
                  type="button"
                  onClick={() => setDays(p.days)}
                  className={`py-2 px-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer flex items-center justify-between ${
                    days === p.days
                      ? "bg-indigo-50 border-[#796AEF] text-[#796AEF] shadow-xs"
                      : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <span>{p.label}</span>
                  {days === p.days && <Check className="w-3.5 h-3.5" />}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 pt-1">
              <span className="text-[11px] font-medium text-slate-500">Custom Days:</span>
              <input
                type="number"
                min="1"
                max="365"
                value={days}
                onChange={(e) => setDays(parseInt(e.target.value) || 1)}
                className="w-20 h-7 px-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-slate-800 outline-none text-center"
              />
              <span className="text-[11px] font-bold text-indigo-600">days free Pro</span>
            </div>
          </div>

          {/* Reason selection */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-slate-700 block">Audit Reason</label>
            <div className="flex flex-wrap gap-1">
              {PRESET_REASONS.map((r, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setReason(r)}
                  className={`px-2 py-0.5 text-[10px] font-medium rounded-lg border transition-all cursor-pointer ${
                    reason === r
                      ? "bg-amber-50 border-amber-300 text-amber-800 font-bold"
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

          {/* Current Status banner */}
          <div className="p-2.5 bg-indigo-50/70 border border-indigo-100 rounded-xl flex items-center justify-between text-[11px]">
            <span className="text-slate-600">Current Expiry:</span>
            <span className="font-bold text-[#796AEF]">
              {student.subscriptionExpires
                ? new Date(student.subscriptionExpires).toLocaleDateString()
                : "Free Tier (No active sub)"}
            </span>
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
              {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Gift className="w-4 h-4" />}
              <span>{isSubmitting ? "Granting..." : "Confirm Pro Grant"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
