/**
 * OfflineStorageSheet.tsx
 * Mobile-first bottom sheet displaying IndexedDB cache statistics,
 * connection status, and manual sync action.
 * Strict < 300 LOC Modular Architecture Policy compliant.
 */

import React, { useState } from "react";
import {
  Database,
  Wifi,
  WifiOff,
  RefreshCw,
  CheckCircle2,
  X,
  FileText,
  User,
  Sparkles,
} from "lucide-react";
import { CacheStats } from "../../../hooks/useOfflineStorage";
import { processPendingSyncQueue } from "../../../services/storage/backgroundSyncManager";

interface OfflineStorageSheetProps {
  isOpen: boolean;
  onClose: () => void;
  stats: CacheStats;
  isOnline: boolean;
  onRefreshStats: () => Promise<void>;
}

export const OfflineStorageSheet: React.FC<OfflineStorageSheetProps> = ({
  isOpen,
  onClose,
  stats,
  isOnline,
  onRefreshStats,
}) => {
  const [isManualSyncing, setIsManualSyncing] = useState(false);

  if (!isOpen) return null;

  const handleManualSync = async () => {
    if (!isOnline || isManualSyncing) return;
    setIsManualSyncing(true);
    try {
      await processPendingSyncQueue();
      await onRefreshStats();
    } finally {
      setIsManualSyncing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      {/* Backdrop tap to close */}
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

      {/* Sheet Container */}
      <div className="relative w-full max-w-md bg-white rounded-t-3xl shadow-2xl p-5 pb-8 flex flex-col gap-4 border-t border-slate-100 z-10 animate-in slide-in-from-bottom duration-300">
        {/* Grab Handle */}
        <div className="w-12 h-1.5 bg-slate-300 rounded-full mx-auto" />

        {/* Header */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 border border-[#796AEF]/20 flex items-center justify-center text-[#796AEF] shadow-xs">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 tracking-tight">
                Offline Cache & Storage
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                IndexedDB Local Device Memory
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-600 flex items-center justify-center transition-all cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Network Status Banner */}
        <div
          className={`px-3.5 py-2.5 rounded-2xl flex items-center justify-between border ${
            isOnline
              ? "bg-emerald-50/70 border-emerald-200/80 text-emerald-800"
              : "bg-amber-50/90 border-amber-200 text-amber-800"
          }`}
        >
          <div className="flex items-center gap-2">
            {isOnline ? (
              <Wifi className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <WifiOff className="w-4 h-4 text-amber-600 shrink-0" />
            )}
            <span className="text-xs font-semibold">
              {isOnline ? "Device is Online" : "Offline Mode Active"}
            </span>
          </div>
          <span className="text-[11px] font-medium opacity-80">
            {isOnline ? "Cloud sync ready" : "Saved locally"}
          </span>
        </div>

        {/* Storage Stats Grid */}
        <div className="grid grid-cols-2 gap-2.5">
          {/* Profile Card */}
          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col gap-1">
            <div className="flex items-center gap-1.5 text-slate-500">
              <User className="w-3.5 h-3.5 text-[#796AEF]" />
              <span className="text-[11px] font-semibold uppercase tracking-wider">
                Profile & XP
              </span>
            </div>
            <div className="text-base font-bold text-slate-800 flex items-center gap-1.5">
              <span>{stats.totalProfiles > 0 ? "Saved" : "Ready"}</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            </div>
            <span className="text-[10px] text-slate-400">Class & Streaks cached</span>
          </div>

          {/* Lessons Card */}
          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col gap-1">
            <div className="flex items-center gap-1.5 text-slate-500">
              <FileText className="w-3.5 h-3.5 text-[#796AEF]" />
              <span className="text-[11px] font-semibold uppercase tracking-wider">
                Lessons
              </span>
            </div>
            <div className="text-base font-bold text-slate-800">
              {stats.totalSessions} Cached
            </div>
            <span className="text-[10px] text-slate-400">Syllabus docs offline</span>
          </div>

          {/* Snapshots Card */}
          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col gap-1">
            <div className="flex items-center gap-1.5 text-slate-500">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span className="text-[11px] font-semibold uppercase tracking-wider">
                Board Notes
              </span>
            </div>
            <div className="text-base font-bold text-slate-800">
              {stats.totalSnapshots} Notes
            </div>
            <span className="text-[10px] text-slate-400">Chalkboard snapshots</span>
          </div>

          {/* Sync Queue Card */}
          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col gap-1">
            <div className="flex items-center gap-1.5 text-slate-500">
              <RefreshCw
                className={`w-3.5 h-3.5 ${
                  stats.pendingSyncCount > 0
                    ? "text-amber-500 animate-spin"
                    : "text-emerald-500"
                }`}
              />
              <span className="text-[11px] font-semibold uppercase tracking-wider">
                Sync Queue
              </span>
            </div>
            <div className="text-base font-bold text-slate-800">
              {stats.pendingSyncCount}{" "}
              <span className="text-xs font-normal text-slate-500">pending</span>
            </div>
            <span className="text-[10px] text-slate-400">
              {stats.pendingSyncCount === 0 ? "Everything in sync" : "Will sync on reconnect"}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 pt-1">
          <button
            type="button"
            onClick={handleManualSync}
            disabled={!isOnline || isManualSyncing || stats.pendingSyncCount === 0}
            className="flex-1 h-11 px-4 rounded-xl bg-[#796AEF] hover:bg-[#6858E0] active:scale-98 disabled:opacity-50 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer disabled:cursor-not-allowed"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${isManualSyncing ? "animate-spin" : ""}`}
            />
            <span>
              {isManualSyncing
                ? "Syncing Cloud..."
                : stats.pendingSyncCount > 0
                ? `Sync ${stats.pendingSyncCount} Changes Now`
                : "All Changes Synced"}
            </span>
          </button>
        </div>

        {/* Educational Note */}
        <p className="text-[11px] text-center text-slate-400 leading-relaxed px-2">
          Your syllabus, student profile, and whiteboard snapshots stay safely saved on this device. You can study anywhere even without internet.
        </p>
      </div>
    </div>
  );
};
