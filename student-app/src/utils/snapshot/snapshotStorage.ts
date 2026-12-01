import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../lib/firebase";
import { safeSetItem } from "../safeStorage";
import { BoardSnapshotItem } from "./snapshotTypes";
import { saveBoardSnapshots } from "../../services/storage/classroomStorageService";

/**
 * Persists blackboard snapshots across relevant localStorage and IndexedDB caches safely
 */
export function saveSnapshotToLocalStorage(
  newSnapshot: BoardSnapshotItem,
  topicIndex: number,
  topicTitle: string,
  effectiveUid: string
): void {
  const saveToLocal = (cacheKey: string) => {
    try {
      const cachedStr = localStorage.getItem(cacheKey);
      let localSnaps: any[] = [];
      if (cachedStr) {
        try {
          localSnaps = JSON.parse(cachedStr);
        } catch (_) {}
      }
      const filtered = localSnaps.filter(
        (s) => !(s.topicIndex === topicIndex || s.topicTitle?.trim().toLowerCase() === topicTitle.trim().toLowerCase())
      );
      const bounded = [newSnapshot, ...filtered].slice(0, 20);
      safeSetItem(cacheKey, JSON.stringify(bounded));
      // Asynchronously mirror into IndexedDB board snapshots store
      saveBoardSnapshots(effectiveUid, bounded).catch(() => {});
    } catch (storageErr) {
      console.warn(`Could not save snapshot to localStorage key ${cacheKey}:`, storageErr);
    }
  };

  saveToLocal(`snapshots_${effectiveUid}`);
  saveToLocal("snapshots_local_guest_student");
  saveToLocal("all_board_snapshots");
}

/**
 * Syncs the board snapshot to Firestore for authenticated users
 */
export async function syncSnapshotToFirestore(
  newSnapshot: BoardSnapshotItem,
  effectiveUid: string,
  sessionId?: string | null
): Promise<void> {
  if (effectiveUid !== "local_guest_student" && !effectiveUid.startsWith("local_")) {
    try {
      const docId = `snap_${sessionId ? sessionId.replace(/[^a-zA-Z0-9]/g, "_") : "sess"}_top_${newSnapshot.topicIndex}`;
      const snapDocRef = doc(db, "studentProfiles", effectiveUid, "boardSnapshots", docId);
      await setDoc(
        snapDocRef,
        {
          snapshotId: newSnapshot.snapshotId,
          userId: effectiveUid,
          topicTitle: newSnapshot.topicTitle,
          description: newSnapshot.description,
          imgData: newSnapshot.imgData,
          subject: newSnapshot.subject || "Mathematics",
          grade: newSnapshot.grade || "Class 10",
          topicIndex: newSnapshot.topicIndex,
          timestamp: serverTimestamp(),
        },
        { merge: true }
      );
    } catch (dbErr) {
      console.warn("Could not sync snapshot to firestore database:", dbErr);
    }
  }
}
