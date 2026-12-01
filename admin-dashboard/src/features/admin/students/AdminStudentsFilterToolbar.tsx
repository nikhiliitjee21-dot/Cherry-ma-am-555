/**
 * AdminStudentsFilterToolbar.tsx
 * Admin Students Domain
 */
import React from "react";
import { Users, UserPlus, RefreshCw, Search, X, AlertCircle, Download } from "lucide-react";
import { AdminStudentsFilterToolbarProps } from "./types";

export const AdminStudentsFilterToolbar: React.FC<AdminStudentsFilterToolbarProps> = ({
  searchQuery,
  setSearchQuery,
  gradeFilter,
  setGradeFilter,
  boardFilter,
  setBoardFilter,
  statusFilter,
  setStatusFilter,
  mergedStudentsLength,
  pendingUtrCount,
  activeProCount,
  isLoadingStudents,
  onFetchStudents,
  onShowManualOnboardModal,
  onExportCSV,
}) => {
  return (
    <div className="space-y-3">
      {/* Header Bar */}
      <div className="bg-white rounded-2xl p-3.5 border border-slate-200 shadow-xs space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-indigo-50 text-[#796AEF] flex items-center justify-center font-bold">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-slate-900">Registered Student Directory</h3>
              <p className="text-[10px] text-slate-500">Live profiles & academic progress</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            {onExportCSV && (
              <button
                type="button"
                onClick={onExportCSV}
                className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-[11px] font-bold transition-all shadow-xs flex items-center gap-1 cursor-pointer"
                title="Export filtered directory to CSV"
              >
                <Download className="w-3.5 h-3.5 text-slate-600" />
                <span className="hidden xs:inline">Export CSV</span>
              </button>
            )}

            <button
              onClick={onShowManualOnboardModal}
              className="px-2.5 py-1 bg-gradient-to-r from-indigo-600 to-[#796AEF] hover:from-indigo-700 hover:to-indigo-600 active:scale-95 text-white rounded-lg text-[11px] font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>+ Onboard</span>
            </button>


            <button
              onClick={() => onFetchStudents(true)}
              disabled={isLoadingStudents}
              className="w-7 h-7 flex items-center justify-center rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors cursor-pointer disabled:opacity-60"
              title="Refresh Student List"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoadingStudents ? "animate-spin text-[#796AEF]" : ""}`} />
            </button>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="space-y-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by student name, email, phone, UTR reference..."
              className="w-full pl-8.5 pr-8 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:border-[#796AEF] focus:bg-white transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Quick Filters */}
          <div className="grid grid-cols-3 gap-2">
            <select
              value={gradeFilter}
              onChange={(e) => setGradeFilter(e.target.value)}
              className="px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 focus:outline-hidden"
            >
              <option value="All">All Grades</option>
              <option value="Class 10">Class 10</option>
              <option value="Class 12">Class 12</option>
              <option value="Class 9">Class 9</option>
              <option value="Class 11">Class 11</option>
            </select>

            <select
              value={boardFilter}
              onChange={(e) => setBoardFilter(e.target.value)}
              className="px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 focus:outline-hidden"
            >
              <option value="All">All Boards</option>
              <option value="CBSE">CBSE</option>
              <option value="ICSE">ICSE</option>
              <option value="STATE BOARD">State Board</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 focus:outline-hidden"
            >
              <option value="All">All Statuses</option>
              <option value="pending_verification">Pending UTR</option>
              <option value="active">Pro Active</option>
              <option value="free">Free Tier</option>
              <option value="suspended">Suspended</option>
            </select>
          </div>
        </div>
      </div>

      {/* Pending UTR Warning Banner */}
      {pendingUtrCount > 0 && statusFilter !== "pending_verification" && (
        <div
          onClick={() => setStatusFilter("pending_verification")}
          className="bg-amber-500/10 border border-amber-300 rounded-xl p-2.5 flex items-center justify-between text-xs cursor-pointer hover:bg-amber-500/15 transition-colors"
        >
          <div className="flex items-center gap-2 text-amber-900 font-bold">
            <AlertCircle className="w-4 h-4 text-amber-600 animate-pulse" />
            <span>
              {pendingUtrCount} student payment{pendingUtrCount > 1 ? "s" : ""} waiting for UTR approval
            </span>
          </div>
          <span className="text-[11px] font-black text-amber-900 underline">Review UTRs &rarr;</span>
        </div>
      )}
    </div>
  );
};

export default AdminStudentsFilterToolbar;
