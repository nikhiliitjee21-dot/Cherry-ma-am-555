import { useState, useEffect, useMemo, useCallback } from "react";
import {
  getAllStudentReferralSummaries,
  getReferralSystemMetrics,
  StudentReferralSummary,
  toggleStudentReferralStatus,
  getAllWithdrawalRequests,
  approveWithdrawalRequest,
  rejectWithdrawalRequest,
  WithdrawalRecord,
  getReferralCommissionConfig,
  getPlanReferralTiers,
  subscribeToCloudPayoutRequests,
  fetchCloudPayoutRequestsOnce,
} from "../../../utils/referralStore";
import { StudentCRMRecord } from "../types";

interface UseAdminReferralsStateProps {
  mergedStudents: StudentCRMRecord[];
  currentUser: any;
  onToast?: (message: string, type?: "success" | "error" | "info" | "warning") => void;
}

export function useAdminReferralsState({
  mergedStudents,
  currentUser,
  onToast,
}: UseAdminReferralsStateProps) {
  const [referralSearchQuery, setReferralSearchQuery] = useState("");
  const [referralFilter, setReferralFilter] = useState<"all" | "active" | "balance" | "withdrawn">("all");
  const [referralSortBy, setReferralSortBy] = useState<"earnings" | "members" | "balance">("earnings");
  const [inspectingReferralStudent, setInspectingReferralStudent] = useState<StudentReferralSummary | null>(null);
  const [referralUpdateCounter, setReferralUpdateCounter] = useState(0);

  const [referralSubTab, setReferralSubTab] = useState<"network" | "payouts" | "settings">("network");
  const [payoutModalRecord, setPayoutModalRecord] = useState<WithdrawalRecord | null>(null);
  const [payoutModalMode, setPayoutModalMode] = useState<"approve" | "reject">("approve");
  const [showTierLedgerModal, setShowTierLedgerModal] = useState(false);

  useEffect(() => {
    // Initial fetch of cloud payouts
    fetchCloudPayoutRequestsOnce().then(() => setReferralUpdateCounter((c) => c + 1));

    // Real-time listener for cloud payouts
    const unsubCloudPayouts = subscribeToCloudPayoutRequests(() => {
      setReferralUpdateCounter((c) => c + 1);
    });

    const handleRefUpdate = () => setReferralUpdateCounter((c) => c + 1);
    window.addEventListener("cherry_referrals_updated", handleRefUpdate);
    window.addEventListener("cherry_commission_config_updated", handleRefUpdate);
    window.addEventListener("cherry_referral_commission_updated", handleRefUpdate);
    window.addEventListener("cherry_plans_updated", handleRefUpdate);
    return () => {
      unsubCloudPayouts();
      window.removeEventListener("cherry_referrals_updated", handleRefUpdate);
      window.removeEventListener("cherry_commission_config_updated", handleRefUpdate);
      window.removeEventListener("cherry_referral_commission_updated", handleRefUpdate);
      window.removeEventListener("cherry_plans_updated", handleRefUpdate);
    };
  }, []);

  const activeCommissionConfig = useMemo(() => getReferralCommissionConfig(), [referralUpdateCounter]);
  const activeCommissionPlanTiers = useMemo(
    () => getPlanReferralTiers(activeCommissionConfig),
    [activeCommissionConfig]
  );
  const referralSummaries = useMemo(
    () => getAllStudentReferralSummaries(mergedStudents),
    [mergedStudents, referralUpdateCounter]
  );
  const referralMetrics = useMemo(() => getReferralSystemMetrics(referralSummaries), [referralSummaries]);
  const allWithdrawals = useMemo(
    () => getAllWithdrawalRequests(mergedStudents),
    [mergedStudents, referralUpdateCounter]
  );
  const pendingWithdrawalCount = useMemo(
    () => allWithdrawals.filter((w) => w.status === "pending" || w.status === "processing").length,
    [allWithdrawals]
  );

  const handleApprovePayout = (utrNumber: string, notes?: string) => {
    if (!payoutModalRecord) return;
    const notesWithUtr = `UTR: ${utrNumber}${notes ? ` - ${notes}` : ""}`;
    const res = approveWithdrawalRequest(payoutModalRecord.id, notesWithUtr);
    if (res.success) {
      onToast?.(`Approved withdrawal of ₹${payoutModalRecord.amountINR} with UTR: ${utrNumber} ✅`, "success");
      setReferralUpdateCounter((c) => c + 1);
      setPayoutModalRecord(null);
    } else {
      onToast?.(res.message || "Failed to approve withdrawal", "error");
    }
  };

  const handleRejectPayout = (reason: string) => {
    if (!payoutModalRecord) return;
    const res = rejectWithdrawalRequest(payoutModalRecord.id, reason);
    if (res.success) {
      onToast?.(`Rejected withdrawal request. Funds returned to student balance.`, "info");
      setReferralUpdateCounter((c) => c + 1);
      setPayoutModalRecord(null);
    } else {
      onToast?.(res.message || "Failed to reject withdrawal", "error");
    }
  };

  const handleOpenApprovePayoutModal = (record: WithdrawalRecord) => {
    setPayoutModalRecord(record);
    setPayoutModalMode("approve");
  };

  const handleOpenRejectPayoutModal = (record: WithdrawalRecord) => {
    setPayoutModalRecord(record);
    setPayoutModalMode("reject");
  };

  const handleToggleReferralStatus = (studentId: string, status: "active" | "frozen") => {
    toggleStudentReferralStatus(studentId, status);
    onToast?.(`Student referral account is now ${status.toUpperCase()} 🔄`, "info");
    setReferralUpdateCounter((c) => c + 1);
  };

  return {
    referralSearchQuery,
    setReferralSearchQuery,
    referralFilter,
    setReferralFilter,
    referralSortBy,
    setReferralSortBy,
    inspectingReferralStudent,
    setInspectingReferralStudent,
    referralUpdateCounter,
    setReferralUpdateCounter,
    referralSubTab,
    setReferralSubTab,
    payoutModalRecord,
    setPayoutModalRecord,
    payoutModalMode,
    setPayoutModalMode,
    showTierLedgerModal,
    setShowTierLedgerModal,
    activeCommissionConfig,
    activeCommissionPlanTiers,
    referralSummaries,
    referralMetrics,
    allWithdrawals,
    pendingWithdrawalCount,
    handleOpenApprovePayoutModal,
    handleOpenRejectPayoutModal,
    handleApprovePayout,
    handleRejectPayout,
    handleToggleReferralStatus,
  };
}
