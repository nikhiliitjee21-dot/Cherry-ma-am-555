/**
 * classroomStorageService.ts
 * Modular offline caching service for Classroom Documents, Sessions, and Board Snapshots.
 * Enables offline classroom lesson access, blackboard continuity, and topic rendering.
 * Strict < 300 LOC Modular Architecture Policy compliant.
 */

import { STORES, getFromStore, putIntoStore, deleteFromStore, getAllFromStore } from "./indexedDbCore";

export interface CachedDocumentEntry {
  id: string; // "active_doc" or specific docId
  docData: any;
  updatedAt: number;
}

export interface CachedBoardSnapshotEntry {
  id: string; // snapshot id
  uid: string; // student uid
  snapshotData: any;
  timestamp: number;
}

const ACTIVE_DOC_KEY = "active_classroom_doc";
const LOCAL_STORAGE_ACTIVE_DOC = "cherry_active_doc";

/**
 * Saves the active classroom document into IndexedDB cache with localStorage backup.
 */
export async function saveCachedDocument(docData: any, docId?: string): Promise<boolean> {
  if (!docData) return false;

  const key = docId ? `doc_${docId}` : ACTIVE_DOC_KEY;
  const entry: CachedDocumentEntry = {
    id: key,
    docData,
    updatedAt: Date.now(),
  };

  const success = await putIntoStore(STORES.CLASSROOM_SESSIONS, entry);

  try {
    localStorage.setItem(LOCAL_STORAGE_ACTIVE_DOC, JSON.stringify(docData));
  } catch (err) {
    console.warn("[classroomStorageService] LocalStorage active doc backup error:", err);
  }

  return success;
}

/**
 * Retrieves cached active classroom document, checking IndexedDB then localStorage.
 */
export async function getCachedDocument(docId?: string): Promise<any | null> {
  try {
    const key = docId ? `doc_${docId}` : ACTIVE_DOC_KEY;
    const cached = await getFromStore<CachedDocumentEntry>(STORES.CLASSROOM_SESSIONS, key);

    if (cached?.docData) {
      return cached.docData;
    }

    // Fallback to localStorage
    const rawLocal = localStorage.getItem(LOCAL_STORAGE_ACTIVE_DOC);
    if (rawLocal) {
      const parsed = JSON.parse(rawLocal);
      putIntoStore(STORES.CLASSROOM_SESSIONS, {
        id: ACTIVE_DOC_KEY,
        docData: parsed,
        updatedAt: Date.now(),
      }).catch(() => {});
      return parsed;
    }
  } catch (err) {
    console.warn("[classroomStorageService] Error reading cached document:", err);
  }

  return null;
}

/**
 * Clears cached active document upon exit or reset.
 */
export async function clearCachedDocument(docId?: string): Promise<void> {
  try {
    const key = docId ? `doc_${docId}` : ACTIVE_DOC_KEY;
    await deleteFromStore(STORES.CLASSROOM_SESSIONS, key);
  } catch (err) {
    console.warn("[classroomStorageService] Error clearing cached doc from IndexedDB:", err);
  }

  try {
    localStorage.removeItem(LOCAL_STORAGE_ACTIVE_DOC);
  } catch (err) {
    console.warn("[classroomStorageService] Error clearing localStorage doc:", err);
  }
}

/**
 * Saves chalkboard snapshots history for a student.
 */
export async function saveBoardSnapshots(uid: string, snapshots: any[]): Promise<boolean> {
  if (!uid || !Array.isArray(snapshots)) return false;

  try {
    // Store array snapshot bundle for rapid instant retrieval
    const bundleKey = `snapshots_${uid}`;
    await putIntoStore(STORES.BOARD_SNAPSHOTS, {
      id: bundleKey,
      uid,
      snapshotData: snapshots,
      timestamp: Date.now(),
    });

    // Also backup to localStorage
    localStorage.setItem(`snapshots_${uid}`, JSON.stringify(snapshots));
    return true;
  } catch (err) {
    console.warn("[classroomStorageService] Error storing snapshots:", err);
    return false;
  }
}

/**
 * Retrieves cached chalkboard snapshots for a student.
 */
export async function getCachedBoardSnapshots(uid: string): Promise<any[]> {
  if (!uid) return [];

  try {
    // 1. IndexedDB lookup
    const bundleKey = `snapshots_${uid}`;
    const cached = await getFromStore<CachedBoardSnapshotEntry>(STORES.BOARD_SNAPSHOTS, bundleKey);
    if (cached?.snapshotData && Array.isArray(cached.snapshotData)) {
      return cached.snapshotData;
    }

    // 2. LocalStorage fallback
    const rawLocal =
      localStorage.getItem(`snapshots_${uid}`) ||
      localStorage.getItem("snapshots_local_guest_student") ||
      localStorage.getItem("snapshots_guest") ||
      localStorage.getItem("all_board_snapshots");

    if (rawLocal) {
      const parsed = JSON.parse(rawLocal);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn("[classroomStorageService] Error reading board snapshots:", err);
  }

  return [];
}

/**
 * Fetches all saved offline documents currently available in local cache.
 */
export async function getAllCachedSessions(): Promise<any[]> {
  try {
    const all = await getAllFromStore<CachedDocumentEntry>(STORES.CLASSROOM_SESSIONS);
    return all.map((entry) => entry.docData).filter(Boolean);
  } catch (err) {
    console.warn("[classroomStorageService] Error getting all cached sessions:", err);
    return [];
  }
}
