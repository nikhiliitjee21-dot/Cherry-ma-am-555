/**
 * backgroundSyncManager.ts
 * Background synchronization engine that replays queued offline actions
 * when network connectivity is re-established.
 * Strict < 300 LOC Modular Architecture Policy compliant.
 */

import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../lib/firebase";
import {
  peekPendingActions,
  removeSyncAction,
  getPendingActionsCount,
  SyncAction,
} from "./offlineSyncQueue";

export interface SyncEngineState {
  isSyncing: boolean;
  pendingCount: number;
  lastSyncedAt: number | null;
  lastError: string | null;
}

type SyncStateListener = (state: SyncEngineState) => void;

let syncEngineState: SyncEngineState = {
  isSyncing: false,
  pendingCount: 0,
  lastSyncedAt: null,
  lastError: null,
};

const listeners = new Set<SyncStateListener>();

function notifyListeners() {
  listeners.forEach((listener) => {
    try {
      listener({ ...syncEngineState });
    } catch (err) {
      console.warn("[backgroundSyncManager] Listener notification error:", err);
    }
  });
}

export function subscribeSyncState(listener: SyncStateListener): () => void {
  listeners.add(listener);
  listener({ ...syncEngineState });
  return () => {
    listeners.delete(listener);
  };
}

export function getSyncEngineState(): SyncEngineState {
  return { ...syncEngineState };
}

/**
 * Executes a single queued sync action against Firestore/Backend API.
 */
async function dispatchSyncAction(action: SyncAction): Promise<boolean> {
  const { actionType, payload } = action;

  try {
    switch (actionType) {
      case "UPDATE_PROFILE": {
        const uid = payload?.uid || payload?.userId;
        if (!uid) return true; // Invalid action, drop
        const studentRef = doc(db, "students", uid);
        await setDoc(
          studentRef,
          {
            ...payload,
            updatedAt: serverTimestamp(),
            lastOfflineSyncedAt: Date.now(),
          },
          { merge: true }
        );
        return true;
      }

      case "SAVE_SNAPSHOT": {
        const uid = payload?.uid || "guest_student";
        const snapshots = payload?.snapshots || payload;
        const studentRef = doc(db, "students", uid);
        await setDoc(
          studentRef,
          {
            blackboardSnapshots: snapshots,
            lastSnapshotSyncAt: Date.now(),
          },
          { merge: true }
        );
        return true;
      }

      case "SAVE_LESSON_PROGRESS":
      case "SYNC_XP": {
        const uid = payload?.uid || payload?.userId;
        if (!uid) return true;
        const studentRef = doc(db, "students", uid);
        await setDoc(
          studentRef,
          {
            xp: payload.xp,
            streak: payload.streak,
            completedLessons: payload.completedLessons,
            lastSyncedAt: serverTimestamp(),
          },
          { merge: true }
        );
        return true;
      }

      default:
        console.warn(`[backgroundSyncManager] Unknown action type: ${actionType}`);
        return true;
    }
  } catch (err: any) {
    console.warn(`[backgroundSyncManager] Sync failed for ${actionType}:`, err);
    return false;
  }
}

/**
 * Replays all pending offline actions in FIFO order.
 */
export async function processPendingSyncQueue(): Promise<{
  processed: number;
  failed: number;
}> {
  if (syncEngineState.isSyncing) {
    return { processed: 0, failed: 0 };
  }

  // Ensure network is actually available
  if (typeof navigator !== "undefined" && !navigator.onLine) {
    return { processed: 0, failed: 0 };
  }

  syncEngineState.isSyncing = true;
  syncEngineState.lastError = null;
  notifyListeners();

  let processedCount = 0;
  let failedCount = 0;

  try {
    const queue = await peekPendingActions();
    syncEngineState.pendingCount = queue.length;
    notifyListeners();

    for (const action of queue) {
      if (typeof navigator !== "undefined" && !navigator.onLine) {
        break; // Network dropped mid-sync
      }

      const success = await dispatchSyncAction(action);
      if (success) {
        if (action.id !== undefined) {
          await removeSyncAction(action.id);
        }
        processedCount++;
      } else {
        failedCount++;
        // Keep in queue for future retry
      }

      const currentPending = await getPendingActionsCount();
      syncEngineState.pendingCount = currentPending;
      notifyListeners();
    }

    syncEngineState.lastSyncedAt = Date.now();
  } catch (err: any) {
    syncEngineState.lastError = err?.message || "Sync execution error";
    console.warn("[backgroundSyncManager] Queue replay exception:", err);
  } finally {
    const finalPending = await getPendingActionsCount();
    syncEngineState.isSyncing = false;
    syncEngineState.pendingCount = finalPending;
    notifyListeners();
  }

  return { processed: processedCount, failed: failedCount };
}

let autoSyncInitialized = false;

/**
 * Initializes automatic background synchronization listeners.
 */
export function initBackgroundSync(): () => void {
  if (autoSyncInitialized || typeof window === "undefined") {
    return () => {};
  }
  autoSyncInitialized = true;

  // Sync immediately if online on startup
  if (navigator.onLine) {
    setTimeout(() => {
      processPendingSyncQueue().catch(() => {});
    }, 2000);
  }

  const handleOnline = () => {
    // Wait 1.5 seconds for socket and connection stability
    setTimeout(() => {
      processPendingSyncQueue().catch(() => {});
    }, 1500);
  };

  window.addEventListener("online", handleOnline);

  return () => {
    window.removeEventListener("online", handleOnline);
    autoSyncInitialized = false;
  };
}
