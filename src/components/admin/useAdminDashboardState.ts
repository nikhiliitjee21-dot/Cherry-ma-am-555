import React, { useState, useEffect, useCallback } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../../lib/firebase";
import { getAllAdminEmails, addAdminEmail, removeAdminEmail } from "../../utils/adminConfig";
import {
  syncSubscriptionSettingsFromCloud,
  syncStudentSubscriptionsFromCloud,
} from "../../utils/subscriptionStore";
import { AdminTabType } from "./types";
import { useAdminPricingState } from "./hooks/useAdminPricingState";
import { useAdminStudentsState } from "./hooks/useAdminStudentsState";
import { useAdminReferralsState } from "./hooks/useAdminReferralsState";
import { useAdminSuspensionActions } from "./hooks/useAdminSuspensionActions";
import { useAdminDirectMessageActions } from "./hooks/useAdminDirectMessageActions";
import { useAdminRemoteResetActions } from "./hooks/useAdminRemoteResetActions";
import { useAdminBonusGrantActions } from "./hooks/useAdminBonusGrantActions";

interface UseAdminDashboardStateProps {
  initialTab?: AdminTabType;
  studentDetails?: {
    name: string;
    grade: string;
    subject: string;
    board?: string;
    mediumOfLearning?: string;
  };
  onToast?: (message: string, type?: "success" | "error" | "info" | "warning") => void;
  onSwitchToStudentView?: (preset?: any) => void;
}

export function useAdminDashboardState({
  initialTab = "overview",
  studentDetails,
  onToast,
}: UseAdminDashboardStateProps) {
  const [activeTab, setActiveTab] = useState<AdminTabType>(initialTab);
  const [currentUser, setCurrentUser] = useState<any>(auth.currentUser);
  const [adminList, setAdminList] = useState<string[]>([]);
  const [newAdminEmail, setNewAdminEmail] = useState("");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showManualOnboardModal, setShowManualOnboardModal] = useState(false);

  // Cloud Sync Status
  const [isSyncingCloud, setIsSyncingCloud] = useState(false);
  const [cloudSyncStatus, setCloudSyncStatus] = useState<string>("Firestore Real-Time Sync Active");

  useEffect(() => {
    const unsub = auth.onAuthStateChanged((u) => setCurrentUser(u));
    return () => unsub();
  }, []);

  // Pricing State Hook
  const pricingState = useAdminPricingState(onToast);

  // Students & CRM State Hook
  const studentsState = useAdminStudentsState({
    currentUser,
    studentDetails,
    plans: pricingState.plans,
    onToast,
  });

  // Referrals & Payouts State Hook
  const referralsState = useAdminReferralsState({
    mergedStudents: studentsState.mergedStudents,
    currentUser,
    onToast,
  });

  // Suspension Actions Hook
  const suspensionState = useAdminSuspensionActions(
    currentUser,
    onToast,
    () => studentsState.fetchStudents(false)
  );

  // Direct Message Actions Hook
  const directMessageState = useAdminDirectMessageActions(onToast);

  // Remote Reset Actions Hook
  const remoteResetState = useAdminRemoteResetActions(currentUser, onToast);

  // Bonus Pro Grant Actions Hook
  const bonusGrantState = useAdminBonusGrantActions(onToast, () =>
    studentsState.fetchStudents(false)
  );

  const refreshAdmins = useCallback(() => {
    setAdminList(getAllAdminEmails());
  }, []);

  const handleSyncWithCloud = useCallback(async (notify = true) => {
    setIsSyncingCloud(true);
    try {
      const syncedSettings = await syncSubscriptionSettingsFromCloud();
      if (syncedSettings) {
        pricingState.setPlans(syncedSettings.plans);
        pricingState.setUpiConfig(syncedSettings.upiConfig);
        pricingState.setUpiReceiverInput(syncedSettings.upiConfig.receiverUpiId);
        pricingState.setMerchantNameInput(syncedSettings.upiConfig.merchantName);
      }
      const syncedSubs = await syncStudentSubscriptionsFromCloud();
      if (syncedSubs) studentsState.setStudentSubscriptions(syncedSubs);
      await studentsState.fetchStudents(false);
      setCloudSyncStatus("Synced: " + new Date().toLocaleTimeString());
      if (notify) onToast?.("Synchronized plans & subscriptions with Firestore Cloud! ☁️✨", "success");
    } catch (err) {
      console.warn("Cloud sync error:", err);
    } finally {
      setIsSyncingCloud(false);
    }
  }, [pricingState, studentsState, onToast]);

  useEffect(() => {
    refreshAdmins();
    studentsState.fetchStudents(false);
    handleSyncWithCloud(false);
  }, [refreshAdmins, studentsState.fetchStudents, handleSyncWithCloud]);

  const handleAddAdmin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAdminEmail.trim()) return;
    const res = addAdminEmail(newAdminEmail.trim());
    if (res.success) {
      onToast?.(res.message, "success");
      setNewAdminEmail("");
      refreshAdmins();
    } else {
      onToast?.(res.message, "error");
    }
  };

  const handleRemoveAdmin = (email: string) => {
    const res = removeAdminEmail(email);
    if (res.success) {
      onToast?.(res.message, "info");
      refreshAdmins();
    } else {
      onToast?.(res.message, "error");
    }
  };

  const handleManualRefresh = () => {
    setIsRefreshing(true);
    refreshAdmins();
    studentsState.fetchStudents(true);
    setTimeout(() => setIsRefreshing(false), 450);
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      onToast?.("Admin logged out successfully 👋", "info");
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  return {
    activeTab,
    setActiveTab,
    currentUser,
    adminList,
    newAdminEmail,
    setNewAdminEmail,
    isRefreshing,
    showManualOnboardModal,
    setShowManualOnboardModal,
    pricing: {
      ...pricingState,
      isSyncingCloud,
      cloudSyncStatus,
      handleSyncWithCloud,
    },
    students: studentsState,
    referrals: referralsState,
    suspension: suspensionState,
    directMessage: directMessageState,
    remoteReset: remoteResetState,
    bonusGrant: bonusGrantState,
    refreshAdmins,
    handleAddAdmin,
    handleRemoveAdmin,
    handleManualRefresh,
    handleLogout,
  };
}

export type AdminDashboardState = ReturnType<typeof useAdminDashboardState>;
