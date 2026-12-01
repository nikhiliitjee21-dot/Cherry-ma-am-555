import { useState, useEffect } from "react";
import { getTranslations } from "../../utils/i18n";
import { 
  loadStudentProfile, 
  saveStudentProfile, 
  resolveParkedConcept, 
  StudentProfile 
} from "../../utils/studentProfileStore";
import { hasCustomGeminiApiKey } from "../../utils/geminiKeyStorage";
import { 
  loadSubscriptionState, 
  SubscriptionState, 
  getActiveSubscriptionPlans, 
  SubscriptionPlan 
} from "../../utils/subscriptionStore";
import { LearnerTab } from "./types";

export function useLearnerProfileModal(
  isOpen: boolean,
  onToast?: (msg: string, type?: "info" | "success" | "warning" | "error" | any) => void
) {
  const [profile, setProfile] = useState<StudentProfile>(loadStudentProfile());
  const [subState, setSubState] = useState<SubscriptionState>(loadSubscriptionState());
  const [plans, setPlans] = useState<SubscriptionPlan[]>(() => getActiveSubscriptionPlans());
  const [activeTab, setActiveTab] = useState<LearnerTab>("weak_topics");
  const [showApiKeyModal, setShowApiKeyModal] = useState(false);
  const [showSubModal, setShowSubModal] = useState(false);
  const [hasCustomKey, setHasCustomKey] = useState(hasCustomGeminiApiKey());

  const t = getTranslations(profile.preferredLanguage);

  useEffect(() => {
    const handleSubUpdated = (e: any) => {
      setSubState(e.detail || loadSubscriptionState());
    };
    const handlePlansUpdated = (e: any) => {
      setPlans(e.detail || getActiveSubscriptionPlans());
    };
    window.addEventListener("cherry_subscription_updated", handleSubUpdated);
    window.addEventListener("cherry_plans_updated", handlePlansUpdated);
    return () => {
      window.removeEventListener("cherry_subscription_updated", handleSubUpdated);
      window.removeEventListener("cherry_plans_updated", handlePlansUpdated);
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      setProfile(loadStudentProfile());
      setSubState(loadSubscriptionState());
      setPlans(getActiveSubscriptionPlans());
      setHasCustomKey(hasCustomGeminiApiKey());
    }
  }, [isOpen]);

  const handleResolve = (id: string) => {
    resolveParkedConcept(id);
    const updated = loadStudentProfile();
    setProfile(updated);
    if (onToast) onToast("Concept marked as resolved and mastered! 🎉", "success");
  };

  const handleSaveSettings = (updates: Partial<StudentProfile>) => {
    const updated = { ...profile, ...updates };
    saveStudentProfile(updated);
    setProfile(updated);
    if (onToast) onToast("Learner profile preferences updated! 💾", "success");
  };

  const handleClearMemory = () => {
    if (window.confirm("Are you sure you want to clear your saved local profile memory? This cannot be undone.")) {
      localStorage.removeItem("cherry_ai_student_profile_v1");
      const reset = loadStudentProfile();
      setProfile(reset);
      if (onToast) onToast("Local profile memory cleared.", "info");
    }
  };

  const activeParked = profile.parkedConcepts.filter((c) => !c.resolved);
  const resolvedParked = profile.parkedConcepts.filter((c) => c.resolved);

  return {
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
  };
}
