/**
 * studentRemoteResetService.ts
 * Service for triggering and executing remote cache/session resets (< 130 LOC)
 * Domain: Student Administration & Maintenance
 */
import { doc, setDoc, onSnapshot, serverTimestamp } from "firebase/firestore";
import { db, auth } from "../lib/firebase";
import { RemoteResetAction, RemoteResetCommand } from "../types";
import { safeSetItem, safeGetItem } from "../utils/safeStorage";

const COMMANDS_COLLECTION = "student_remote_commands";
const LAST_RESET_NONCE_KEY = "cherry_last_applied_remote_reset_nonce";

export async function triggerRemoteStudentReset(params: {
  studentId: string;
  studentName?: string;
  action: RemoteResetAction;
  reason?: string;
  adminEmail: string;
}): Promise<string> {
  const nonce = `reset_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  const cmdRef = doc(db, COMMANDS_COLLECTION, params.studentId);

  const commandPayload = {
    nonce,
    studentId: params.studentId,
    studentName: params.studentName || "Student",
    action: params.action,
    reason: params.reason || "Administrative session/cache synchronization",
    requestedAt: Date.now(),
    requestedBy: params.adminEmail,
    serverTimestamp: serverTimestamp(),
  };

  await setDoc(cmdRef, commandPayload, { merge: true });

  // Update student profile directly for redundancy
  try {
    const profileRef = doc(db, "studentProfiles", params.studentId);
    await setDoc(
      profileRef,
      {
        remoteResetNonce: nonce,
        remoteResetRequestedAt: Date.now(),
        remoteResetAction: params.action,
        remoteResetReason: params.reason || "Session reset",
      },
      { merge: true }
    );
  } catch (err) {
    console.warn("[RemoteResetService] Profile doc merge note:", err);
  }

  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("cherry_remote_reset_broadcast", { detail: commandPayload }));
  }

  return nonce;
}

export function subscribeToRemoteResetSignal(
  studentId: string,
  onReset: (cmd: RemoteResetCommand) => void
): () => void {
  if (
    !studentId ||
    !auth.currentUser ||
    studentId.startsWith("local_") ||
    studentId.startsWith("test_")
  ) {
    return () => {};
  }

  try {
    const cmdRef = doc(db, COMMANDS_COLLECTION, studentId);
    const unsub = onSnapshot(
      cmdRef,
      (snapshot) => {
        if (!snapshot.exists()) return;
        const data = snapshot.data() as any;
        if (!data?.nonce) return;

        const lastNonce = safeGetItem(LAST_RESET_NONCE_KEY);
        if (lastNonce === data.nonce) {
          return; // Already applied
        }

        onReset({
          nonce: data.nonce,
          studentId: data.studentId || studentId,
          studentName: data.studentName,
          action: data.action || "cache_reset",
          reason: data.reason,
          requestedAt: data.requestedAt || Date.now(),
          requestedBy: data.requestedBy || "Admin",
        });
      },
      (error) => {
        console.warn("[RemoteResetService] Snapshot warning:", error);
      }
    );

    return () => unsub();
  } catch (err) {
    console.warn("[RemoteResetService] Listener subscription note:", err);
    return () => {};
  }
}

export function executeClientCachePurge(action: RemoteResetAction, nonce: string) {
  if (typeof window === "undefined") return;

  // Safe keys that must NEVER be deleted (user auth tokens, admin credentials)
  const PRESERVED_PREFIXES = ["firebase:authUser", "cherry_admin_emails", "google_oauth"];

  try {
    // 1. Clear session storage completely
    window.sessionStorage.clear();

    // 2. Clear corrupted local storage keys
    const keysToRemove: string[] = [];
    for (let i = 0; i < window.localStorage.length; i++) {
      const key = window.localStorage.key(i);
      if (!key) continue;

      const isPreserved = PRESERVED_PREFIXES.some((prefix) => key.startsWith(prefix));
      if (!isPreserved) {
        if (
          action === "full_refresh" ||
          key.includes("board") ||
          key.includes("snapshot") ||
          key.includes("dialogue") ||
          key.includes("session") ||
          key.includes("draft") ||
          key.includes("activeTopic")
        ) {
          keysToRemove.push(key);
        }
      }
    }

    keysToRemove.forEach((k) => window.localStorage.removeItem(k));
    safeSetItem(LAST_RESET_NONCE_KEY, nonce);

    // Dispatch global resync event so existing hooks reload fresh data
    window.dispatchEvent(new CustomEvent("cherry_cloud_resync_needed"));
  } catch (err) {
    console.warn("[RemoteResetService] Purge note:", err);
  }
}
