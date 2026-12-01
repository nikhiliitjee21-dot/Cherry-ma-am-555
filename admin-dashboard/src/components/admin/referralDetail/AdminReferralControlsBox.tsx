import React, { useState } from "react";
import {
  PlusCircle,
  Snowflake,
  ShieldAlert,
  Award,
  Check,
  Copy,
  ExternalLink,
} from "lucide-react";
import { StudentReferralSummary } from "../../../utils/referralStore";

interface AdminReferralControlsBoxProps {
  summary: StudentReferralSummary;
  isFrozen: boolean;
  fraudFlags: any[];
  onOpenAdjustmentModal: () => void;
  onOpenFraudModal: () => void;
  onToast?: (message: string, type?: "success" | "error" | "info" | "warning") => void;
}

export const AdminReferralControlsBox: React.FC<AdminReferralControlsBoxProps> = ({
  summary,
  isFrozen,
  fraudFlags,
  onOpenAdjustmentModal,
  onOpenFraudModal,
  onToast,
}) => {
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const referralLink = `${window.location.origin}?ref=${summary.referralCode}`;

  const handleCopyCode = () => {
    navigator.clipboard?.writeText(summary.referralCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
    onToast?.(`Copied Referral Code: ${summary.referralCode} 📋`, "info");
  };

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(referralLink);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
    onToast?.("Copied Referral Invite Link 🔗", "info");
  };

  return (
    <div className="space-y-4">
      {/* Phase 3 Admin Quick Controls: Wallet Adjustment & Anti-Fraud Shield */}
      <div className="grid grid-cols-2 gap-2 p-1.5 bg-slate-100 rounded-2xl">
        <button
          type="button"
          onClick={onOpenAdjustmentModal}
          className="py-2 px-3 bg-white hover:bg-indigo-50/60 border border-slate-200 hover:border-indigo-200 text-slate-900 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-2xs transition-all cursor-pointer"
        >
          <PlusCircle className="w-3.5 h-3.5 text-[#796AEF]" />
          <span>Adjust Wallet</span>
        </button>

        <button
          type="button"
          onClick={onOpenFraudModal}
          className={`py-2 px-3 border rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-2xs transition-all cursor-pointer ${
            isFrozen
              ? "bg-cyan-600 text-white border-cyan-600 hover:bg-cyan-700"
              : fraudFlags.length > 0
              ? "bg-rose-50 hover:bg-rose-100 text-rose-800 border-rose-200"
              : "bg-white hover:bg-slate-50 text-slate-900 border-slate-200"
          }`}
        >
          {isFrozen ? (
            <>
              <Snowflake className="w-3.5 h-3.5" />
              <span>Frozen Account</span>
            </>
          ) : (
            <>
              <ShieldAlert
                className={`w-3.5 h-3.5 ${
                  fraudFlags.length > 0 ? "text-rose-600" : "text-amber-500"
                }`}
              />
              <span>Fraud &amp; Security ({fraudFlags.length})</span>
            </>
          )}
        </button>
      </div>

      {/* Referral Code & Quick Link Box */}
      <div className="p-3.5 bg-indigo-50/60 border border-indigo-100 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5">
        <div>
          <div className="text-[10px] font-bold text-[#796AEF] uppercase tracking-wider flex items-center gap-1">
            <Award className="w-3 h-3" />
            <span>Scholar Referral Code</span>
          </div>
          <div className="text-sm font-mono font-black text-slate-900 mt-0.5 tracking-wide">
            {summary.referralCode}
          </div>
        </div>

        <div className="flex items-center gap-1.5 w-full sm:w-auto">
          <button
            type="button"
            onClick={handleCopyCode}
            className="flex-1 sm:flex-none px-3 py-1.5 bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 font-bold text-xs rounded-xl shadow-2xs flex items-center justify-center gap-1 cursor-pointer transition-all"
          >
            {copiedCode ? (
              <Check className="w-3.5 h-3.5 text-emerald-600" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-slate-500" />
            )}
            <span>{copiedCode ? "Copied" : "Copy Code"}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            className="flex-1 sm:flex-none px-3 py-1.5 bg-[#796AEF] hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-2xs flex items-center justify-center gap-1 cursor-pointer transition-all"
          >
            {copiedLink ? (
              <Check className="w-3.5 h-3.5" />
            ) : (
              <ExternalLink className="w-3.5 h-3.5" />
            )}
            <span>{copiedLink ? "Copied" : "Copy Link"}</span>
          </button>
        </div>
      </div>

      {/* 3 Metric Summary Badges */}
      <div className="grid grid-cols-3 gap-2">
        <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl text-center">
          <div className="text-[10px] text-slate-500 font-bold uppercase">Total Earned</div>
          <div className="text-sm sm:text-base font-black text-slate-900 mt-0.5">
            ₹{summary.totalEarned}
          </div>
          <div className="text-[9px] text-emerald-600 font-semibold mt-0.5">
            L1 + L5 Payouts
          </div>
        </div>

        <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl text-center">
          <div className="text-[10px] text-slate-500 font-bold uppercase">Withdrawn</div>
          <div className="text-sm sm:text-base font-black text-slate-900 mt-0.5">
            ₹{summary.withdrawnAmount}
          </div>
          <div className="text-[9px] text-slate-500 font-semibold mt-0.5">
            via Direct UPI
          </div>
        </div>

        <div className="p-3 bg-emerald-50/70 border border-emerald-200/80 rounded-2xl text-center">
          <div className="text-[10px] text-emerald-800 font-bold uppercase">Live Balance</div>
          <div className="text-sm sm:text-base font-black text-emerald-700 mt-0.5">
            ₹{summary.walletBalance}
          </div>
          <div className="text-[9px] text-emerald-600 font-semibold mt-0.5">
            Available to Cashout
          </div>
        </div>
      </div>
    </div>
  );
};
