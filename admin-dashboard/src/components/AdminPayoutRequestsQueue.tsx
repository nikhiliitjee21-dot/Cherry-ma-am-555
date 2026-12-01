import React, { useState, useMemo } from "react";
import { Wallet } from "lucide-react";
import { WithdrawalRecord } from "../utils/referralStore";
import { AdminPayoutQueueStats, PayoutStatsData } from "./admin/payouts/AdminPayoutQueueStats";
import { AdminPayoutQueueToolbar } from "./admin/payouts/AdminPayoutQueueToolbar";
import { AdminPayoutQueueItem } from "./admin/payouts/AdminPayoutQueueItem";

interface AdminPayoutRequestsQueueProps {
  withdrawals: WithdrawalRecord[];
  onApproveClick: (record: WithdrawalRecord) => void;
  onRejectClick: (record: WithdrawalRecord) => void;
  onInspectStudent?: (studentId: string) => void;
  onToast?: (message: string, type?: "success" | "info" | "error") => void;
}

export const AdminPayoutRequestsQueue: React.FC<AdminPayoutRequestsQueueProps> = ({
  withdrawals,
  onApproveClick,
  onRejectClick,
  onInspectStudent,
  onToast,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "pending" | "successful" | "rejected">("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Aggregated quick stats
  const stats = useMemo<PayoutStatsData>(() => {
    let pendingCount = 0;
    let pendingAmount = 0;
    let paidCount = 0;
    let paidAmount = 0;
    let rejectedCount = 0;
    let rejectedAmount = 0;

    const list = Array.isArray(withdrawals) ? withdrawals : [];
    for (const w of list) {
      if (!w) continue;
      const amt = Number(w.amount ?? w.amountINR ?? 0) || 0;
      if (w.status === "pending" || w.status === "processing") {
        pendingCount += 1;
        pendingAmount += amt;
      } else if (w.status === "successful") {
        paidCount += 1;
        paidAmount += amt;
      } else if (w.status === "rejected") {
        rejectedCount += 1;
        rejectedAmount += amt;
      }
    }

    return {
      pendingCount,
      pendingAmount,
      paidCount,
      paidAmount,
      rejectedCount,
      rejectedAmount,
      totalCount: list.length,
    };
  }, [withdrawals]);

  // Filtered withdrawal list
  const filteredWithdrawals = useMemo(() => {
    const list = Array.isArray(withdrawals) ? withdrawals : [];
    return list.filter((w) => {
      if (!w) return false;
      // Status filter
      if (statusFilter === "pending" && w.status !== "pending" && w.status !== "processing") {
        return false;
      }
      if (statusFilter === "successful" && w.status !== "successful") {
        return false;
      }
      if (statusFilter === "rejected" && w.status !== "rejected") {
        return false;
      }

      // Search filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchName = (w.studentName || "").toLowerCase().includes(q);
        const matchUpi = (w.upiId || "").toLowerCase().includes(q);
        const matchRef = (w.referenceId || "").toLowerCase().includes(q);
        const matchUtr = (w.utrNumber || "").toLowerCase().includes(q);
        const matchEmail = (w.studentEmail || "").toLowerCase().includes(q);
        return matchName || matchUpi || matchRef || matchUtr || matchEmail;
      }

      return true;
    });
  }, [withdrawals, statusFilter, searchQuery]);

  const handleCopy = (text: string, id: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    onToast?.(`Copied ${label}: ${text} 📋`, "info");
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleExportCsv = () => {
    if (filteredWithdrawals.length === 0) {
      onToast?.("No payout records to export.", "info");
      return;
    }

    const headers = [
      "Request ID",
      "Date",
      "Student Name",
      "Student Email",
      "Grade",
      "UPI ID",
      "Amount (INR)",
      "Status",
      "UTR / Reference Number",
      "Rejection Reason",
      "Processed At",
    ];

    const rows = filteredWithdrawals.map((w) => [
      `"${w.referenceId}"`,
      `"${w.date}"`,
      `"${w.studentName || "Scholar"}"`,
      `"${w.studentEmail || ""}"`,
      `"${w.grade || ""}"`,
      `"${w.upiId}"`,
      w.amount,
      `"${w.status}"`,
      `"${w.utrNumber || ""}"`,
      `"${w.rejectionReason || ""}"`,
      `"${w.processedAt || ""}"`,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Cherry_AI_Payouts_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    onToast?.("Exported payouts CSV successfully! 📊", "success");
  };

  return (
    <div className="space-y-3.5">
      {/* 3 Quick Action / Status KPI Cards */}
      <AdminPayoutQueueStats
        stats={stats}
        statusFilter={statusFilter}
        onSelectFilter={setStatusFilter}
      />

      {/* Filter and Search Bar */}
      <AdminPayoutQueueToolbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        statusFilter={statusFilter}
        onSelectFilter={setStatusFilter}
        stats={stats}
        onExportCsv={handleExportCsv}
      />

      {/* Payout Queue List */}
      <div className="space-y-2.5">
        {filteredWithdrawals.length === 0 ? (
          <div className="p-8 text-center bg-white rounded-2xl border border-slate-200 shadow-xs space-y-2">
            <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-400 mx-auto flex items-center justify-center">
              <Wallet className="w-5 h-5" />
            </div>
            <p className="text-xs font-bold text-slate-700">No withdrawal records match your filter.</p>
            <p className="text-[11px] text-slate-400">
              When students request UPI payouts in their Refer &amp; Earn wallet, they appear here for verification.
            </p>
          </div>
        ) : (
          filteredWithdrawals.map((w, wIdx) => (
            <AdminPayoutQueueItem
              key={`payout-${wIdx}-${w.id || wIdx}`}
              withdrawal={w}
              copiedId={copiedId}
              onCopy={handleCopy}
              onApproveClick={onApproveClick}
              onRejectClick={onRejectClick}
              onInspectStudent={onInspectStudent}
            />
          ))
        )}
      </div>
    </div>
  );
};
