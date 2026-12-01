/**
 * StudentSuspendedBanner.tsx
 * Full-screen blocking UI shown to suspended students to prevent unauthorized platform use
 * Domain: Student Protection (< 130 LOC)
 */
import React from "react";
import { ShieldAlert, MessageCircle, AlertTriangle } from "lucide-react";
import { StudentSuspensionData } from "../services/studentSuspensionService";

interface StudentSuspendedBannerProps {
  suspension: StudentSuspensionData;
  onRefresh?: () => void;
}

export const StudentSuspendedBanner: React.FC<StudentSuspendedBannerProps> = ({
  suspension,
  onRefresh,
}) => {
  if (!suspension.isSuspended) return null;

  const handleContactSupport = () => {
    const text = encodeURIComponent(
      `Hello Cherry AI Support, my student account has been administratively restricted. Reason: "${suspension.suspensionReason || "Unspecified"}". Please assist.`
    );
    window.open(`https://wa.me/919999999999?text=${text}`, "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-sm w-full p-6 text-center space-y-4 border border-rose-200 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        {/* Warning Icon Badge */}
        <div className="w-16 h-16 rounded-3xl bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center mx-auto shadow-inner">
          <ShieldAlert className="w-8 h-8" />
        </div>

        <div className="space-y-1">
          <h3 className="text-base font-black text-slate-900">
            Account Temporarily Frozen
          </h3>
          <p className="text-xs text-slate-500">
            Your access to Cherry AI Classroom has been restricted by an administrator.
          </p>
        </div>

        {/* Reason Box */}
        <div className="p-3 bg-rose-50/80 border border-rose-200 rounded-2xl text-left space-y-1">
          <div className="flex items-center gap-1.5 text-[10px] font-bold text-rose-800 uppercase tracking-wide">
            <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
            <span>Reason Specified</span>
          </div>
          <p className="text-xs font-semibold text-rose-900 leading-snug">
            {suspension.suspensionReason || "Administrative review pending. Please contact support to restore access."}
          </p>
        </div>

        {/* Action Button */}
        <div className="pt-2 space-y-2">
          <button
            onClick={handleContactSupport}
            className="w-full h-11 bg-rose-600 hover:bg-rose-700 active:scale-98 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Contact Administrator via WhatsApp</span>
          </button>

          {onRefresh && (
            <button
              onClick={onRefresh}
              className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold text-xs rounded-xl transition-colors cursor-pointer"
            >
              Check Status Again
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
