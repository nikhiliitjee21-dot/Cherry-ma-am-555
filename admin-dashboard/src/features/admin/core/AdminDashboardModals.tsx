/**
 * AdminDashboardModals.tsx
 * Admin Core Domain
 */
import React from "react";
import { AdminDashboardModalsProps } from "./types";
import { AdminStudentReportModal } from "../../../components/admin/modals/AdminStudentReportModal";
import { AdminManageSubscriptionModal } from "../../../components/admin/modals/AdminManageSubscriptionModal";
import { FeeReceiptModal } from "../../../components/FeeReceiptModal";
import { AdminReferralDetailModal } from "../../../components/AdminReferralDetailModal";
import { AdminTierLedgerModal } from "../../../components/AdminTierLedgerModal";
import { AdminPayoutApprovalModal } from "../../../components/AdminPayoutApprovalModal";
import { AdminManualOnboardModal } from "../../../components/AdminManualOnboardModal";
import { AdminSuspendStudentModal } from "../../../components/admin/modals/AdminSuspendStudentModal";
import { AdminDirectMessageModal } from "../../../components/admin/modals/AdminDirectMessageModal";
import { AdminRemoteResetConfirmModal } from "../../../components/admin/modals/AdminRemoteResetConfirmModal";
import { AdminBonusGrantModal } from "../../../components/admin/modals/AdminBonusGrantModal";

export const AdminDashboardModals: React.FC<AdminDashboardModalsProps> = ({
  state,
  onSwitchToStudentView,
  onToast,
}) => {
  return (
    <>
      <AdminStudentReportModal
        student={state.students.selectedStudentForModal}
        onClose={() => state.students.setSelectedStudentForModal(null)}
        onOpenSuspendModal={(student) => state.suspension.setSuspendingStudent(student)}
        onOpenDirectMessage={(student) => state.directMessage.handleOpenDirectMessage(student)}
        onOpenRemoteResetModal={(student) => state.remoteReset.setResettingStudent(student)}
        onOpenBonusGrantModal={(student) => state.bonusGrant.setGrantingStudent(student)}
        currentUser={state.currentUser}
        onManageSubscription={(student) => {
          state.students.setSelectedStudentForModal(null);
          state.students.setManagingSubStudent(student);
          if (student.subscriptionStatus === "pending_verification") {
            state.students.setSelectedPlanForApproval(
              student.planId || state.pricing.plans[0]?.id || "semiannual_149"
            );
            state.students.setApprovalNotesInput(`Approved UTR: ${student.utrNumber || "Verified"}`);
          }
        }}
        onSwitchToStudentView={onSwitchToStudentView}
      />

      <AdminManageSubscriptionModal
        student={state.students.managingSubStudent}
        onClose={() => state.students.setManagingSubStudent(null)}
        plans={state.pricing.plans}
        studentSubscriptions={state.students.studentSubscriptions}
        selectedPlanForApproval={state.students.selectedPlanForApproval}
        setSelectedPlanForApproval={state.students.setSelectedPlanForApproval}
        approvalNotesInput={state.students.approvalNotesInput}
        setApprovalNotesInput={state.students.setApprovalNotesInput}
        isProcessingAction={state.students.isProcessingAction}
        copiedUtrId={state.students.copiedUtrId}
        onCopyUtr={state.students.handleCopyUtr}
        onQuickApprove={state.students.handleQuickApprove}
        onExtend={state.students.handleExtend}
        onRevoke={state.students.handleRevoke}
        onOpenReceipt={(sub) => state.students.setReceiptModalSub(sub)}
      />

      <FeeReceiptModal
        isOpen={!!state.students.receiptModalSub}
        onClose={() => state.students.setReceiptModalSub(null)}
        subscription={state.students.receiptModalSub}
        onToast={onToast}
      />

      <AdminReferralDetailModal
        isOpen={!!state.referrals.inspectingReferralStudent}
        onClose={() => state.referrals.setInspectingReferralStudent(null)}
        summary={state.referrals.inspectingReferralStudent}
        onStatusChange={(studentId, newStatus) => {
          state.referrals.handleToggleReferralStatus(studentId, newStatus);
        }}
        onApprovePayout={(rec) => {
          state.referrals.setPayoutModalRecord(rec);
          state.referrals.setPayoutModalMode("approve");
        }}
        onRejectPayout={(rec) => {
          state.referrals.setPayoutModalRecord(rec);
          state.referrals.setPayoutModalMode("reject");
        }}
        onToast={onToast}
        onSwitchToStudentView={onSwitchToStudentView}
      />

      <AdminTierLedgerModal
        isOpen={state.referrals.showTierLedgerModal}
        onClose={() => state.referrals.setShowTierLedgerModal(false)}
        students={state.referrals.referralSummaries}
        onInspectStudent={(s) => state.referrals.setInspectingReferralStudent(s)}
        onToast={onToast}
      />

      <AdminPayoutApprovalModal
        isOpen={!!state.referrals.payoutModalRecord}
        onClose={() => state.referrals.setPayoutModalRecord(null)}
        withdrawal={state.referrals.payoutModalRecord}
        mode={state.referrals.payoutModalMode}
        onApprove={state.referrals.handleApprovePayout}
        onReject={state.referrals.handleRejectPayout}
        onToast={onToast}
      />

      <AdminManualOnboardModal
        isOpen={state.showManualOnboardModal}
        onClose={() => state.setShowManualOnboardModal(false)}
        adminEmail={state.currentUser?.email || "Admin"}
        onSuccess={(name, plan) => {
          state.students.setStudentSubscriptions(state.students.fetchSubscriptionsFromStorage());
          state.students.fetchStudents(false);
          onToast?.(`🎉 ${name} successfully registered with Pro (${plan})!`, "success");
        }}
        onToast={onToast}
      />

      <AdminSuspendStudentModal
        student={state.suspension.suspendingStudent}
        onClose={() => state.suspension.setSuspendingStudent(null)}
        onSuspend={state.suspension.handleSuspend}
        onReactivate={state.suspension.handleReactivate}
      />

      <AdminDirectMessageModal
        student={state.directMessage.messagingStudent}
        onClose={() => state.directMessage.setMessagingStudent(null)}
        onSuccess={(msg) => onToast?.(msg, "success")}
      />

      <AdminRemoteResetConfirmModal
        student={state.remoteReset.resettingStudent}
        onClose={() => state.remoteReset.setResettingStudent(null)}
        onConfirmReset={state.remoteReset.handleConfirmReset}
      />

      <AdminBonusGrantModal
        student={state.bonusGrant.grantingStudent}
        onClose={() => state.bonusGrant.setGrantingStudent(null)}
        currentUser={state.currentUser}
        onSuccess={state.bonusGrant.handleBonusSuccess}
      />
    </>
  );
};




export default AdminDashboardModals;
