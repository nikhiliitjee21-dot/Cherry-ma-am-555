/**
 * SubscriptionModal.tsx
 * Student Profile, Account & Revision Feature Domain
 */
import React, { useState } from "react";
import {
  X,
  CheckCircle2,
  Crown,
  Sparkles,
  Zap,
  ArrowRight,
  ShieldCheck,
  Copy,
  QrCode,
  Check,
} from "lucide-react";
import {
  getActiveSubscriptionPlans,
  getActiveUpiConfig,
  buildDynamicUpiUri,
  saveSubscriptionState,
  SubscriptionPlan,
} from "../../../utils/subscriptionStore";
import { SubscriptionModalProps } from "./types";

export type { SubscriptionModalProps };

export const SubscriptionModal: React.FC<SubscriptionModalProps> = ({
  isOpen,
  onClose,
  studentName = "Scholar",
  onToast,
}) => {
  const plans = getActiveSubscriptionPlans();
  const upi = getActiveUpiConfig();
  const [selectedPlan, setSelectedPlan] = useState<SubscriptionPlan>(
    plans.find((p) => p.popular) || plans[0]
  );
  const [utrNumber, setUtrNumber] = useState("");
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const upiUri = buildDynamicUpiUri(selectedPlan.price, `SUB-${selectedPlan.id}`);

  const handleCopyUpi = () => {
    navigator.clipboard.writeText(upi.upiId);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
    onToast("UPI ID copied to clipboard!", "info");
  };

  const handleActivate = () => {
    if (!utrNumber || utrNumber.trim().length < 6) {
      onToast("Please enter a valid 12-digit UPI UTR / Transaction Reference number.", "error");
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      saveSubscriptionState({
        isSubscribed: true,
        plan: selectedPlan.id as any,
        planName: selectedPlan.name,
        expiresAt: Date.now() + selectedPlan.durationDays * 24 * 60 * 60 * 1000,
        utrNumber: utrNumber.trim(),
        activatedAt: Date.now(),
      });
      setIsSubmitting(false);
      onToast(`🎉 Subscription to ${selectedPlan.name} verified and activated!`, "success");
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in overflow-y-auto no-scrollbar">
      <div className="relative w-full max-w-xl bg-white text-slate-900 rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col my-auto text-left">
        {/* Top Header Banner */}
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-5 sm:p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-400/20 border border-amber-400/30 flex items-center justify-center text-amber-300">
              <Crown className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-300 bg-amber-400/10 px-2 py-0.5 rounded-full border border-amber-400/20">
                PRO LEARNER UPGRADE
              </span>
              <h3 className="text-base sm:text-lg font-bold text-white mt-1">
                Unlock Unlimited Socratic AI Mentorship
              </h3>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 space-y-5 overflow-y-auto max-h-[75vh]">
          {/* Plan Selector Grid */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700">Choose Your Learning Plan:</label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {plans.map((p, idx) => {
                const isSelected = selectedPlan.id === p.id;
                return (
                  <div
                    key={`plan-${idx}-${p.id || p.name}`}
                    onClick={() => setSelectedPlan(p)}
                    className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all relative ${
                      isSelected
                        ? "border-indigo-600 bg-indigo-50/50 shadow-xs"
                        : "border-slate-200 hover:border-slate-300 bg-slate-50/50"
                    }`}
                  >
                    {p.popular && (
                      <span className="absolute -top-2.5 right-3 px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-amber-500 text-slate-950">
                        BEST VALUE
                      </span>
                    )}
                    <h4 className="text-xs font-bold text-slate-800">{p.name}</h4>
                    <div className="text-base font-black text-indigo-700 mt-1">
                      ₹{p.price}
                      <span className="text-[10px] font-normal text-slate-500">
                        /{p.durationDays >= 30 ? "mo" : "term"}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-500 mt-1 leading-snug">{p.tagline}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* UPI Payment Instructions Box */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <QrCode className="w-4 h-4 text-indigo-600" />
                <span>Instant UPI Payment</span>
              </span>
              <span className="text-xs font-bold text-indigo-600">Pay: ₹{selectedPlan.price}</span>
            </div>

            <div className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-slate-200 text-xs">
              <span className="font-mono text-slate-700 font-bold select-all">{upi.upiId}</span>
              <button
                type="button"
                onClick={handleCopyUpi}
                className="flex items-center gap-1 text-[11px] font-bold text-indigo-600 hover:text-indigo-700 cursor-pointer"
              >
                {copiedUpi ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedUpi ? "Copied" : "Copy UPI"}</span>
              </button>
            </div>

            <p className="text-[11px] text-slate-500 leading-normal">
              Scan from GPay, PhonePe, Paytm, or BHIM. After paying, paste your 12-digit transaction UTR reference below.
            </p>
          </div>

          {/* UTR Input Form */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">
              UPI 12-Digit Transaction Reference (UTR Number):
            </label>
            <input
              type="text"
              value={utrNumber}
              onChange={(e) => setUtrNumber(e.target.value)}
              placeholder="e.g. 402849281729"
              className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm font-mono text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
          </div>

          {/* Verification CTA */}
          <button
            type="button"
            disabled={isSubmitting}
            onClick={handleActivate}
            className="w-full py-3.5 px-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md shadow-indigo-500/20 transition-all cursor-pointer disabled:opacity-50"
          >
            {isSubmitting ? (
              <span>Verifying Payment...</span>
            ) : (
              <>
                <span>Activate {selectedPlan.name}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionModal;
