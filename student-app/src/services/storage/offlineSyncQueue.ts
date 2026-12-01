/**
 * offlineSyncQueue.ts
 * Modular mutation queue for saving offline user actions and replaying when back online.
 * Strict < 300 LOC Modular Architecture Policy compliant.
 */

import { STORES, getOfflineDB, countStoreItems, clearStore } from "./indexedDbCore";

export interface SyncAction {
  id?: number;
  actionType: "UPDATE_PROFILE" | "SAVE_SNAPSHOT" | "SAVE_LESSON_PROGRESS" | "SYNC_XP";
  payload: any;
  timestamp: number;
  retryCount: number;
}

/**
 * Enqueues an action to be synchronized when network connectivity is available.
 */
export async function enqueueSyncAction(
  action: Omit<SyncAction, "id" | "timestamp" | "retryCount">
): Promise<number | null> {
  try {
    const db = await getOfflineDB();
    return new Promise<number | null>((resolve, reject) => {
      const tx = db.transaction(STORES.OFFLINE_SYNC_QUEUE, "readwrite");
      const store = tx.objectStore(STORES.OFFLINE_SYNC_QUEUE);
      const entry: Omit<SyncAction, "id"> = {
        actionType: action.actionType,
        payload: action.payload,
        timestamp: Date.now(),
        retryCount: 0,
      };

      const req = store.add(entry);
      req.onsuccess = () => resolve(req.result as number);
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    console.warn("[offlineSyncQueue] Failed to enqueue sync action:", err);
    return null;
  }
}

/**
 * Returns all pending sync actions ordered by chronological timestamp.
 */
export async function peekPendingActions(): Promise<SyncAction[]> {
  try {
    const db = await getOfflineDB();
    return new Promise<SyncAction[]>((resolve, reject) => {
      const tx = db.transaction(STORES.OFFLINE_SYNC_QUEUE, "readonly");
      const store = tx.objectStore(STORES.OFFLINE_SYNC_QUEUE);
      const req = store.getAll();

      req.onsuccess = () => {
        const items = (req.result || []) as SyncAction[];
        resolve(items.sort((a, b) => a.timestamp - b.timestamp));
      };
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    console.warn("[offlineSyncQueue] Failed to peek pending actions:", err);
    return [];
  }
}

/**
 * Removes a successfully synchronized action from the queue.
 */
export async function removeSyncAction(id: number): Promise<boolean> {
  try {
    const db = await getOfflineDB();
    return new Promise<boolean>((resolve, reject) => {
      const tx = db.transaction(STORES.OFFLINE_SYNC_QUEUE, "readwrite");
      const store = tx.objectStore(STORES.OFFLINE_SYNC_QUEUE);
      const req = store.delete(id);

      req.onsuccess = () => resolve(true);
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    console.warn(`[offlineSyncQueue] Failed to remove action ${id}:`, err);
    return false;
  }
}

/**
 * Returns the count of pending sync actions waiting to be dispatched.
 */
export async function getPendingActionsCount(): Promise<number> {
  return countStoreItems(STORES.OFFLINE_SYNC_QUEUE);
}

/**
 * Clears the entire sync queue.
 */
export async function clearSyncQueue(): Promise<boolean> {
  return clearStore(STORES.OFFLINE_SYNC_QUEUE);
}
