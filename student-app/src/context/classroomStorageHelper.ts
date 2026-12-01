/**
 * classroomStorageHelper.ts
 * Modular offline hydration & persistence bridge between ClassroomContext and IndexedDB.
 * Strict < 300 LOC Modular Architecture Policy compliant.
 */

import {
  saveCachedDocument,
  getCachedDocument,
  clearCachedDocument,
  saveBoardSnapshots,
  getCachedBoardSnapshots,
} from "../services/storage/classroomStorageService";
import { ActiveDocumentData } from "./ClassroomContext";

/**
 * Loads the active classroom syllabus document from IndexedDB with fallback.
 */
export async function loadInitialCachedDocument(): Promise<ActiveDocumentData | null> {
  try {
    const cached = await getCachedDocument();
    if (cached) {
      if (cached?.mode === "discuss_concept" || cached?.filename?.toLowerCase().includes("quadratic")) {
        await clearCachedDocument();
        return null;
      }
      return cached as ActiveDocumentData;
    }
  } catch (err) {
    console.warn("[classroomStorageHelper] Error loading cached doc from IndexedDB:", err);
  }
  return null;
}

/**
 * Persists or clears active document state in IndexedDB and localStorage.
 */
export async function persistActiveDocumentToCache(
  docData: ActiveDocumentData | null
): Promise<void> {
  try {
    if (docData) {
      await saveCachedDocument(docData);
    } else {
      await clearCachedDocument();
    }
  } catch (err) {
    console.warn("[classroomStorageHelper] Error persisting document to IndexedDB:", err);
  }
}

/**
 * Loads cached blackboard snapshots for the student from IndexedDB.
 */
export async function loadInitialCachedSnapshots(uid: string): Promise<any[]> {
  try {
    const effectiveUid = uid || "local_guest_student";
    const snapshots = await getCachedBoardSnapshots(effectiveUid);
    return Array.isArray(snapshots) ? snapshots : [];
  } catch (err) {
    console.warn("[classroomStorageHelper] Error loading snapshots from IndexedDB:", err);
    return [];
  }
}

/**
 * Persists chalkboard snapshots array into IndexedDB.
 */
export async function persistBoardSnapshotsToCache(
  uid: string,
  snapshots: any[]
): Promise<void> {
  try {
    if (!snapshots || !Array.isArray(snapshots)) return;
    const effectiveUid = uid || "local_guest_student";
    await saveBoardSnapshots(effectiveUid, snapshots);
  } catch (err) {
    console.warn("[classroomStorageHelper] Error saving snapshots to IndexedDB:", err);
  }
}
