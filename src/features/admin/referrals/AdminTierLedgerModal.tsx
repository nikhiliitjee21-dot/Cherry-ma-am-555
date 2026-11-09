/**
 * AdminTierLedgerModal.tsx
 * Admin Referral & Affiliate Payouts Domain (<150 LOC)
 */
import React from "react";
import { X, Crown } from "lucide-react";
import { StudentReferralSummary } from "../../../utils/referralStore";
import { CommissionLedgerEntry } from "../../../components/admin/tierLedger/types";
import { useAdminTierLedger } from "../../../components/admin/tierLedger/useAdminTierLedger";
import { AdminTierMetricsAndBreakdown } from "../../../components/admin/tierLedger/AdminTierMetricsAndBreakdown";
import { AdminTierLedgerList } from "../../../components/admin/tierLedger/AdminTierLedgerList";
import { AdminTierLedgerModalProps } from "./types";

export type { CommissionLedgerEntry };

export const AdminTierLedgerModal: React.FC<AdminTierLedgerModalProps> = ({
  isOpen,
  onClose,
  students,
  initialTierDuration = "all",
  onInspectStudent,
  onToast,
}) => {
  const {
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
  } = useAdminTierLedger(students, initialTierDuration, onToast);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between bg-white z-10 sticky top-0">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600 shadow-2xs">
              <Crown className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-black text-slate-900 leading-tight">
                  Tier Multipliers & Commission Ledger
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-100 text-amber-800">
                  Audit View
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Real-time breakdown of plan tier multipliers & Level 1 / Level 5 commission splits
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-4">
          <AdminTierMetricsAndBreakdown
            totalCommissionVolume={totalCommissionVolume}
            currentPendingPayouts={currentPendingPayouts}
            currentStudentCount={currentStudentCount}
            tierBreakdown={tierBreakdown}
            selectedTierDuration={selectedTierDuration}
            setSelectedTierDuration={setSelectedTierDuration}
            activePlanTiers={activePlanTiers}
          />

          <AdminTierLedgerList
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedLevelFilter={selectedLevelFilter}
            setSelectedLevelFilter={setSelectedLevelFilter}
            filteredEntries={filteredEntries}
            allLedgerEntriesCount={allLedgerEntries.length}
            handleExportCSV={handleExportCSV}
            onInspectStudent={(studentId) => {
              const matched = students.find((s) => s.studentId === studentId);
              if (matched && onInspectStudent) {
                onInspectStudent(matched);
                onClose();
              }
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default AdminTierLedgerModal;
