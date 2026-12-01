/**
 * AdminReferralPayoutsSubTab.tsx
 * Admin Referral & Affiliate Payouts Domain
 */
import React from "react";
import { AdminPayoutRequestsQueue } from "../../../components/AdminPayoutRequestsQueue";
import { AdminReferralPayoutsSubTabProps } from "./types";

export const AdminReferralPayoutsSubTab: React.FC<AdminReferralPayoutsSubTabProps> = ({
  withdrawals,
  referralSummaries,
  onApproveClick,
  onRejectClick,
  onInspectStudent,
  onToast,
}) => {
  return (
    <AdminPayoutRequestsQueue
      withdrawals={withdrawals}
      onApproveClick={onApproveClick}
      onRejectClick={onRejectClick}
      onInspectStudent={(studentId) => {
        const found = referralSummaries.find((s) => s.studentId === studentId);
        if (found) onInspectStudent(found);
      }}
      onToast={onToast}
    />
  );
};

export default AdminReferralPayoutsSubTab;
