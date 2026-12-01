/**
 * LearnerProfileModal.tsx
 * Student Profile, Account & Revision Feature Domain
 */
import React from "react";
import { LearnerProfileModalProps } from "../../../components/learnerProfile/types";
import { useLearnerProfileModal } from "../../../components/learnerProfile/useLearnerProfileModal";
import { LearnerProfileHeader } from "../../../components/learnerProfile/LearnerProfileHeader";
import { LearnerWeakTopicsTab } from "../../../components/learnerProfile/LearnerWeakTopicsTab";
import { LearnerSubscriptionTab } from "../../../components/learnerProfile/LearnerSubscriptionTab";
import { LearnerTopicHistoryTab } from "../../../components/learnerProfile/LearnerTopicHistoryTab";
import { LearnerPrivacyTab } from "../../../components/learnerProfile/LearnerPrivacyTab";
import { LearnerSettingsTab } from "../../../components/learnerProfile/LearnerSettingsTab";
import { ReferAndEarnHub } from "./ReferAndEarnHub";
import { GeminiApiKeyModal } from "../../../components/GeminiApiKeyModal";
import { SubscriptionModal } from "./SubscriptionModal";
import { hasCustomGeminiApiKey } from "../../../utils/geminiKeyStorage";
import { loadSubscriptionState } from "../../../utils/subscriptionStore";

export type { LearnerProfileModalProps };

export const LearnerProfileModal: React.FC<LearnerProfileModalProps> = ({
  isOpen,
  onClose,
  onToast,
  onSignOut,
}) => {
  const {
    profile,
    setProfile,
    subState,
    setSubState,
    plans,
    activeTab,
    setActiveTab,
    showApiKeyModal,
    setShowApiKeyModal,
    showSubModal,
    setShowSubModal,
    hasCustomKey,
    setHasCustomKey,
    t,
    handleResolve,
    handleSaveSettings,
    handleClearMemory,
    activeParked,
    resolvedParked,
  } = useLearnerProfileModal(isOpen, onToast);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-3xl bg-white text-slate-800 rounded-2xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header & Quick Stats */}
        <LearnerProfileHeader
          profile={profile}
          subState={subState}
          activeParkedCount={activeParked.length}
          topicHistoryCount={profile.topicHistory.length}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onClose={onClose}
          t={t}
        />

        {/* Tab Content Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 text-left">
          {activeTab === "weak" && (
            <LearnerWeakTopicsTab
              activeParked={activeParked}
              resolvedParked={resolvedParked}
              onResolve={handleResolve}
              t={t}
            />
          )}

          {activeTab === "subscription" && (
            <LearnerSubscriptionTab
              subState={subState}
              plans={plans}
              onOpenUpgrade={() => setShowSubModal(true)}
              t={t}
            />
          )}

          {activeTab === "referral" && (
            <div className="py-2">
              <ReferAndEarnHub
                studentName={profile.studentName}
                onToast={onToast}
                onOpenSubscriptionPlans={() => setShowSubModal(true)}
              />
            </div>
          )}

          {activeTab === "history" && (
            <LearnerTopicHistoryTab topicHistory={profile.topicHistory} t={t} />
          )}

          {activeTab === "privacy" && (
            <LearnerPrivacyTab
              privacyConfig={profile.privacyConfig}
              setPrivacyConfig={(cfg) =>
                setProfile((prev) => ({ ...prev, privacyConfig: cfg }))
              }
              onClearMemory={handleClearMemory}
              t={t}
            />
          )}

          {activeTab === "settings" && (
            <LearnerSettingsTab
              profile={profile}
              setProfile={setProfile}
              hasCustomKey={hasCustomKey}
              onOpenApiKeyModal={() => setShowApiKeyModal(true)}
              onSave={handleSaveSettings}
              onSignOut={onSignOut}
              t={t}
            />
          )}
        </div>
      </div>

      {/* Internal Modals */}
      <GeminiApiKeyModal
        isOpen={showApiKeyModal}
        onClose={() => {
          setShowApiKeyModal(false);
          setHasCustomKey(hasCustomGeminiApiKey());
        }}
        onToast={onToast}
      />

      <SubscriptionModal
        isOpen={showSubModal}
        onClose={() => {
          setShowSubModal(false);
          setSubState(loadSubscriptionState());
        }}
        studentName={profile.studentName}
        onToast={onToast}
      />
    </div>
  );
};

export default LearnerProfileModal;
