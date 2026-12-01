import React from "react";
import { Sparkles, Radio, Key, LogOut, Gift } from "lucide-react";
import { useLanguage } from "../../../context/LanguageContext";

export interface ProfileQuickActionCardsProps {
  hasCustomKey: boolean;
  keyCount: number;
  currentUser: any;
  onOpenReferral: () => void;
  onOpenKiaraChat: () => void;
  onOpenKiaraVoice: () => void;
  onOpenApiKeyModal: () => void;
  onSignOut?: () => void;
  onOpenLogoutConfirm: () => void;
}

export const ProfileQuickActionCards: React.FC<ProfileQuickActionCardsProps> = ({
  hasCustomKey,
  keyCount,
  currentUser,
  onOpenReferral,
  onOpenKiaraChat,
  onOpenKiaraVoice,
  onOpenApiKeyModal,
  onSignOut,
  onOpenLogoutConfirm,
}) => {
  const { t } = useLanguage();

  return (
    <>
      {/* Refer & Earn 5-Level Plan Bento Card */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-3.5 sm:p-4 text-left space-y-3 shadow-2xs relative overflow-hidden">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-200/60 text-amber-600 flex items-center justify-center shrink-0 shadow-2xs">
              <Gift className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h4 className="text-xs font-bold text-slate-900 font-sans truncate">
                {t("referAndEarn") || "Refer & Earn"}
              </h4>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block truncate">
                {t("fiveLevelPlan") || "5-Level Income Plan"}
              </span>
            </div>
          </div>
          <span className="shrink-0 px-2 py-0.5 rounded-full bg-[#796AEF]/10 text-[#796AEF] border border-[#796AEF]/20 text-[10px] font-extrabold uppercase tracking-wide">
            Up to 30% + 10%
          </span>
        </div>
        <p className="text-[11.5px] text-slate-500 leading-relaxed font-normal">
          {t("referEarnDesc") || "1st Level Direct: 15%–30% • 5th Level Indirect: up to 10% (Higher with 12M VIP!)"}
        </p>
        <button
          type="button"
          onClick={onOpenReferral}
          className="w-full bg-[#796AEF] hover:bg-[#6857DE] text-white text-xs font-bold py-2.5 px-3 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-xs active:scale-[0.98]"
        >
          <Gift className="w-3.5 h-3.5" />
          <span>{t("openReferHub") || "Open Refer & Earn Hub 🚀"}</span>
        </button>
      </div>

      {/* Kiara AI Student Counselor Bento Card */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-3.5 sm:p-4 text-left space-y-3 shadow-2xs relative overflow-hidden">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#796AEF]/10 border border-[#796AEF]/20 text-[#796AEF] flex items-center justify-center shrink-0 shadow-2xs">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h4 className="text-xs font-bold text-slate-900 font-sans truncate">
                  {t("kiara") || "Kiara AI"}
                </h4>
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/70 text-[9.5px] font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Online
                </span>
              </div>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block truncate">
                {t("counselorCardTitle") || "Mindset & Study Counselor"}
              </span>
            </div>
          </div>
        </div>

        <p className="text-[11.5px] text-slate-500 leading-relaxed font-normal">
          {t("counselorDesc") || "Exam anxiety, revision routine, or mnemonics? Ask Kiara anytime."}
        </p>

        <div className="grid grid-cols-2 gap-2 pt-0.5">
          <button
            type="button"
            onClick={onOpenKiaraChat}
            className="bg-[#796AEF] hover:bg-[#6857DE] text-white text-xs font-bold py-2.5 px-2 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-xs active:scale-[0.98]"
          >
            <Sparkles className="w-3.5 h-3.5 text-white" />
            <span className="truncate">{t("chatFullBtn") || "Chat (Full)"}</span>
          </button>
          <button
            type="button"
            onClick={onOpenKiaraVoice}
            className="bg-slate-50 hover:bg-[#796AEF]/10 text-slate-800 hover:text-[#796AEF] border border-slate-200/80 hover:border-[#796AEF]/30 text-xs font-bold py-2.5 px-2 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-2xs active:scale-[0.98]"
          >
            <Radio className="w-3.5 h-3.5 text-[#796AEF] animate-pulse" />
            <span className="truncate">{t("liveVoiceBtn") || "Live Voice 🎙️"}</span>
          </button>
        </div>
      </div>

      {/* Personal Gemini API Key (BYOK) Bento Card */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-3.5 sm:p-4 text-left space-y-3 shadow-2xs relative overflow-hidden">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-2xs border ${
                hasCustomKey
                  ? "bg-emerald-50 border-emerald-200/80 text-emerald-600"
                  : "bg-[#796AEF]/10 border-[#796AEF]/20 text-[#796AEF]"
              }`}
            >
              <Key className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h4 className="text-xs font-bold text-slate-900 font-sans truncate">
                  {t("apiKeyCardTitle") || "Gemini API Key"}
                </h4>
                <span
                  className={`px-1.5 py-0.5 rounded-full border text-[9.5px] font-sans font-extrabold ${
                    hasCustomKey
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                      : "bg-slate-100 text-slate-600 border-slate-200"
                  }`}
                >
                  {hasCustomKey ? (keyCount > 1 ? `${keyCount} KEYS ACTIVE` : "CONNECTED") : "DEFAULT"}
                </span>
              </div>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block truncate">
                BYOK Multi-Key Pool
              </span>
            </div>
          </div>
        </div>
        <p className="text-[11.5px] text-slate-500 leading-relaxed font-normal">
          {hasCustomKey
            ? keyCount > 1
              ? `${keyCount} Gemini API keys configured with auto-failover protection for zero interruptions.`
              : "Your personal Google AI Studio Key is connected for 1-on-1 AI lectures."
            : (t("apiKeyCardDesc") || "Connect your free Gemini API Key for zero rate limits and high-speed AI lectures.")}
        </p>
        <button
          type="button"
          onClick={onOpenApiKeyModal}
          className={`w-full text-xs font-bold py-2.5 px-3 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-xs active:scale-[0.98] ${
            hasCustomKey
              ? "bg-emerald-600 hover:bg-emerald-700 text-white"
              : "bg-[#796AEF] hover:bg-[#6857DE] text-white"
          }`}
        >
          <Key className="w-3.5 h-3.5" />
          <span>{hasCustomKey ? (t("manageKeyPool") || "Manage Key Pool 🔑") : (t("connectApiKey") || "Connect Gemini API Key (BYOK) 🔑")}</span>
        </button>
      </div>

      {/* Account & Session Management Bento Card */}
      {onSignOut && (
        <div className="bg-white border border-slate-200/90 rounded-2xl p-3.5 sm:p-4 shadow-2xs text-left space-y-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-rose-500/10 border border-rose-200/60 text-rose-600 flex items-center justify-center shrink-0 shadow-2xs">
              <LogOut className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h4 className="text-xs font-bold text-slate-900 font-sans truncate">
                {t("accountSession") || "Account Session"}
              </h4>
              <span className="text-[11px] font-medium text-slate-500 block truncate">
                {currentUser?.email || (currentUser?.isAnonymous ? (t("guestProfile") || "Guest Scholar Session") : (t("verifiedScholar") || "Verified Student"))}
              </span>
            </div>
          </div>
          <p className="text-[11.5px] text-slate-500 leading-relaxed font-normal">
            {t("logoutDesc") || "Switch account or sign out from this device safely. Your learning history and notes remain securely synced."}
          </p>
          <button
            type="button"
            onClick={onOpenLogoutConfirm}
            className="w-full text-xs font-bold py-2.5 px-3 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 shadow-2xs active:scale-[0.98]"
          >
            <LogOut className="w-3.5 h-3.5 text-rose-600" />
            <span>{t("logoutBtn") || "Log Out of Account 🚪"}</span>
          </button>
        </div>
      )}
    </>
  );
};
