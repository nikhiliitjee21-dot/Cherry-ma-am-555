/**
 * studentCrmNotesService.ts
 * Service for Admin Internal Staff Notes, Bonus Validity Grants & CSV Export (< 170 LOC)
 * Domain: Student Administration CRM
 */
import {
  collection,
  doc,
  setDoc,
  deleteDoc,
  onSnapshot,
  query,
  where,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../lib/firebase";
import { StudentCrmNote, CrmNoteTag, CrmNotePriority } from "../types";
import { StudentCRMRecord } from "../components/admin/types";

const CRM_NOTES_COLLECTION = "student_crm_notes";
const SUBSCRIPTIONS_COLLECTION = "student_subscriptions";

export async function addStudentCrmNote(params: {
  studentId: string;
  studentName?: string;
  tag: CrmNoteTag;
  content: string;
  priority?: CrmNotePriority;
  followUpDate?: string;
  authorEmail?: string;
  authorName?: string;
}): Promise<string> {
  const noteId = `crm_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  const noteRef = doc(db, CRM_NOTES_COLLECTION, noteId);

  const payload = {
    id: noteId,
    studentId: params.studentId,
    studentName: params.studentName || "Student",
    authorEmail: params.authorEmail || "admin@cherryai.com",
    authorName: params.authorName || "Staff Admin",
    tag: params.tag,
    content: params.content.trim(),
    priority: params.priority || "normal",
    followUpDate: params.followUpDate || "",
    createdAt: Date.now(),
    serverCreatedAt: serverTimestamp(),
  };

  await setDoc(noteRef, payload);
  return noteId;
}

export function subscribeToStudentCrmNotes(
  studentId: string,
  callback: (notes: StudentCrmNote[]) => void
): () => void {
  if (!studentId) {
    callback([]);
    return () => {};
  }

  try {
    const colRef = collection(db, CRM_NOTES_COLLECTION);
    const q = query(colRef, where("studentId", "==", studentId));

    const unsub = onSnapshot(
      q,
      (snapshot) => {
        const notes: StudentCrmNote[] = [];
        snapshot.forEach((docSnap) => {
          const d = docSnap.data() as any;
          notes.push({
            id: docSnap.id,
            studentId: d.studentId,
            studentName: d.studentName,
            authorEmail: d.authorEmail || "Admin",
            authorName: d.authorName || "Staff",
            tag: d.tag || "general",
            content: d.content || "",
            priority: d.priority || "normal",
            followUpDate: d.followUpDate,
            createdAt: typeof d.createdAt === "number" ? d.createdAt : Date.now(),
          });
        });
        notes.sort((a, b) => b.createdAt - a.createdAt);
        callback(notes);
      },
      (err) => console.warn("[CrmNotesService] Snapshot note:", err)
    );

    return () => unsub();
  } catch (err) {
    console.warn("[CrmNotesService] Subscribe note:", err);
    return () => {};
  }
}

export async function deleteStudentCrmNote(noteId: string): Promise<void> {
  if (!noteId) return;
  try {
    const noteRef = doc(db, CRM_NOTES_COLLECTION, noteId);
    await deleteDoc(noteRef);
  } catch (err) {
    console.warn("[CrmNotesService] Delete note error:", err);
  }
}

export async function grantBonusProValidity(params: {
  studentId: string;
  studentName?: string;
  bonusDays: number;
  reason: string;
  adminEmail: string;
  currentExpiresAt?: number;
}): Promise<{ newExpiresAt: number }> {
  const now = Date.now();
  const baseTimestamp =
    params.currentExpiresAt && params.currentExpiresAt > now ? params.currentExpiresAt : now;
  const newExpiresAt = baseTimestamp + params.bonusDays * 24 * 60 * 60 * 1000;

  const subRef = doc(db, SUBSCRIPTIONS_COLLECTION, params.studentId);
  await setDoc(
    subRef,
    {
      userId: params.studentId,
      status: "active",
      planId: `bonus_${params.bonusDays}d`,
      expiresAt: newExpiresAt,
      lastBonusGrantedDays: params.bonusDays,
      lastBonusGrantedReason: params.reason,
      lastBonusGrantedBy: params.adminEmail,
      updatedAt: now,
      serverUpdatedAt: serverTimestamp(),
    },
    { merge: true }
  );

  // Automatically record an internal CRM note
  await addStudentCrmNote({
    studentId: params.studentId,
    studentName: params.studentName,
    tag: "academic_intervention",
    content: `🎁 Granted +${params.bonusDays} days bonus Pro access. Reason: "${params.reason}". New expiry: ${new Date(
      newExpiresAt
    ).toLocaleDateString()}`,
    priority: "normal",
    authorEmail: params.adminEmail,
    authorName: "Administrator",
  });

  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("cherry_subscription_granted", {
        detail: { studentId: params.studentId, newExpiresAt },
      })
    );
  }

  return { newExpiresAt };
}

export function exportStudentsToCSV(students: StudentCRMRecord[], filename = "cherry_students.csv") {
  if (!students || students.length === 0) return;

  const headers = [
    "Student ID",
    "Name",
    "Email",
    "Phone",
    "Grade",
    "Subject",
    "Board",
    "Medium",
    "Pro Status",
    "Plan",
    "Expiry Date",
    "Suspended",
    "Accuracy %",
    "Total Quizzes",
    "Sessions",
  ];

  const rows = students.map((s) => [
    `"${s.id}"`,
    `"${(s.name || "").replace(/"/g, '""')}"`,
    `"${(s.email || "").replace(/"/g, '""')}"`,
    `"${(s.phone || "").replace(/"/g, '""')}"`,
    `"${s.grade || ""}"`,
    `"${s.subject || ""}"`,
    `"${s.board || ""}"`,
    `"${s.mediumOfLearning || ""}"`,
    `"${s.subscriptionStatus || "free"}"`,
    `"${s.planId || ""}"`,
    `"${s.subscriptionExpires || "N/A"}"`,
    `"${s.isSuspended ? "YES" : "NO"}"`,
    `"${s.quizAccuracy || 0}%"`,
    `"${s.totalQuizzes || 0}"`,
    `"${s.totalSessions || 0}"`,
  ]);

  const csvContent = "\uFEFF" + [headers.join(","), ...rows.map((r) => r.join(","))].join("\r\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
