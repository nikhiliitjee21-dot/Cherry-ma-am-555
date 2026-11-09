import React from "react";
import { Brain, ShieldCheck, X } from "lucide-react";
import { StudentProfile } from "../../utils/studentProfileStore";
import { SubscriptionState } from "../../utils/subscriptionStore";
import { LearnerTab } from "./types";

interface LearnerProfileHeaderProps {
  profile: StudentProfile;
  subState: SubscriptionState;
  activeParkedCount: number;
  topicHistoryCount: number;
  activeTab: LearnerTab;
  setActiveTab: (tab: LearnerTab) => void;
  onClose: () => void;
  t: Record<string, string>;
}

export const LearnerProfileHeader: React.FC<LearnerProfileHeaderProps> = ({
  profile,
  subState,
  activeParkedCount,
  topicHistoryCount,
  activeTab,
  setActiveTab,
  onClose,
  t,
}) => {
  const tabs: Array<{ id: LearnerTab; label: string; count: number | null }> = [
    { id: "weak_topics", label: `📌 ${t.tabParkedConcepts}`, count: activeParkedCount },
    { id: "subscription", label: subState.isPro ? `👑 ${t.tabProActive}` : `👑 ${t.tabUpiPro}`, count: null },
    { id: "refer_earn", label: `🎁 ${t.tabReferEarn}`, count: null },
    { id: "history", label: `📈 ${t.tabTopicHistory}`, count: topicHistoryCount },
    { id: "privacy", label: `🔒 ${t.tabPrivacy}`, count: null },
    { id: "settings", label: `⚙️ ${t.tabSettings}`, count: null },
  ];

  return (
    <>
      {/* Header */}
      <div className="flex items-center justify-between p-4 sm:p-5 border-b border-slate-100 bg-slate-50/80">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600">
            <Brain className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 font-sans tracking-tight">
                {t.profileHubTitle}
              </h2>
              <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-mono font-bold flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-600" />
                DPDP 2023 Compliant
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium">
              {t.profileHubSubtitle}
            </p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-2 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Quick Stats Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-3 sm:p-4 bg-slate-50/50 border-b border-slate-100 text-center">
        <div className="p-2.5 rounded-xl bg-white border border-slate-200/80 shadow-2xs">
          <span className="text-[11px] font-semibold text-slate-500 block">{t.totalStudyTime}</span>
          <span className="text-base sm:text-lg font-black text-slate-900">{profile.totalStudyMinutes} mins</span>
        </div>
        <div className="p-2.5 rounded-xl bg-white border border-slate-200/80 shadow-2xs">
          <span className="text-[11px] font-semibold text-slate-500 block">{t.sessionsCompleted}</span>
          <span className="text-base sm:text-lg font-black text-indigo-600">{profile.totalSessionsCompleted}</span>
        </div>
        <div className="p-2.5 rounded-xl bg-white border border-slate-200/80 shadow-2xs">
          <span className="text-[11px] font-semibold text-slate-500 block">{t.parkedConcepts}</span>
          <span className="text-base sm:text-lg font-black text-amber-600">{activeParkedCount}</span>
        </div>
        <div className="p-2.5 rounded-xl bg-white border border-slate-200/80 shadow-2xs">
          <span className="text-[11px] font-semibold text-slate-500 block">{t.preferredDialect}</span>
          <span className="text-xs sm:text-sm font-bold text-purple-700 uppercase mt-0.5 block truncate">{profile.preferredLanguage}</span>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-slate-200 bg-slate-50/40 px-4 gap-2 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-3 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeTab === tab.id
                ? "border-indigo-600 text-indigo-600 bg-indigo-50/60 font-black"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <span>{tab.label}</span>
            {tab.id === "subscription" && subState.isPro && (
              <span className="px-1.5 py-0.2 rounded-full bg-emerald-100 text-emerald-800 text-[9px] font-mono font-black">
                PRO
              </span>
            )}
            {tab.count !== null && tab.count > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-amber-100 text-amber-800 border border-amber-200 text-[10px] font-bold">
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>
    </>
  );
};
