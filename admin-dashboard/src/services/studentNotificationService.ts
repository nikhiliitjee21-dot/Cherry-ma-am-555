/**
 * studentNotificationService.ts
 * Real-time 1:1 direct notification service between Administrator and individual students
 * Domain: Student Notifications (< 150 LOC)
 */
import {
  collection,
  doc,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  where,
  orderBy,
  serverTimestamp,
  getDocs,
} from "firebase/firestore";
import { db, auth } from "../lib/firebase";
import { StudentPrivateNotification, StudentNotificationType } from "../types";

const NOTIF_COLLECTION = "student_direct_notifications";

function dispatchNotificationEvent(studentId: string) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("cherry_student_direct_notifs_sync", { detail: { studentId } }));
  }
}

export async function sendDirectStudentNotification(params: {
  studentId: string;
  studentName?: string;
  studentEmail?: string;
  title: string;
  message: string;
  type?: StudentNotificationType;
  actionText?: string;
  actionLink?: string;
  senderEmail?: string;
  senderName?: string;
}): Promise<string> {
  const notifId = `notif_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  const notifRef = doc(db, NOTIF_COLLECTION, notifId);

  const payload = {
    id: notifId,
    studentId: params.studentId,
    studentName: params.studentName || "Student",
    studentEmail: params.studentEmail || "",
    title: params.title.trim(),
    message: params.message.trim(),
    type: params.type || "general",
    actionText: params.actionText?.trim() || undefined,
    actionLink: params.actionLink?.trim() || undefined,
    isRead: false,
    senderName: params.senderName || "Admin Office",
    senderEmail: params.senderEmail || "admin@cherryai.com",
    createdAt: Date.now(),
    serverCreatedAt: serverTimestamp(),
  };

  await setDoc(notifRef, payload);
  dispatchNotificationEvent(params.studentId);
  return notifId;
}

export function subscribeToStudentPrivateNotifications(
  studentId: string,
  callback: (notifications: StudentPrivateNotification[]) => void
): () => void {
  if (
    !studentId ||
    !auth.currentUser ||
    studentId.startsWith("local_") ||
    studentId.startsWith("test_")
  ) {
    callback([]);
    return () => {};
  }

  // 1. Snapshot query for real-time updates
  try {
    const colRef = collection(db, NOTIF_COLLECTION);
    const q = query(colRef, where("studentId", "==", studentId));

    const unsub = onSnapshot(
      q,
      (snapshot) => {
        const notifs: StudentPrivateNotification[] = [];
        snapshot.forEach((docSnap) => {
          const d = docSnap.data() as any;
          notifs.push({
            id: docSnap.id,
            studentId: d.studentId,
            studentName: d.studentName,
            studentEmail: d.studentEmail,
            title: d.title,
            message: d.message,
            type: d.type || "general",
            actionText: d.actionText,
            actionLink: d.actionLink,
            isRead: !!d.isRead,
            senderName: d.senderName || "Admin",
            senderEmail: d.senderEmail || "",
            createdAt: typeof d.createdAt === "number" ? d.createdAt : Date.now(),
            readAt: d.readAt,
          });
        });
        notifs.sort((a, b) => b.createdAt - a.createdAt);
        callback(notifs);
      },
      (err) => {
        console.warn("[NotificationService] onSnapshot listener warning:", err);
      }
    );

    return () => unsub();
  } catch (err) {
    console.warn("[NotificationService] Subscribe failed:", err);
    return () => {};
  }
}

export async function markNotificationAsRead(notifId: string): Promise<void> {
  if (!notifId) return;
  try {
    const docRef = doc(db, NOTIF_COLLECTION, notifId);
    await updateDoc(docRef, {
      isRead: true,
      readAt: Date.now(),
    });
  } catch (err) {
    console.warn("[NotificationService] Mark as read failed:", err);
  }
}

export async function deleteDirectNotification(notifId: string): Promise<void> {
  if (!notifId) return;
  try {
    const docRef = doc(db, NOTIF_COLLECTION, notifId);
    await deleteDoc(docRef);
  } catch (err) {
    console.warn("[NotificationService] Delete notification failed:", err);
  }
}

export async function fetchStudentDirectNotifications(studentId: string): Promise<StudentPrivateNotification[]> {
  if (!studentId) return [];
  try {
    const colRef = collection(db, NOTIF_COLLECTION);
    const q = query(colRef, where("studentId", "==", studentId));
    const snap = await getDocs(q);
    const list: StudentPrivateNotification[] = [];
    snap.forEach((d) => list.push({ id: d.id, ...(d.data() as any) }));
    list.sort((a, b) => b.createdAt - a.createdAt);
    return list;
  } catch (err) {
    console.warn("[NotificationService] Fetch failed:", err);
    return [];
  }
}
