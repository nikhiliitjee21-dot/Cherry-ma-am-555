/**
 * useOfflineStorage.ts
 * Modular React hook for observing offline cache statistics, sync queue state,
 * and performing offline cache management operations.
 * Strict < 300 LOC Modular Architecture Policy compliant.
 */

import { useState, useEffect, useCallback } from "react";
import {
  STORES,
  countStoreItems,
  clearStore,
} from "../services/storage/indexedDbCore";
import { peekPendingActions, clearSyncQueue, enqueueSyncAction, SyncAction } from "../services/storage/offlineSyncQueue";

export interface CacheStats {
  totalProfiles: number;
  totalSessions: number;
  totalSnapshots: number;
  pendingSyncCount: number;
  isReady: boolean;
  isOnline: boolean;
}

export function useOfflineStorage() {
  const [stats, setStats] = useState<CacheStats>({
    totalProfiles: 0,
    totalSessions: 0,
    totalSnapshots: 0,
    pendingSyncCount: 0,
    isReady: false,
    isOnline: typeof navigator !== "undefined" ? navigator.onLine : true,
  });

  const [isLoading, setIsLoading] = useState(false);

  // Queries item counts across all IndexedDB object stores
  const refreshCacheStats = useCallback(async () => {
    setIsLoading(true);
    try {
      const [profiles, sessions, snapshots, pendingQueue] = await Promise.all([
        countStoreItems(STORES.USER_PROFILES).catch(() => 0),
        countStoreItems(STORES.CLASSROOM_SESSIONS).catch(() => 0),
        countStoreItems(STORES.BOARD_SNAPSHOTS).catch(() => 0),
        peekPendingActions().catch(() => []),
      ]);

      setStats({
        totalProfiles: profiles,
        totalSessions: sessions,
        totalSnapshots: snapshots,
        pendingSyncCount: pendingQueue.length,
        isReady: true,
        isOnline: typeof navigator !== "undefined" ? navigator.onLine : true,
      });
    } catch (err) {
      console.warn("[useOfflineStorage] Error fetching cache stats:", err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Clear all IndexedDB stores and local storage cache
  const clearAllOfflineData = useCallback(async () => {
    setIsLoading(true);
    try {
      await Promise.all([
        clearStore(STORES.USER_PROFILES).catch(() => {}),
        clearStore(STORES.CLASSROOM_SESSIONS).catch(() => {}),
        clearStore(STORES.BOARD_SNAPSHOTS).catch(() => {}),
        clearSyncQueue().catch(() => {}),
      ]);
      await refreshCacheStats();
    } catch (err) {
      console.warn("[useOfflineStorage] Error clearing offline data:", err);
    } finally {
      setIsLoading(false);
    }
  }, [refreshCacheStats]);

  // Queue an offline mutation
  const queueOfflineAction = useCallback(
    async (type: SyncAction["actionType"], payload: any) => {
      const action: SyncAction = {
        actionType: type,
        payload,
        timestamp: Date.now(),
        retryCount: 0,
      };
      await enqueueSyncAction(action);
      await refreshCacheStats();
    },
    [refreshCacheStats]
  );

  useEffect(() => {
    refreshCacheStats();

    const handleOnline = () => {
      setStats((prev) => ({ ...prev, isOnline: true }));
      refreshCacheStats();
    };

    const handleOffline = () => {
      setStats((prev) => ({ ...prev, isOnline: false }));
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, [refreshCacheStats]);

  return {
    stats,
    isLoading,
    refreshCacheStats,
    clearAllOfflineData,
    queueOfflineAction,
  };
}
