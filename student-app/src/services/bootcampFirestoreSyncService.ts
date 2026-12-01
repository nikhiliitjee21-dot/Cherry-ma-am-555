/**
 * bootcampFirestoreSyncService.ts
 * Real-Time Multi-Device Cloud Synchronization for CBSE Class 10 Bootcamp Question Bank.
 * Synchronizes:
 * 1. 30 Blueprint Mother Questions (2M, 3M, 5M)
 * 2. Section E 4-Mark Case Studies
 * 3. Section A 20-MCQs & Assertion-Reasoning Drills
 * 4. 10-Minute Formula Speed Sprint Questions
 * 5. Day 1–5 Proof Masterclass Forensic Curriculums
 * 
 * Architecture:
 * - Offline-First: Instant loads from localStorage cache.
 * - Real-Time Multi-Device Listener: onSnapshot listener updates student devices live when Admin publishes.
 * - Zero Layout Shift: Smooth reactive updates with notifyBootcampQuestionsChanged().
 */
import {
  doc,
  getDoc,
  setDoc,
  onSnapshot,
  Unsubscribe,
  serverTimestamp,
} from "firebase/firestore";
import { db, auth } from "../lib/firebase";
import {
  getAdminQuestions,
  getAdminCaseStudies,
  getAdminSecAMcqs,
  getAdminSprintQuestions,
  getAdminDayPlans,
  STORAGE_KEY_QUESTIONS,
  STORAGE_KEY_CASE_STUDIES,
  STORAGE_KEY_SEC_A,
  STORAGE_KEY_SPRINT,
  STORAGE_KEY_MASTERCLASS,
  notifyBootcampQuestionsChanged,
  AdminQuestionItem,
  AdminCaseStudyItem,
  AdminSecAMcqItem,
  AdminSprintItem,
  AdminDayPlanItem,
} from "./adminQuestionBankService";

export const BOOTCAMP_FIRESTORE_COLLECTION = "bootcamp_questions_bank";
export const STORAGE_KEY_CLOUD_LAST_SYNCED = "eduract_bootcamp_cloud_last_synced_v1";
export const STORAGE_KEY_CLOUD_LAST_PUBLISHED = "eduract_bootcamp_cloud_last_published_v1";

export type CloudSyncState = "synced" | "unsaved_changes" | "syncing" | "offline" | "error";

export interface CloudSyncInfo {
  status: CloudSyncState;
  lastSyncedAt: string | null;
  lastPublishedAt: string | null;
  pendingChangesCount: number;
  errorMessage?: string;
}

// Global in-memory listener references
let activeMetadataUnsubscribe: Unsubscribe | null = null;
let activeStatusListeners: Set<(info: CloudSyncInfo) => void> = new Set();
let currentSyncInfo: CloudSyncInfo = {
  status: "synced",
  lastSyncedAt: typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEY_CLOUD_LAST_SYNCED) : null,
  lastPublishedAt: typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEY_CLOUD_LAST_PUBLISHED) : null,
  pendingChangesCount: 0,
};

function notifyStatusSubscribers(newInfo: Partial<CloudSyncInfo>) {
  currentSyncInfo = { ...currentSyncInfo, ...newInfo };
  activeStatusListeners.forEach((listener) => {
    try {
      listener(currentSyncInfo);
    } catch (e) {
      console.warn("[FirestoreSync] Error in status subscriber:", e);
    }
  });
}

/**
 * Publishes the complete current Admin Question Bank to Firebase Firestore.
 * Updates all 5 category documents + metadata document.
 */
export async function publishBootcampToCloud(): Promise<{
  success: boolean;
  publishedAt?: string;
  error?: string;
}> {
  if (!db) {
    const error = "Firestore database connection is unavailable.";
    notifyStatusSubscribers({ status: "error", errorMessage: error });
    return { success: false, error };
  }

  notifyStatusSubscribers({ status: "syncing", errorMessage: undefined });

  try {
    const questions = getAdminQuestions();
    const caseStudies = getAdminCaseStudies();
    const secAMcqs = getAdminSecAMcqs();
    const sprintQuestions = getAdminSprintQuestions();
    const dayPlans = getAdminDayPlans();

    const nowIso = new Date().toISOString();
    const userEmail = auth.currentUser?.email || "admin";

    // 1. Blueprints doc
    await setDoc(doc(db, BOOTCAMP_FIRESTORE_COLLECTION, "blueprints"), {
      questions,
      updatedAt: nowIso,
      publishedBy: userEmail,
      serverTime: serverTimestamp(),
    });

    // 2. Case Studies doc
    await setDoc(doc(db, BOOTCAMP_FIRESTORE_COLLECTION, "case_studies"), {
      caseStudies,
      updatedAt: nowIso,
      publishedBy: userEmail,
      serverTime: serverTimestamp(),
    });

    // 3. Section A MCQs doc
    await setDoc(doc(db, BOOTCAMP_FIRESTORE_COLLECTION, "sec_a_mcqs"), {
      secAMcqs,
      updatedAt: nowIso,
      publishedBy: userEmail,
      serverTime: serverTimestamp(),
    });

    // 4. Speed Sprint doc
    await setDoc(doc(db, BOOTCAMP_FIRESTORE_COLLECTION, "speed_sprint"), {
      sprintQuestions,
      updatedAt: nowIso,
      publishedBy: userEmail,
      serverTime: serverTimestamp(),
    });

    // 5. Day Masterclass Plans doc
    await setDoc(doc(db, BOOTCAMP_FIRESTORE_COLLECTION, "day_plans"), {
      dayPlans,
      updatedAt: nowIso,
      publishedBy: userEmail,
      serverTime: serverTimestamp(),
    });

    // 6. Global Metadata doc
    await setDoc(doc(db, BOOTCAMP_FIRESTORE_COLLECTION, "metadata"), {
      version: "2.1",
      lastPublishedAt: nowIso,
      publishedBy: userEmail,
      totalBlueprints: questions.length,
      totalCaseStudies: caseStudies.length,
      totalSecAMcqs: secAMcqs.length,
      totalSprint: sprintQuestions.length,
      totalDayPlans: dayPlans.length,
      serverTime: serverTimestamp(),
    });

    // Update local cache sync timestamps
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY_CLOUD_LAST_PUBLISHED, nowIso);
      localStorage.setItem(STORAGE_KEY_CLOUD_LAST_SYNCED, nowIso);
    }

    notifyStatusSubscribers({
      status: "synced",
      lastPublishedAt: nowIso,
      lastSyncedAt: nowIso,
      pendingChangesCount: 0,
      errorMessage: undefined,
    });

    return { success: true, publishedAt: nowIso };
  } catch (err: any) {
    console.error("[FirestoreSync] Publish failed:", err);
    const errorMsg = err?.message || "Failed to publish questions to Firestore.";
    notifyStatusSubscribers({ status: "error", errorMessage: errorMsg });
    return { success: false, error: errorMsg };
  }
}

/**
 * Manually fetches the latest published questions from Firestore
 * and safely updates localStorage + dispatches event.
 */
export async function pullBootcampFromCloud(): Promise<{
  success: boolean;
  totalUpdated?: number;
  error?: string;
}> {
  if (!db) {
    return { success: false, error: "Firestore is not initialized." };
  }

  notifyStatusSubscribers({ status: "syncing", errorMessage: undefined });

  try {
    const [metaSnap, bpSnap, csSnap, mcqSnap, sprintSnap, plansSnap] = await Promise.all([
      getDoc(doc(db, BOOTCAMP_FIRESTORE_COLLECTION, "metadata")),
      getDoc(doc(db, BOOTCAMP_FIRESTORE_COLLECTION, "blueprints")),
      getDoc(doc(db, BOOTCAMP_FIRESTORE_COLLECTION, "case_studies")),
      getDoc(doc(db, BOOTCAMP_FIRESTORE_COLLECTION, "sec_a_mcqs")),
      getDoc(doc(db, BOOTCAMP_FIRESTORE_COLLECTION, "speed_sprint")),
      getDoc(doc(db, BOOTCAMP_FIRESTORE_COLLECTION, "day_plans")),
    ]);

    let totalUpdated = 0;
    const metaData = metaSnap.data();
    const lastPublishedAt = metaData?.lastPublishedAt || new Date().toISOString();

    if (bpSnap.exists()) {
      const data = bpSnap.data()?.questions as AdminQuestionItem[];
      if (Array.isArray(data)) {
        localStorage.setItem(STORAGE_KEY_QUESTIONS, JSON.stringify(data));
        totalUpdated += data.length;
      }
    }

    if (csSnap.exists()) {
      const data = csSnap.data()?.caseStudies as AdminCaseStudyItem[];
      if (Array.isArray(data)) {
        localStorage.setItem(STORAGE_KEY_CASE_STUDIES, JSON.stringify(data));
        totalUpdated += data.length;
      }
    }

    if (mcqSnap.exists()) {
      const data = mcqSnap.data()?.secAMcqs as AdminSecAMcqItem[];
      if (Array.isArray(data)) {
        localStorage.setItem(STORAGE_KEY_SEC_A, JSON.stringify(data));
        totalUpdated += data.length;
      }
    }

    if (sprintSnap.exists()) {
      const data = sprintSnap.data()?.sprintQuestions as AdminSprintItem[];
      if (Array.isArray(data)) {
        localStorage.setItem(STORAGE_KEY_SPRINT, JSON.stringify(data));
        totalUpdated += data.length;
      }
    }

    if (plansSnap.exists()) {
      const data = plansSnap.data()?.dayPlans as AdminDayPlanItem[];
      if (Array.isArray(data)) {
        localStorage.setItem(STORAGE_KEY_MASTERCLASS, JSON.stringify(data));
        totalUpdated += data.length;
      }
    }

    const nowIso = new Date().toISOString();
    localStorage.setItem(STORAGE_KEY_CLOUD_LAST_SYNCED, nowIso);
    if (metaData?.lastPublishedAt) {
      localStorage.setItem(STORAGE_KEY_CLOUD_LAST_PUBLISHED, metaData.lastPublishedAt);
    }

    notifyBootcampQuestionsChanged();

    notifyStatusSubscribers({
      status: "synced",
      lastSyncedAt: nowIso,
      lastPublishedAt: metaData?.lastPublishedAt || currentSyncInfo.lastPublishedAt,
      pendingChangesCount: 0,
      errorMessage: undefined,
    });

    return { success: true, totalUpdated };
  } catch (err: any) {
    console.error("[FirestoreSync] Pull from cloud failed:", err);
    const errorMsg = err?.message || "Failed to pull question bank from Firestore.";
    notifyStatusSubscribers({ status: "error", errorMessage: errorMsg });
    return { success: false, error: errorMsg };
  }
}

/**
 * Initializes a real-time Firestore listener that silently listens for
 * published updates from the Admin. Whenever an Admin publishes a change,
 * all subscribed devices immediately receive and apply it without reloading.
 */
export function initBootcampCloudLiveSync(): () => void {
  if (typeof window === "undefined" || !db) {
    return () => {};
  }

  // Avoid duplicate listeners
  if (activeMetadataUnsubscribe) {
    return activeMetadataUnsubscribe;
  }

  try {
    const metaRef = doc(db, BOOTCAMP_FIRESTORE_COLLECTION, "metadata");

    activeMetadataUnsubscribe = onSnapshot(
      metaRef,
      (docSnap) => {
        if (!docSnap.exists()) {
          return;
        }

        const data = docSnap.data();
        const cloudPublishedAt = data?.lastPublishedAt;
        const localSyncedAt = localStorage.getItem(STORAGE_KEY_CLOUD_LAST_SYNCED);

        // If cloud was published more recently than our last local sync, pull the new data
        if (cloudPublishedAt && (!localSyncedAt || new Date(cloudPublishedAt) > new Date(localSyncedAt))) {
          pullBootcampFromCloud().catch((err) => {
            console.warn("[FirestoreSync] Background pull failed:", err);
          });
        }
      },
      (error) => {
        console.warn("[FirestoreSync] Realtime snapshot listener warning:", error.message);
        notifyStatusSubscribers({ status: "offline", errorMessage: error.message });
      }
    );
  } catch (err) {
    console.warn("[FirestoreSync] Unable to start realtime listener:", err);
  }

  return () => {
    if (activeMetadataUnsubscribe) {
      activeMetadataUnsubscribe();
      activeMetadataUnsubscribe = null;
    }
  };
}

/**
 * Subscribes to sync status changes for UI badges and indicator buttons.
 */
export function subscribeToSyncStatus(listener: (info: CloudSyncInfo) => void): () => void {
  activeStatusListeners.add(listener);
  listener(currentSyncInfo);
  return () => {
    activeStatusListeners.delete(listener);
  };
}

/**
 * Gets current sync status snapshot.
 */
export function getSyncStatusSnapshot(): CloudSyncInfo {
  return currentSyncInfo;
}
