import React from "react";
import { Clock, CheckCircle2, XCircle } from "lucide-react";

export interface PayoutStatsData {
  pendingCount: number;
  pendingAmount: number;
  paidCount: number;
  paidAmount: number;
  rejectedCount: number;
  rejectedAmount: number;
  totalCount: number;
}

interface AdminPayoutQueueStatsProps {
  stats: PayoutStatsData;
  statusFilter: "all" | "pending" | "successful" | "rejected";
  onSelectFilter: (filter: "all" | "pending" | "successful" | "rejected") => void;
}

export const AdminPayoutQueueStats: React.FC<AdminPayoutQueueStatsProps> = ({
  stats,
  statusFilter,
  onSelectFilter,
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
      {/* Card 1: Pending Action Required */}
      <div
        onClick={() => onSelectFilter("pending")}
        className={`rounded-2xl p-3.5 border transition-all cursor-pointer shadow-xs ${
          statusFilter === "pending"
            ? "bg-amber-50 border-amber-300 ring-2 ring-amber-400/40"
            : "bg-white border-slate-200 hover:border-amber-300"
        }`}
      >
        <div className="flex items-center justify-between text-amber-700">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider">
            Pending Payouts
          </span>
          <div className="w-6.5 h-6.5 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center">
            <Clock className="w-3.5 h-3.5" />
          </div>
        </div>
        <div className="flex items-baseline gap-1.5 mt-1">
          <span className="text-xl sm:text-2xl font-black text-slate-900 font-mono">
            ₹{stats.pendingAmount}
          </span>
          <span className="text-xs font-bold text-amber-700 font-mono">
            ({stats.pendingCount} req)
          </span>
        </div>
        <span className="text-[10px] text-slate-500 block mt-0.5">
          {stats.pendingCount > 0 ? "⚠️ Action required by admin" : "All cleared & up-to-date"}
        </span>
      </div>

      {/* Card 2: Completed / Paid */}
      <div
        onClick={() => onSelectFilter("successful")}
        className={`rounded-2xl p-3.5 border transition-all cursor-pointer shadow-xs ${
          statusFilter === "successful"
            ? "bg-emerald-50 border-emerald-300 ring-2 ring-emerald-400/40"
            : "bg-white border-slate-200 hover:border-emerald-300"
        }`}
      >
        <div className="flex items-center justify-between text-emerald-700">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider">
            Settled / Paid UPI
          </span>
          <div className="w-6.5 h-6.5 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center">
            <CheckCircle2 className="w-3.5 h-3.5" />
          </div>
        </div>
        <div className="flex items-baseline gap-1.5 mt-1">
          <span className="text-xl sm:text-2xl font-black text-slate-900 font-mono">
            ₹{stats.paidAmount}
          </span>
          <span className="text-xs font-bold text-emerald-700 font-mono">
            ({stats.paidCount} paid)
          </span>
        </div>
        <span className="text-[10px] text-slate-500 block mt-0.5">
          Transferred with verified UTR
        </span>
      </div>

      {/* Card 3: Rejected / Refunded */}
      <div
        onClick={() => onSelectFilter("rejected")}
        className={`rounded-2xl p-3.5 border transition-all cursor-pointer shadow-xs ${
          statusFilter === "rejected"
            ? "bg-rose-50 border-rose-300 ring-2 ring-rose-400/40"
            : "bg-white border-slate-200 hover:border-rose-300"
        }`}
      >
        <div className="flex items-center justify-between text-rose-700">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider">
            Rejected &amp; Refunded
          </span>
          <div className="w-6.5 h-6.5 rounded-lg bg-rose-100 text-rose-800 flex items-center justify-center">
            <XCircle className="w-3.5 h-3.5" />
          </div>
        </div>
        <div className="flex items-baseline gap-1.5 mt-1">
          <span className="text-xl sm:text-2xl font-black text-slate-900 font-mono">
            ₹{stats.rejectedAmount}
          </span>
          <span className="text-xs font-bold text-rose-700 font-mono">
            ({stats.rejectedCount} refunded)
          </span>
        </div>
        <span className="text-[10px] text-slate-500 block mt-0.5">
          Restored to student wallet
        </span>
      </div>
    </div>
  );
};
