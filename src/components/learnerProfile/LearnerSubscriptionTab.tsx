import React from "react";
import { Crown, QrCode } from "lucide-react";
import { SubscriptionState, SubscriptionPlan } from "../../utils/subscriptionStore";

interface LearnerSubscriptionTabProps {
  subState: SubscriptionState;
  plans: SubscriptionPlan[];
  onOpenSubModal: () => void;
}

export const LearnerSubscriptionTab: React.FC<LearnerSubscriptionTabProps> = ({
  subState,
  plans,
  onOpenSubModal,
}) => {
  return (
    <div className="space-y-4">
      <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white shadow-md relative overflow-hidden">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-xl bg-amber-400/20 text-amber-300 border border-amber-400/30">
              <Crown className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-extrabold text-sm sm:text-base text-white">
                  {subState.isPro ? "Cherry AI Pro Member" : "Direct Zero-Fee UPI Subscription"}
                </h4>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[9.5px] font-mono font-bold border border-emerald-400/30">
                  {subState.isPro ? "ACTIVE" : "0% FEE"}
                </span>
              </div>
              <p className="text-[11px] text-slate-300 mt-0.5">
                {subState.isPro
                  ? `Active Plan: ${subState.activePlanName || "Pro Master"} (Valid till ${new Date(subState.subscriptionExpires || "").toLocaleDateString()})`
                  : "Pay directly via GPay, PhonePe, Paytm, or BHIM with instant plan activation."}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenSubModal}
            className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-black text-xs shrink-0 flex items-center gap-1.5 shadow-md cursor-pointer transition-transform active:scale-95"
          >
            <Crown className="w-3.5 h-3.5" />
            <span>{subState.isPro ? "Manage Plan" : "Upgrade to Pro"}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {(plans && plans.length > 0 ? plans : []).map((p, idx) => {
          const isPopular = !!p.popular;
          return (
            <div
              key={`${p.id || "plan"}_${idx}`}
              className={`p-3 rounded-xl border relative ${
                isPopular
                  ? "bg-indigo-50/70 border-indigo-200"
                  : "bg-slate-50 border-slate-200"
              }`}
            >
              {isPopular && (
                <span className="absolute top-2 right-2 px-1.5 py-0.2 rounded bg-indigo-600 text-white text-[8.5px] font-black uppercase">
                  Popular
                </span>
              )}
              <span className={`text-[10px] font-mono uppercase block font-bold ${isPopular ? "text-indigo-700" : "text-slate-500"}`}>
                {p.name}
              </span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className={`text-base font-black ${isPopular ? "text-indigo-950" : "text-slate-900"}`}>
                  ₹{p.priceINR}
                </span>
                <span className={`text-[10px] ${isPopular ? "text-indigo-600" : "text-slate-400"}`}>
                  /{p.durationLabel || `${p.durationMonths} mo${p.durationMonths > 1 ? "s" : ""}`}
                </span>
              </div>
              <p className="text-[10px] text-slate-600 mt-1 line-clamp-2">
                {p.tagline || (p.features && p.features[0] ? p.features[0] : "Full 1-on-1 AI Classroom & Smart Handbooks")}
              </p>
            </div>
          );
        })}
      </div>

      <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <QrCode className="w-4 h-4 text-emerald-700" />
          <span className="text-emerald-900 font-medium">
            Supports all UPI Apps (Google Pay, PhonePe, Paytm, BHIM, Cred)
          </span>
        </div>
        <button
          type="button"
          onClick={onOpenSubModal}
          className="text-xs font-bold text-emerald-800 hover:text-emerald-950 underline cursor-pointer"
        >
          Pay via UPI →
        </button>
      </div>
    </div>
  );
};
