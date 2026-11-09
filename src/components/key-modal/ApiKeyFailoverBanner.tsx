import React from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { StoredApiKey } from "../../utils/geminiKeyStorage";

export interface ApiKeyFailoverBannerProps {
  keys: StoredApiKey[];
}

export const ApiKeyFailoverBanner: React.FC<ApiKeyFailoverBannerProps> = ({ keys }) => {
  return (
    <div
      className={`p-3.5 rounded-2xl border flex items-start gap-3 transition-all ${
        keys.length > 0
          ? "bg-emerald-50/80 border-emerald-200 text-emerald-950"
          : "bg-amber-50/80 border-amber-200 text-amber-950"
      }`}
    >
      {keys.length > 0 ? (
        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
      ) : (
        <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
      )}
      <div className="space-y-0.5 flex-1">
        <div className="flex items-center justify-between">
          <span className="font-extrabold text-xs">
            {keys.length > 0
              ? `${keys.length} API Key${keys.length > 1 ? "s" : ""} in Active Pool`
              : "No Custom Keys Configured"}
          </span>
          <span
            className={`text-[9.5px] font-mono font-bold px-2 py-0.5 rounded-full ${
              keys.length > 1
                ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                : keys.length === 1
                ? "bg-indigo-100 text-indigo-800 border border-indigo-200"
                : "bg-amber-100 text-amber-800 border border-amber-200"
            }`}
          >
            {keys.length > 1
              ? "⚡ Predictive Handover Armed"
              : keys.length === 1
              ? "Single Key Active"
              : "Default Mode"}
          </span>
        </div>
        <p className="text-[11px] opacity-90 leading-relaxed">
          {keys.length > 1
            ? "Zero-Interruption Guarantee: Har key ka safe budget 10 requests/min hai. Quota limit hit hone se pehle system standby key par pre-emptively shift kar dega aur purani key 60s cooldown ke baad auto-recover ho jayegi."
            : keys.length === 1
            ? "Aapka primary key active hai. Safe continuous learning ke liye 1-2 backup keys add kar sakte hain."
            : "Google AI Studio se 100% Free Gemini API keys generate karke yahan add karein."}
        </p>
      </div>
    </div>
  );
};
