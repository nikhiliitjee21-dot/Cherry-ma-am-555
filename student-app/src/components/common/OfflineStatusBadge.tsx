/**
 * OfflineStatusBadge.tsx
 * Mobile-first interactive pill badge indicating online/offline connectivity,
 * pending sync actions, and IndexedDB storage health.
 * Strict < 300 LOC Modular Architecture Policy compliant.
 */

import React, { useState, useEffect } from "react";
import { Wifi, WifiOff, RefreshCw, Database } from "lucide-react";
import { useNetworkStatus } from "../../hooks/useNetworkStatus";
import { useOfflineStorage } from "../../hooks/useOfflineStorage";
import { subscribeSyncState, SyncEngineState } from "../../services/storage/backgroundSyncManager";
import { OfflineStorageSheet } from "./offline/OfflineStorageSheet";

interface OfflineStatusBadgeProps {
  compact?: boolean;
  className?: string;
  showWhenReady?: boolean;
}

export const OfflineStatusBadge: React.FC<OfflineStatusBadgeProps> = ({
  compact = false,
  className = "",
  showWhenReady = false,
}) => {
  const { isOnline, isOffline } = useNetworkStatus();
  const { stats, refreshCacheStats } = useOfflineStorage();
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [syncState, setSyncState] = useState<SyncEngineState>({
    isSyncing: false,
    pendingCount: 0,
    lastSyncedAt: null,
    lastError: null,
  });

  useEffect(() => {
    const unsubscribe = subscribeSyncState(setSyncState);
    return () => unsubscribe();
  }, []);

  const isSyncing = syncState.isSyncing;
  const pendingCount = syncState.pendingCount || stats.pendingSyncCount;

  // Determine badge styling based on state
  let badgeClasses = "";
  let iconNode = null;
  let textLabel = "";

  if (isOffline) {
    badgeClasses =
      "bg-amber-500/10 border-amber-500/30 text-amber-700 hover:bg-amber-500/20";
    iconNode = <WifiOff className="w-3.5 h-3.5 text-amber-600 shrink-0" />;
    textLabel = compact ? "Offline" : "Offline Mode";
  } else if (isSyncing) {
    badgeClasses =
      "bg-indigo-50 border-[#796AEF]/30 text-[#796AEF] hover:bg-indigo-100/60";
    iconNode = <RefreshCw className="w-3.5 h-3.5 text-[#796AEF] animate-spin shrink-0" />;
    textLabel = compact ? "Syncing" : "Syncing...";
  } else if (pendingCount > 0) {
    badgeClasses =
      "bg-indigo-50 border-[#796AEF]/30 text-[#796AEF] hover:bg-indigo-100/60";
    iconNode = <RefreshCw className="w-3.5 h-3.5 text-[#796AEF] shrink-0" />;
    textLabel = compact ? `${pendingCount}` : `${pendingCount} to Sync`;
  } else {
    // Online and clean
    if (!showWhenReady && !isSheetOpen) {
      return null;
    }
    badgeClasses =
      "bg-emerald-500/10 border-emerald-500/20 text-emerald-700 hover:bg-emerald-500/20";
    iconNode = <Database className="w-3 h-3 text-emerald-600 shrink-0" />;
    textLabel = compact ? "Ready" : "Offline Ready";
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setIsSheetOpen(true)}
        className={`h-8 sm:h-9 px-2.5 sm:px-3 rounded-full border text-xs font-semibold flex items-center gap-1.5 transition-all duration-200 cursor-pointer active:scale-95 shadow-2xs select-none ${badgeClasses} ${className}`}
        title="View Offline Storage & Sync Status"
        aria-label="Offline Storage & Sync Status"
      >
        {iconNode}
        <span className="text-[11px] sm:text-xs font-bold tracking-tight">
          {textLabel}
        </span>
      </button>

      <OfflineStorageSheet
        isOpen={isSheetOpen}
        onClose={() => setIsSheetOpen(false)}
        stats={stats}
        isOnline={isOnline}
        onRefreshStats={refreshCacheStats}
      />
    </>
  );
};
