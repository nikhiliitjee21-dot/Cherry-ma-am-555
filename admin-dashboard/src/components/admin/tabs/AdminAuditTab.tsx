import React from "react";
import {
  Receipt,
  Cloud,
  Download,
  IndianRupee,
  CheckCircle2,
  Clock,
  AlertCircle,
  Users,
  TrendingUp,
  FileText,
} from "lucide-react";
import { StudentCRMRecord } from "../types";
import { StudentSubscriptionRecord } from "../../../utils/subscriptionStore";
import { AdminAuditLedgerItem } from "./audit/AdminAuditLedgerItem";

interface AdminAuditTabProps {
  totalVerifiedRevenue: number;
  pendingRevenue: number;
  activeProCount: number;
  mergedStudents: StudentCRMRecord[];
  averageOrderValue: number;
  pendingUtrCount: number;
  isSyncingCloud: boolean;
  cloudSyncStatus: string;
  studentSubscriptions: StudentSubscriptionRecord[];
  onSyncWithCloud: (showNotification?: boolean) => void;
  onExportAudit: () => void;
  onCopyUtr: (utr: string) => void;
  onOpenReceipt: (sub: StudentSubscriptionRecord) => void;
  onQuickApprove: (student: StudentCRMRecord) => void;
}

export const AdminAuditTab: React.FC<AdminAuditTabProps> = ({
  totalVerifiedRevenue,
  pendingRevenue,
  activeProCount,
  mergedStudents,
  averageOrderValue,
  pendingUtrCount,
  isSyncingCloud,
  cloudSyncStatus,
  studentSubscriptions,
  onSyncWithCloud,
  onExportAudit,
  onCopyUtr,
  onOpenReceipt,
  onQuickApprove,
}) => {
  return (
    <div className="space-y-4">
      {/* 1. Header & Actions */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-[#796AEF] flex items-center justify-center shrink-0 mt-0.5">
              <Receipt className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 leading-tight">
                Financial Ledger & Cloud Audit
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Track verified fee collections, student UTR reconciliation, and print official digital fee receipts.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
            <button
              type="button"
              onClick={() => onSyncWithCloud(true)}
              disabled={isSyncingCloud}
              className="h-9 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Force synchronize subscriptions and pricing with Firestore Cloud"
            >
              <Cloud className={`w-3.5 h-3.5 ${isSyncingCloud ? "animate-spin text-[#796AEF]" : "text-indigo-600"}`} />
              <span>{isSyncingCloud ? "Syncing..." : "Sync Cloud"}</span>
            </button>

            <button
              type="button"
              onClick={onExportAudit}
              className="h-9 px-4 rounded-xl bg-[#796AEF] hover:bg-indigo-700 active:scale-95 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        {/* Cloud Sync Status Banner */}
        <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200/80 flex items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-semibold text-slate-700">Firestore Real-Time Persistence</span>
            <span className="text-[11px] text-slate-400">• {cloudSyncStatus}</span>
          </div>
          <span className="text-[10px] font-mono text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200">
            Collection: /studentSubscriptions
          </span>
        </div>
      </div>

      {/* 2. Key Financial KPIs Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="p-3.5 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-500">Cleared Revenue</span>
            <span className="p-1 rounded-md bg-emerald-50 text-emerald-600">
              <IndianRupee className="w-3.5 h-3.5" />
            </span>
          </div>
          <div className="text-xl font-black text-slate-900 tracking-tight">
            ₹{(totalVerifiedRevenue ?? 0).toLocaleString("en-IN")}
          </div>
          <span className="text-[10px] text-emerald-600 font-semibold flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" />
            <span>{activeProCount || 0} active paid subscriptions</span>
          </span>
        </div>

        <div className="p-3.5 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-500">Pending Review</span>
            <span className="p-1 rounded-md bg-amber-50 text-amber-600">
              <Clock className="w-3.5 h-3.5" />
            </span>
          </div>
          <div className="text-xl font-black text-amber-700 tracking-tight">
            ₹{(pendingRevenue ?? 0).toLocaleString("en-IN")}
          </div>
          <span className="text-[10px] text-amber-600 font-semibold flex items-center gap-1">
            <AlertCircle className="w-3 h-3" />
            <span>{pendingUtrCount || 0} student UTR(s) waiting</span>
          </span>
        </div>

        <div className="p-3.5 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-500">Pro Conversion</span>
            <span className="p-1 rounded-md bg-indigo-50 text-indigo-600">
              <Users className="w-3.5 h-3.5" />
            </span>
          </div>
          <div className="text-xl font-black text-slate-900 tracking-tight">
            {activeProCount || 0} <span className="text-xs font-normal text-slate-400">/ {mergedStudents?.length || 0}</span>
          </div>
          <span className="text-[10px] text-indigo-600 font-semibold">
            {Math.round(((activeProCount || 0) / (mergedStudents?.length || 1)) * 100)}% paid adoption
          </span>
        </div>

        <div className="p-3.5 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-500">Avg. Order Value</span>
            <span className="p-1 rounded-md bg-purple-50 text-purple-600">
              <TrendingUp className="w-3.5 h-3.5" />
            </span>
          </div>
          <div className="text-xl font-black text-slate-900 tracking-tight">
            ₹{(averageOrderValue ?? 0).toLocaleString("en-IN")}
          </div>
          <span className="text-[10px] text-slate-400 font-semibold">
            Per paid enrollment
          </span>
        </div>
      </div>

      {/* 3. Financial Transaction Ledger */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#796AEF]" />
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Student Fee Ledger & Audit Records
            </h4>
          </div>
          <span className="text-[11px] text-slate-500 font-semibold">
            {mergedStudents.length} Records
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {mergedStudents.map((std, idx) => (
            <AdminAuditLedgerItem
              key={std.id ? `${std.id}_${idx}` : `audit_std_${idx}`}
              student={std}
              studentSubscriptions={studentSubscriptions}
              onCopyUtr={onCopyUtr}
              onOpenReceipt={onOpenReceipt}
              onQuickApprove={onQuickApprove}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
