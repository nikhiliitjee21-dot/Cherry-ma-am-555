import React from "react";
import { Search, Download } from "lucide-react";
import { PayoutStatsData } from "./AdminPayoutQueueStats";

interface AdminPayoutQueueToolbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  statusFilter: "all" | "pending" | "successful" | "rejected";
  onSelectFilter: (filter: "all" | "pending" | "successful" | "rejected") => void;
  stats: PayoutStatsData;
  onExportCsv: () => void;
}

export const AdminPayoutQueueToolbar: React.FC<AdminPayoutQueueToolbarProps> = ({
  searchQuery,
  onSearchChange,
  statusFilter,
  onSelectFilter,
  stats,
  onExportCsv,
}) => {
  return (
    <div className="bg-white rounded-2xl p-3.5 border border-slate-200 shadow-xs space-y-2.5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by student name, UPI ID, or UTR/Ref..."
            className="w-full pl-8.5 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#796AEF] text-slate-800 placeholder:text-slate-400"
          />
        </div>

        {/* Export CSV Button */}
        <button
          type="button"
          onClick={onExportCsv}
          className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export CSV</span>
        </button>
      </div>

      {/* Status Filter Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
        <button
          type="button"
          onClick={() => onSelectFilter("all")}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 ${
            statusFilter === "all"
              ? "bg-[#796AEF] text-white shadow-xs"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200"
          }`}
        >
          All Requests ({stats.totalCount})
        </button>

        <button
          type="button"
          onClick={() => onSelectFilter("pending")}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 flex items-center gap-1.5 ${
            statusFilter === "pending"
              ? "bg-amber-600 text-white shadow-xs"
              : "bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100"
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          Pending ({stats.pendingCount})
        </button>

        <button
          type="button"
          onClick={() => onSelectFilter("successful")}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 ${
            statusFilter === "successful"
              ? "bg-emerald-600 text-white shadow-xs"
              : "bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100"
          }`}
        >
          Paid / Settled ({stats.paidCount})
        </button>

        <button
          type="button"
          onClick={() => onSelectFilter("rejected")}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 ${
            statusFilter === "rejected"
              ? "bg-rose-600 text-white shadow-xs"
              : "bg-rose-50 text-rose-800 border border-rose-200 hover:bg-rose-100"
          }`}
        >
          Rejected ({stats.rejectedCount})
        </button>
      </div>
    </div>
  );
};
