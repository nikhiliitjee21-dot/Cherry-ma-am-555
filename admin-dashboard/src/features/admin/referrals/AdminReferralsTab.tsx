/**
 * AdminReferralsTab.tsx
 * Admin Referral & Affiliate Payouts Domain (<200 LOC)
 */
import React from "react";
import { Gift, Crown, RefreshCw, Users, Wallet, SlidersHorizontal } from "lucide-react";
import { AdminReferralsTabProps } from "./types";
import { AdminReferralSettingsSubTab } from "./AdminReferralSettingsSubTab";
import { AdminReferralPayoutsSubTab } from "./AdminReferralPayoutsSubTab";
import { AdminReferralNetworkSubTab } from "./AdminReferralNetworkSubTab";
import { AdminTabErrorBoundary } from "../core/AdminTabErrorBoundary";

export const AdminReferralsTab: React.FC<AdminReferralsTabProps> = ({
  referralSubTab,
  setReferralSubTab,
  referralSummaries,
  referralMetrics,
  allWithdrawals,
  pendingWithdrawalCount,
  activeCommissionConfig,
  activeCommissionPlanTiers,
  referralSearchQuery,
  setReferralSearchQuery,
  referralFilter,
  setReferralFilter,
  referralSortBy,
  setReferralSortBy,
  onOpenTierLedgerModal,
  onTriggerRefresh,
  onApprovePayoutClick,
  onRejectPayoutClick,
  onInspectStudent,
  onToggleReferralStatus,
  onToast,
}) => {
  return (
    <div className="space-y-4">
      {/* Header & Quick Action Banner */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-indigo-50 text-[#796AEF] flex items-center justify-center">
              <Gift className="w-4 h-4" />
            </div>
            <h2 className="text-base sm:text-lg font-black text-slate-900">
              Student Referral & Earning Hub
            </h2>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-800">
              5-Level Engine Active
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1 max-w-xl">
            Track student referral accounts, 5-tier network genealogy, commissions, and live wallet balances in real-time.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenTierLedgerModal}
            className="px-3 py-2 bg-indigo-50 hover:bg-indigo-100 text-[#796AEF] border border-indigo-200 font-bold text-xs rounded-xl transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs"
            title="View detailed breakdown of tier multiplier payouts across all scholars"
          >
            <Crown className="w-3.5 h-3.5 text-amber-500" />
            <span>Tier Ledger</span>
          </button>

          <button
            type="button"
            onClick={onTriggerRefresh}
            className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Sub-Tabs: Scholars & Network vs. UPI Payout Requests Queue vs. Commission Settings */}
      <div className="flex items-center gap-1.5 p-1 bg-slate-200/80 rounded-2xl w-full sm:w-auto flex-wrap">
        <button
          type="button"
          onClick={() => setReferralSubTab("network")}
          className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            referralSubTab === "network" ? "bg-[#796AEF] text-white shadow-xs" : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <Users className="w-3.5 h-3.5" />
          <span>Scholars & Network ({referralSummaries?.length || 0})</span>
        </button>

        <button
          type="button"
          onClick={() => setReferralSubTab("payouts")}
          className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            referralSubTab === "payouts" ? "bg-[#796AEF] text-white shadow-xs" : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <Wallet className="w-3.5 h-3.5" />
          <span>UPI Payout Requests Queue</span>
          {pendingWithdrawalCount > 0 ? (
            <span className="px-2 py-0.5 rounded-full bg-amber-400 text-amber-950 font-black text-[9.5px] animate-pulse shadow-xs font-mono">
              {pendingWithdrawalCount} Pending
            </span>
          ) : (
            <span className="px-1.5 py-0.2 rounded-full bg-slate-100 text-slate-600 font-bold text-[9.5px] font-mono">
              {allWithdrawals?.length || 0}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => setReferralSubTab("settings")}
          className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            referralSubTab === "settings" ? "bg-[#796AEF] text-white shadow-xs" : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span>Commission Rates & Policy</span>
          <span className="px-1.5 py-0.2 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-[9.5px] font-mono">
            {activeCommissionPlanTiers[0]?.totalPercent || 37}% - {activeCommissionPlanTiers[activeCommissionPlanTiers.length - 1]?.totalPercent || 67}% Tiers
          </span>
        </button>
      </div>

      {/* Sub-Views */}
      <AdminTabErrorBoundary
        key={referralSubTab}
        tabName={`Referrals - ${referralSubTab}`}
        onGoToOverview={() => setReferralSubTab("network")}
      >
        {referralSubTab === "settings" && (
          <AdminReferralSettingsSubTab
            activeCommissionConfig={activeCommissionConfig}
            activeCommissionPlanTiers={activeCommissionPlanTiers}
            onToast={onToast}
            onConfigSaved={onTriggerRefresh}
          />
        )}

        {referralSubTab === "payouts" && (
          <AdminReferralPayoutsSubTab
            withdrawals={allWithdrawals}
            referralSummaries={referralSummaries}
            onApproveClick={onApprovePayoutClick}
            onRejectClick={onRejectPayoutClick}
            onInspectStudent={onInspectStudent}
            onToast={onToast}
          />
        )}

        {referralSubTab === "network" && (
          <AdminReferralNetworkSubTab
            referralSummaries={referralSummaries}
            referralMetrics={referralMetrics}
            activeCommissionConfig={activeCommissionConfig}
            referralSearchQuery={referralSearchQuery}
            setReferralSearchQuery={setReferralSearchQuery}
            referralFilter={referralFilter}
            setReferralFilter={setReferralFilter}
            referralSortBy={referralSortBy}
            setReferralSortBy={setReferralSortBy}
            onToggleReferralStatus={onToggleReferralStatus}
            onInspectStudent={onInspectStudent}
            onToast={onToast}
          />
        )}
      </AdminTabErrorBoundary>
    </div>
  );
};

export default AdminReferralsTab;
