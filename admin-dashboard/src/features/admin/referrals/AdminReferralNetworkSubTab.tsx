/**
 * AdminReferralNetworkSubTab.tsx
 * Admin Referral & Affiliate Payouts Domain (<250 LOC)
 */
import React, { useMemo } from "react";
import {
  Users,
  TrendingUp,
  IndianRupee,
  Wallet,
  Search,
  X,
  ShieldAlert,
  Gift,
  Sparkles,
} from "lucide-react";
import { AdminReferralNetworkSubTabProps } from "./types";
import { AdminReferralStudentCard } from "./AdminReferralStudentCard";

export const AdminReferralNetworkSubTab: React.FC<AdminReferralNetworkSubTabProps> = ({
  referralSummaries,
  referralMetrics,
  activeCommissionConfig,
  referralSearchQuery,
  setReferralSearchQuery,
  referralFilter,
  setReferralFilter,
  referralSortBy,
  setReferralSortBy,
  onToggleReferralStatus,
  onInspectStudent,
  onToast,
}) => {
  const filteredReferralSummaries = useMemo(() => {
    const list = Array.isArray(referralSummaries) ? referralSummaries : [];
    let result = [...list];

    if (referralSearchQuery.trim()) {
      const q = referralSearchQuery.toLowerCase().trim();
      result = result.filter(
        (s) =>
          (s?.studentName || "").toLowerCase().includes(q) ||
          (s?.referralCode || "").toLowerCase().includes(q) ||
          (s?.studentEmail && s.studentEmail.toLowerCase().includes(q))
      );
    }

    if (referralFilter === "active") {
      result = result.filter((s) => s?.status === "active");
    } else if (referralFilter === "balance") {
      result = result.filter((s) => (s?.currentBalanceINR || 0) > 0);
    } else if (referralFilter === "withdrawn") {
      result = result.filter((s) => (s?.totalWithdrawnINR || 0) > 0);
    } else if (referralFilter === "flagged") {
      result = result.filter(
        (s) => (s?.fraudFlags && s.fraudFlags.length > 0) || s?.walletFrozen
      );
    }

    result.sort((a, b) => {
      if (referralSortBy === "earnings") {
        return (b?.totalEarningsINR || 0) - (a?.totalEarningsINR || 0);
      }
      if (referralSortBy === "members") {
        return (b?.totalTeamMembers || 0) - (a?.totalTeamMembers || 0);
      }
      if (referralSortBy === "balance") {
        return (b?.currentBalanceINR || 0) - (a?.currentBalanceINR || 0);
      }
      return 0;
    });

    return result;
  }, [referralSummaries, referralSearchQuery, referralFilter, referralSortBy]);

  return (
    <div className="space-y-4">
      {/* 4 Metric Counter Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3">
        <div className="bg-white rounded-2xl p-3.5 border border-slate-200 shadow-2xs space-y-1">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Active Referrers
            </span>
            <div className="w-6.5 h-6.5 rounded-lg bg-indigo-50 text-[#796AEF] flex items-center justify-center">
              <Users className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            {referralMetrics?.activeReferrers ?? referralMetrics?.totalReferrers ?? referralSummaries.length}
          </div>
          <p className="text-[10px] text-slate-600 font-medium">
            Across {referralSummaries.length} enrolled accounts
          </p>
        </div>

        <div className="bg-white rounded-2xl p-3.5 border border-slate-200 shadow-2xs space-y-1">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Total Converted
            </span>
            <div className="w-6.5 h-6.5 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <TrendingUp className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            {referralMetrics?.totalConversions ?? referralMetrics?.totalReferrals ?? 0}
          </div>
          <p className="text-[10px] text-emerald-700 font-medium">
            Students joined via referral link
          </p>
        </div>

        <div className="bg-white rounded-2xl p-3.5 border border-slate-200 shadow-2xs space-y-1">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Commissions Paid
            </span>
            <div className="w-6.5 h-6.5 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
              <IndianRupee className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-black text-purple-700 tracking-tight">
            ₹{(referralMetrics?.totalCommissionsPaidINR ?? referralMetrics?.completedPayoutsINR ?? referralMetrics?.totalCommissionsWithdrawn ?? 0).toLocaleString("en-IN")}
          </div>
          <p className="text-[10px] text-slate-600 font-medium">
            Settled directly via UPI
          </p>
        </div>

        <div className="bg-white rounded-2xl p-3.5 border border-slate-200 shadow-2xs space-y-1">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Pending Wallets
            </span>
            <div className="w-6.5 h-6.5 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <Wallet className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-black text-amber-700 tracking-tight">
            ₹{(referralMetrics?.pendingCommissionsINR ?? referralMetrics?.pendingPayoutsINR ?? referralMetrics?.totalActiveWalletBalance ?? 0).toLocaleString("en-IN")}
          </div>
          <p className="text-[10px] text-amber-800 font-medium">
            Unclaimed in student wallets
          </p>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="bg-white rounded-2xl p-3.5 border border-slate-200 shadow-2xs space-y-2.5">
        <div className="flex flex-col sm:flex-row items-center gap-2">
          <div className="relative flex-1 w-full">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={referralSearchQuery}
              onChange={(e) => setReferralSearchQuery(e.target.value)}
              placeholder="Search by scholar name, referral code, or email..."
              className="w-full pl-8.5 pr-8 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:border-[#796AEF] focus:bg-white transition-all"
            />
            {referralSearchQuery && (
              <button
                type="button"
                onClick={() => setReferralSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <select
              value={referralFilter}
              onChange={(e) => setReferralFilter(e.target.value as any)}
              className="flex-1 sm:flex-initial text-xs font-bold px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:outline-hidden focus:border-[#796AEF] cursor-pointer"
            >
              <option value="all">All Accounts ({referralSummaries.length})</option>
              <option value="active">Active Accounts</option>
              <option value="balance">Has Wallet Balance (&gt; ₹0)</option>
              <option value="withdrawn">Has Completed Withdrawals</option>
              <option value="flagged">Flagged / Frozen Only</option>
            </select>

            <select
              value={referralSortBy}
              onChange={(e) => setReferralSortBy(e.target.value as any)}
              className="flex-1 sm:flex-initial text-xs font-bold px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:outline-hidden focus:border-[#796AEF] cursor-pointer"
            >
              <option value="earnings">Sort: Highest Earnings</option>
              <option value="members">Sort: Most Team Members</option>
              <option value="balance">Sort: Highest Balance</option>
            </select>
          </div>
        </div>
      </div>

      {/* Student Referral Cards List */}
      <div className="space-y-2.5">
        {filteredReferralSummaries.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 border border-slate-200 text-center space-y-2 shadow-2xs">
            <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
              <Search className="w-5 h-5" />
            </div>
            <h4 className="text-xs font-bold text-slate-700">No referral accounts matched</h4>
            <p className="text-[11px] text-slate-500">
              Try adjusting your search query or switching filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setReferralSearchQuery("");
                setReferralFilter("all");
              }}
              className="mt-2 px-3 py-1 bg-indigo-50 text-[#796AEF] rounded-lg text-xs font-bold hover:bg-indigo-100 transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          filteredReferralSummaries.map((summary, sIdx) => (
            <AdminReferralStudentCard
              key={`${summary.studentId || "ref"}_${sIdx}`}
              summary={summary}
              activeCommissionConfig={activeCommissionConfig}
              onToggleReferralStatus={onToggleReferralStatus}
              onInspectStudent={onInspectStudent}
              onToast={onToast}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default AdminReferralNetworkSubTab;
