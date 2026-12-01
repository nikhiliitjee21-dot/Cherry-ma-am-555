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
  const adminEmail = currentUser?.email || "admin@cherryai.com";

  return (
    <header className="w-full h-15 bg-white/95 border-b border-slate-200/90 z-20 shrink-0 select-none sticky top-0 shadow-xs backdrop-blur-md">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Left: Branding & Portal Badge */}
        <div className="flex items-center gap-3 min-w-0">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-600 flex items-center justify-center transition-all cursor-pointer shrink-0"
              title="Return to Previous Screen"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
          )}

          <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-[#796AEF] shadow-xs shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>

          <div className="min-w-0 flex flex-col justify-center">
            <div className="flex items-center gap-2">
              <h1 className="text-sm sm:text-base font-extrabold text-slate-900 tracking-tight whitespace-nowrap">
                Cherry AI Control Portal
              </h1>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/80 px-2 py-0.5 rounded-full whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Live
              </span>
            </div>
            <p className="text-[11px] text-slate-500 font-medium truncate">
              Signed in as <span className="font-semibold text-slate-700">{adminEmail}</span>
            </p>
          </div>
        </div>

        {/* Right: Cloud Sync & Sign Out */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onSyncCloud}
            disabled={isSyncingCloud}
            className="h-8 px-2.5 sm:px-3 flex items-center gap-1.5 rounded-lg bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 active:scale-95 text-slate-600 text-xs font-semibold transition-all cursor-pointer disabled:opacity-60 border border-slate-200/60"
            title="Sync Database & Audit with Cloud"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${isSyncingCloud ? "animate-spin text-indigo-600" : ""}`}
            />
            <span className="hidden sm:inline">{isSyncingCloud ? "Syncing..." : "Sync Cloud"}</span>
          </button>

          <button
            type="button"
            onClick={onLogout}
            className="h-8 px-2.5 sm:px-3 bg-slate-100 hover:bg-rose-50 hover:text-rose-600 active:scale-95 text-slate-600 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer border border-slate-200/60"
            title="Sign out of Admin Session"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Sign Out</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default AdminHeaderBar;
