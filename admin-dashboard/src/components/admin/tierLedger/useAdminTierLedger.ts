import { useState, useEffect, useMemo } from "react";
import {
  StudentReferralSummary,
  ReferralAccountState,
  loadReferralState,
  getReferralCommissionConfig,
  getPlanReferralTiers,
  ReferralCommissionConfig,
} from "../../../utils/referralStore";
import { CommissionLedgerEntry } from "./types";

export function useAdminTierLedger(
  students: StudentReferralSummary[],
  initialTierDuration: number | string = "all",
  onToast?: (message: string, type?: "success" | "error" | "info") => void
) {
  const [selectedTierDuration, setSelectedTierDuration] = useState<number | "all">(
    initialTierDuration === "all"
      ? "all"
      : typeof initialTierDuration === "number"
      ? initialTierDuration
      : "all"
  );
  const [selectedLevelFilter, setSelectedLevelFilter] = useState<"all" | "1" | "5">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [commissionConfig, setCommissionConfig] = useState<ReferralCommissionConfig>(() =>
    getReferralCommissionConfig()
  );

  // Sync with live commission config changes
  useEffect(() => {
    const handleConfigUpdate = (e: any) => {
      if (e?.detail) {
        setCommissionConfig(e.detail);
      } else {
        setCommissionConfig(getReferralCommissionConfig());
      }
    };
    window.addEventListener("cherry_commission_config_updated", handleConfigUpdate);
    window.addEventListener("cherry_referral_commission_updated", handleConfigUpdate);
    window.addEventListener("cherry_plans_updated", handleConfigUpdate);
    return () => {
      window.removeEventListener("cherry_commission_config_updated", handleConfigUpdate);
      window.removeEventListener("cherry_referral_commission_updated", handleConfigUpdate);
      window.removeEventListener("cherry_plans_updated", handleConfigUpdate);
    };
  }, []);

  const activePlanTiers = useMemo(
    () => getPlanReferralTiers(commissionConfig),
    [commissionConfig]
  );

  // Aggregate all commission activities across all students
  const allLedgerEntries: CommissionLedgerEntry[] = useMemo(() => {
    const entries: CommissionLedgerEntry[] = [];

    students.forEach((s) => {
      const acct: ReferralAccountState = loadReferralState(s.studentName, s.studentId);
      const studentTierMonths = acct.planTierMonths || 1;

      (acct.activities || []).forEach((act) => {
        const matchedTier = activePlanTiers.find((t) => t.durationMonths === studentTierMonths);
        const tierLabel = act.tierLabel || (matchedTier ? matchedTier.label : "Monthly Pass");

        entries.push({
          id: act.id,
          studentId: s.studentId,
          studentName: s.studentName,
          studentGrade: s.grade,
          activityName: act.name,
          level: act.level,
          amount: act.amount,
          date: act.date,
          status: act.status,
          planName:
            act.planName ||
            (act.level === 1 ? "Classroom Direct Invite" : "Team Network Milestone"),
          planPriceINR: act.planPriceINR,
          appliedPercent:
            act.appliedPercent ||
            (act.level === 1 ? matchedTier?.level1Percent : matchedTier?.level5Percent),
          tierLabel,
        });
      });
    });

    return entries;
  }, [students, activePlanTiers]);

  // Filter entries
  const filteredEntries = useMemo(() => {
    return allLedgerEntries.filter((entry) => {
      if (selectedTierDuration !== "all") {
        const expectedTier = activePlanTiers.find((t) => t.durationMonths === selectedTierDuration);
        if (expectedTier && !entry.tierLabel?.toLowerCase().includes(expectedTier.label.toLowerCase())) {
          return false;
        }
      }

      if (selectedLevelFilter === "1" && entry.level !== 1) return false;
      if (selectedLevelFilter === "5" && entry.level !== 5) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesStudent = entry.studentName.toLowerCase().includes(q);
        const matchesActivity = entry.activityName.toLowerCase().includes(q);
        const matchesPlan = entry.planName?.toLowerCase().includes(q);
        const matchesTier = entry.tierLabel?.toLowerCase().includes(q);
        if (!matchesStudent && !matchesActivity && !matchesPlan && !matchesTier) return false;
      }

      return true;
    });
  }, [allLedgerEntries, selectedTierDuration, selectedLevelFilter, searchQuery, activePlanTiers]);

  // Aggregate stats for filtered entries
  const totalCommissionVolume = useMemo(() => {
    return filteredEntries.reduce((sum, e) => sum + (e.amount > 0 ? e.amount : 0), 0);
  }, [filteredEntries]);

  // Aggregate student distribution, multipliers, pending payouts and earnings per tier
  const tierBreakdown = useMemo(() => {
    return activePlanTiers.map((tier) => {
      const tierStudents = students.filter((s) => {
        const acct = loadReferralState(s.studentName, s.studentId);
        const months = acct.planTierMonths || 1;
        return months === tier.durationMonths;
      });

      const tierEntries = allLedgerEntries.filter((e) =>
        e.tierLabel?.toLowerCase().includes(tier.label.toLowerCase())
      );

      const totalEarnings = tierEntries.reduce((sum, e) => sum + (e.amount > 0 ? e.amount : 0), 0);
      const pendingPayouts = tierStudents.reduce(
        (sum, s) => sum + (s.pendingWithdrawalsAmount || 0),
        0
      );

      return {
        tier,
        studentCount: tierStudents.length,
        totalEarnings,
        pendingPayouts,
        level1Count: tierEntries.filter((e) => e.level === 1).length,
        level5Count: tierEntries.filter((e) => e.level === 5).length,
      };
    });
  }, [students, allLedgerEntries, activePlanTiers]);

  // Pending payouts for current selected filter
  const currentPendingPayouts = useMemo(() => {
    if (selectedTierDuration === "all") {
      return students.reduce((sum, s) => sum + (s.pendingWithdrawalsAmount || 0), 0);
    }
    const match = tierBreakdown.find((tb) => tb.tier.durationMonths === selectedTierDuration);
    return match ? match.pendingPayouts : 0;
  }, [selectedTierDuration, students, tierBreakdown]);

  const currentStudentCount = useMemo(() => {
    if (selectedTierDuration === "all") return students.length;
    const match = tierBreakdown.find((tb) => tb.tier.durationMonths === selectedTierDuration);
    return match ? match.studentCount : 0;
  }, [selectedTierDuration, students, tierBreakdown]);

  const handleExportCSV = () => {
    if (filteredEntries.length === 0) {
      onToast?.("No ledger rows to export.", "info");
      return;
    }

    const headers = [
      "Activity ID",
      "Scholar Name",
      "Grade",
      "Event",
      "Level",
      "Tier",
      "Commission %",
      "Payout Amount (INR)",
      "Date",
      "Status",
    ];
    const rows = filteredEntries.map((e) => [
      e.id,
      `"${e.studentName}"`,
      `"${e.studentGrade || ""}"`,
      `"${e.activityName.replace(/"/g, '""')}"`,
      `L${e.level}`,
      `"${e.tierLabel || ""}"`,
      e.appliedPercent ? `${e.appliedPercent}%` : "Standard",
      e.amount,
      `"${e.date}"`,
      e.status,
    ]);

    const csvContent = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `cherry_commission_ledger_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    onToast?.("Commission ledger exported successfully to CSV! 📊", "success");
  };

  return {
    selectedTierDuration,
    setSelectedTierDuration,
    selectedLevelFilter,
    setSelectedLevelFilter,
    searchQuery,
    setSearchQuery,
    activePlanTiers,
    allLedgerEntries,
    filteredEntries,
    totalCommissionVolume,
    tierBreakdown,
    currentPendingPayouts,
    currentStudentCount,
    handleExportCSV,
  };
}
