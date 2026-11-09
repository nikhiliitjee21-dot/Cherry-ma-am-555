/**
 * studentSuspensionService.ts
 * Real-time Firestore service for freezing, suspending and reactivating student accounts
 * Domain: Student Administration (< 150 LOC)
 */
import { doc, setDoc, onSnapshot, serverTimestamp } from "firebase/firestore";
import { db, auth } from "../lib/firebase";

export interface StudentSuspensionData {
  isSuspended: boolean;
  suspensionReason?: string;
  suspendedAt?: any;
  suspendedBy?: string;
}

function dispatchLocalSuspensionEvent(studentId: string, data: StudentSuspensionData) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("cherry_student_suspension_change", {
        detail: { studentId, ...data },
      })
    );
  }
}

/**
 * Suspend/freeze a student account with an explicit reason
 */
export async function suspendStudentAccount(
  studentId: string,
  reason: string,
  adminEmail: string = "admin@cherryai.com"
): Promise<void> {
  if (!studentId) return;

  const payload: StudentSuspensionData = {
    isSuspended: true,
    suspensionReason: reason.trim() || "Account administratively frozen for review",
    suspendedBy: adminEmail,
  };

  dispatchLocalSuspensionEvent(studentId, payload);

  try {
    const studentRef = doc(db, "studentProfiles", studentId);
    await setDoc(
      studentRef,
      {
        ...payload,
        suspendedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
  } catch (err) {
    console.warn("[SuspensionService] Suspend failed in Firestore:", err);
    throw err;
  }
}

/**
 * Reactivate a previously suspended student account
 */
export async function reactivateStudentAccount(studentId: string): Promise<void> {
  if (!studentId) return;

  const payload: StudentSuspensionData = {
    isSuspended: false,
    suspensionReason: "",
    suspendedBy: "",
  };

  dispatchLocalSuspensionEvent(studentId, payload);

  try {
    const studentRef = doc(db, "studentProfiles", studentId);
    await setDoc(
      studentRef,
      {
        isSuspended: false,
        suspensionReason: "",
        suspendedAt: null,
        suspendedBy: null,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
  } catch (err) {
    console.warn("[SuspensionService] Reactivation failed in Firestore:", err);
    throw err;
  }
}

/**
 * Subscribe to real-time suspension state for a student
 */
export function subscribeToStudentSuspension(
  studentId: string,
  callback: (data: StudentSuspensionData) => void
): () => void {
  if (!studentId) {
    callback({ isSuspended: false });
    return () => {};
  }

  // 1. Listen to window event
  const handleLocal = (e: any) => {
    if (e.detail?.studentId === studentId) {
      callback({
        isSuspended: !!e.detail.isSuspended,
        suspensionReason: e.detail.suspensionReason,
      });
    }
  };
  if (typeof window !== "undefined") {
    window.addEventListener("cherry_student_suspension_change", handleLocal);
  }

  // 2. Real-time Firestore onSnapshot (only when signed into Firebase Auth)
  const isLocalOrTest =
    !auth.currentUser ||
    studentId.startsWith("local_") ||
    studentId.startsWith("test_");

  if (isLocalOrTest) {
    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("cherry_student_suspension_change", handleLocal);
      }
    };
  }

  try {
    const studentRef = doc(db, "studentProfiles", studentId);
    const unsub = onSnapshot(
      studentRef,
      (snap) => {
        if (snap.exists()) {
          const d = snap.data();
          callback({
            isSuspended: !!d.isSuspended,
            suspensionReason: d.suspensionReason || "",
            suspendedAt: d.suspendedAt,
            suspendedBy: d.suspendedBy,
          });
        } else {
          callback({ isSuspended: false });
        }
      },
      (err) => {
        console.warn("[SuspensionService] onSnapshot error:", err);
      }
    );

    return () => {
      unsub();
      if (typeof window !== "undefined") {
        window.removeEventListener("cherry_student_suspension_change", handleLocal);
      }
    };
  } catch {
    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("cherry_student_suspension_change", handleLocal);
      }
    };
  }
}
