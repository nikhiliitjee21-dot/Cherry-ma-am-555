/**
 * cloudSubscriptionListener.ts
 * Real-time Firestore synchronization for Student Subscriptions & UTR submissions
 * Domain: Monetization & Subscription Store (< 150 LOC)
 */
import { collection, onSnapshot, getDocs, query, orderBy, limit } from "firebase/firestore";
import { db } from "../../lib/firebase";
import { StudentSubscriptionRecord } from "./subscriptionTypes";
import { getStudentSubscriptions, saveStudentSubscriptions } from "./studentSubscriptionService";

/**
 * Merge cloud subscription records with local storage cache to ensure zero loss
 */
export function mergeCloudAndLocalSubscriptions(
  cloudRecords: StudentSubscriptionRecord[],
  localRecords: StudentSubscriptionRecord[]
): StudentSubscriptionRecord[] {
  const map = new Map<string, StudentSubscriptionRecord>();

  // Add local records first
  localRecords.forEach((rec) => {
    const key = rec.id || rec.studentId || "";
    if (key) map.set(key, rec);
  });

  // Cloud records take precedence as source of truth
  cloudRecords.forEach((rec) => {
    const key = rec.id || rec.studentId || "";
    if (key) map.set(key, { ...map.get(key), ...rec });
  });

  return Array.from(map.values()).sort((a, b) => {
    const tA = (a.updatedAt && typeof a.updatedAt === "number") ? a.updatedAt : 0;
    const tB = (b.updatedAt && typeof b.updatedAt === "number") ? b.updatedAt : 0;
    return tB - tA;
  });
}

/**
 * Real-time listener for Firestore student_subscriptions collection.
 * Triggers callback immediately on any cloud update, UTR submission, or admin approval.
 */
export function subscribeToCloudStudentSubscriptions(
  callback: (records: StudentSubscriptionRecord[]) => void
): () => void {
  try {
    const subColRef = collection(db, "student_subscriptions");
    const q = query(subColRef, limit(100));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const cloudRecords: StudentSubscriptionRecord[] = [];
        snapshot.forEach((docSnap) => {
          const data = docSnap.data();
          cloudRecords.push({
            id: docSnap.id,
            studentId: data.studentId || docSnap.id,
            studentName: data.studentName || "Scholar",
            studentEmail: data.studentEmail,
            grade: data.grade || "Class 10",
            board: data.board || "CBSE Board",
            subject: data.subject || "Science",
            mediumOfLearning: data.mediumOfLearning || "Hinglish",
            planId: data.planId || "semiannual_149",
            planName: data.planName || "Pro Plan",
            amountINR: data.amountINR ?? data.price ?? 149,
            status: data.status || "pending_verification",
            startDate: data.startDate,
            expiryDate: data.expiryDate,
            utrNumber: data.utrNumber,
            approvedBy: data.approvedBy,
            notes: data.notes,
            updatedAt: data.updatedAt ? (typeof data.updatedAt === "number" ? data.updatedAt : Date.now()) : Date.now(),
            isPro: data.isPro ?? (data.status === "active"),
          });
        });

        const local = getStudentSubscriptions();
        const merged = mergeCloudAndLocalSubscriptions(cloudRecords, local);
        saveStudentSubscriptions(merged);
        callback(merged);
      },
      (error) => {
        console.warn("[CloudSubscriptionListener] Snapshot error, using local store:", error);
        callback(getStudentSubscriptions());
      }
    );

    return unsubscribe;
  } catch (err) {
    console.warn("[CloudSubscriptionListener] Listener setup failed:", err);
    callback(getStudentSubscriptions());
    return () => {};
  }
}

/**
 * One-off fetch of student subscriptions from Firestore
 */
export async function fetchCloudSubscriptionsOnce(): Promise<StudentSubscriptionRecord[]> {
  try {
    const subColRef = collection(db, "student_subscriptions");
    const q = query(subColRef, limit(100));
    const snapshot = await getDocs(q);
    const cloudRecords: StudentSubscriptionRecord[] = [];

    snapshot.forEach((docSnap) => {
      const data = docSnap.data();
      cloudRecords.push({
        id: docSnap.id,
        studentId: data.studentId || docSnap.id,
        studentName: data.studentName || "Scholar",
        studentEmail: data.studentEmail,
        grade: data.grade || "Class 10",
        board: data.board || "CBSE Board",
        planId: data.planId || "semiannual_149",
        planName: data.planName || "Pro Plan",
        amountINR: data.amountINR ?? data.price ?? 149,
        status: data.status || "pending_verification",
        startDate: data.startDate,
        expiryDate: data.expiryDate,
        utrNumber: data.utrNumber,
        approvedBy: data.approvedBy,
        isPro: data.isPro ?? (data.status === "active"),
      });
    });

    const local = getStudentSubscriptions();
    const merged = mergeCloudAndLocalSubscriptions(cloudRecords, local);
    saveStudentSubscriptions(merged);
    return merged;
  } catch (err) {
    console.warn("[CloudSubscriptionListener] One-off fetch failed:", err);
    return getStudentSubscriptions();
  }
}
