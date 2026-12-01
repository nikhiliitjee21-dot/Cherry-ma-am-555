/**
 * AdminReferralDetailModal.tsx
 * Admin Referral & Affiliate Payouts Domain (<250 LOC)
 */
import React, { useState, useEffect } from "react";
import {
  StudentReferralSummary,
  WithdrawalRecord,
  loadReferralState,
  toggleStudentReferralStatus,
  getReferralCommissionConfig,
  getPlanReferralTiers,
  ReferralCommissionConfig,
} from "../../../utils/referralStore";
import { AdminWalletAdjustmentModal } from "../../../components/AdminWalletAdjustmentModal";
import { AdminFraudControlModal } from "../../../components/AdminFraudControlModal";
import { AdminReferralDetailHeader } from "../../../components/admin/referralDetail/AdminReferralDetailHeader";
import { AdminReferralControlsBox } from "../../../components/admin/referralDetail/AdminReferralControlsBox";
import { AdminReferralTierSection } from "../../../components/admin/referralDetail/AdminReferralTierSection";
import { AdminReferralNetworkTab } from "../../../components/admin/referralDetail/AdminReferralNetworkTab";
import { AdminReferralActivitiesTab } from "../../../components/admin/referralDetail/AdminReferralActivitiesTab";
import { AdminReferralWithdrawalsTab } from "../../../components/admin/referralDetail/AdminReferralWithdrawalsTab";
import { AdminReferralDetailFooter } from "../../../components/admin/referralDetail/AdminReferralDetailFooter";
import { AdminReferralDetailModalProps } from "./types";

export const AdminReferralDetailModal: React.FC<AdminReferralDetailModalProps> = ({
  isOpen,
  onClose,
  summary,
  onStatusChange,
  onApprovePayout,
  onRejectPayout,
  onToast,
  onSwitchToStudentView,
}) => {
  const [commissionConfig, setCommissionConfig] = useState<ReferralCommissionConfig>(() =>
    getReferralCommissionConfig()
  );
  const [activeTab, setActiveTab] = useState<"network" | "activities" | "withdrawals">("network");
  const [showAdjustmentModal, setShowAdjustmentModal] = useState(false);
  const [showFraudModal, setShowFraudModal] = useState(false);
  const [liveAccount, setLiveAccount] = useState<any>(null);

  // Reload student referral state on open
  useEffect(() => {
    if (isOpen && summary) {
      const state = loadReferralState(summary.studentId, summary.studentName);
      setLiveAccount(state);
      setCommissionConfig(getReferralCommissionConfig());
    }
  }, [isOpen, summary]);

  if (!isOpen || !summary) return null;

  const handleToggleStatus = (newStatus: "active" | "frozen") => {
    toggleStudentReferralStatus(summary.studentId, newStatus);
    if (liveAccount) {
      setLiveAccount({ ...liveAccount, status: newStatus });
    }
    onStatusChange?.(summary.studentId, newStatus);
    onToast?.(`Referral status set to ${newStatus}`, "success");
  };

  const planTiers = getPlanReferralTiers();

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 shadow-2xl flex flex-col animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <AdminReferralDetailHeader
          summary={summary}
          liveAccount={liveAccount}
          onClose={onClose}
          onSwitchToStudentView={onSwitchToStudentView}
        />

        {/* Action Controls & Fraud Box */}
        <AdminReferralControlsBox
          summary={summary}
          liveAccount={liveAccount}
          onToggleStatus={handleToggleStatus}
          onOpenAdjustment={() => setShowAdjustmentModal(true)}
          onOpenFraud={() => setShowFraudModal(true)}
        />

        {/* Tier Info Card */}
        <AdminReferralTierSection
          summary={summary}
          liveAccount={liveAccount}
          planTiers={planTiers}
          onTierUpdated={() => {
            const fresh = loadReferralState(summary.studentId, summary.studentName);
            setLiveAccount(fresh);
          }}
          onToast={onToast}
        />

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-100 px-4 sm:px-6 gap-4 text-xs font-bold">
          <button
            type="button"
            onClick={() => setActiveTab("network")}
            className={`py-3 border-b-2 transition-colors cursor-pointer ${
              activeTab === "network"
                ? "border-[#796AEF] text-[#796AEF]"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            Network Genealogy ({summary.totalTeamMembers})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("activities")}
            className={`py-3 border-b-2 transition-colors cursor-pointer ${
              activeTab === "activities"
                ? "border-[#796AEF] text-[#796AEF]"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            Recent Activities
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("withdrawals")}
            className={`py-3 border-b-2 transition-colors cursor-pointer ${
              activeTab === "withdrawals"
                ? "border-[#796AEF] text-[#796AEF]"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            Withdrawals History
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-4 sm:p-6 space-y-4">
          {activeTab === "network" && (
            <AdminReferralNetworkTab
              summary={summary}
              liveAccount={liveAccount}
              commissionConfig={commissionConfig}
            />
          )}

          {activeTab === "activities" && (
            <AdminReferralActivitiesTab liveAccount={liveAccount} />
          )}

          {activeTab === "withdrawals" && (
            <AdminReferralWithdrawalsTab
              liveAccount={liveAccount}
              onApprovePayout={onApprovePayout}
              onRejectPayout={onRejectPayout}
            />
          )}
        </div>

        {/* Footer */}
        <AdminReferralDetailFooter onClose={onClose} />
      </div>

      {/* Child Modals */}
      {showAdjustmentModal && (
        <AdminWalletAdjustmentModal
          isOpen={showAdjustmentModal}
          onClose={() => setShowAdjustmentModal(false)}
          studentId={summary.studentId}
          studentName={summary.studentName}
          currentBalanceINR={liveAccount?.currentBalanceINR ?? summary.currentBalanceINR}
          onAdjusted={() => {
            const fresh = loadReferralState(summary.studentId, summary.studentName);
            setLiveAccount(fresh);
          }}
          onToast={onToast}
        />
      )}

      {showFraudModal && (
        <AdminFraudControlModal
          isOpen={showFraudModal}
          onClose={() => setShowFraudModal(false)}
          studentId={summary.studentId}
          studentName={summary.studentName}
          onUpdated={() => {
            const fresh = loadReferralState(summary.studentId, summary.studentName);
            setLiveAccount(fresh);
          }}
          onToast={onToast}
        />
      )}
    </div>
  );
};

export default AdminReferralDetailModal;
