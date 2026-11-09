/**
 * AdminHeaderBar.tsx
 * Admin Core Domain
 */
import React from "react";
import { ShieldCheck, RefreshCw, LogOut, ArrowLeft, Eye } from "lucide-react";
import { AdminHeaderBarProps } from "./types";

export const AdminHeaderBar: React.FC<AdminHeaderBarProps> = ({
  currentUser,
  isSyncingCloud,
  onBack,
  onSwitchToStudentView,
  onSyncCloud,
  onLogout,
}) => {
  return (
    <header className="w-full h-14 bg-white border-b border-slate-200/90 px-3.5 sm:px-5 flex items-center justify-between z-20 shrink-0 select-none sticky top-0 shadow-xs backdrop-blur-md">
      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
        <button
          type="button"
          onClick={onBack}
          className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-600 flex items-center justify-center transition-all cursor-pointer shrink-0"
          title="Back to Previous Screen"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-[#796AEF] shadow-xs shrink-0">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="text-sm font-bold text-slate-900 tracking-tight whitespace-nowrap">
              Admin Portal
            </h1>
            <span className="inline-flex items-center gap-1 text-[9.5px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80 px-2 py-0.5 rounded-full whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Live
            </span>
          </div>
          <p className="text-[11px] text-slate-500 font-medium truncate max-w-[180px] xs:max-w-[240px] sm:max-w-none">
            {currentUser?.email ? currentUser.email : "Cherry AI Live Management & CRM"}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        <button
          type="button"
          onClick={() => onSwitchToStudentView()}
          className="h-8 px-2 sm:px-2.5 bg-indigo-50 hover:bg-indigo-100 active:scale-95 text-[#796AEF] rounded-lg text-xs font-semibold transition-colors flex items-center gap-1 cursor-pointer"
          title="Switch to Student Desk"
        >
          <Eye className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Student Desk</span>
        </button>

        <button
          type="button"
          onClick={onSyncCloud}
          disabled={isSyncingCloud}
          className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-600 transition-all cursor-pointer disabled:opacity-60"
          title="Sync With Cloud"
        >
          <RefreshCw
            className={`w-3.5 h-3.5 ${isSyncingCloud ? "animate-spin text-[#796AEF]" : ""}`}
          />
        </button>

        <button
          type="button"
          onClick={onLogout}
          className="h-8 px-2 sm:px-2.5 bg-slate-100 hover:bg-rose-50 hover:text-rose-600 active:scale-95 text-slate-600 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1 cursor-pointer"
          title="Sign out of Admin Session"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  );
};

export default AdminHeaderBar;
