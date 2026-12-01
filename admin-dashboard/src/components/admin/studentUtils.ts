import { StudentCRMRecord } from "./types";
import { StudentSubscriptionRecord } from "../../utils/subscriptionStore";

export function mergeStudentsWithSubscriptions(
  students: StudentCRMRecord[],
  studentSubscriptions: StudentSubscriptionRecord[]
): StudentCRMRecord[] {
  const list = students.map((std) => {
    const sub = studentSubscriptions.find(
      (s) =>
        s.id === std.id ||
        (std.email && s.studentEmail && s.studentEmail.toLowerCase() === std.email.toLowerCase()) ||
        (std.phone && s.studentPhone && s.phone === std.phone) ||
        s.studentName.toLowerCase() === std.name.toLowerCase()
    );
    if (sub) {
      return {
        ...std,
        isPro: sub.isPro,
        subscriptionStatus: sub.status,
        subscriptionPlan: sub.planName,
        subscriptionExpires: sub.expiresAt ? new Date(sub.expiresAt).toLocaleDateString() : std.subscriptionExpires,
        utrNumber: sub.utrNumber || std.utrNumber,
        paymentAmount: sub.amountINR || std.paymentAmount,
        submittedAt: sub.submittedAt || std.submittedAt,
        approvedBy: sub.approvedBy || std.approvedBy,
        notes: sub.notes || std.notes,
        phone: std.phone || sub.studentPhone,
        isManualAdminProvisioned: std.isManualAdminProvisioned || sub.isManualAdminProvisioned || false,
      };
    }
    return {
      ...std,
      isPro: std.isPro ?? false,
      subscriptionStatus: std.subscriptionStatus ?? "free",
      subscriptionPlan: std.subscriptionPlan ?? "Free Tier",
    };
  });

  studentSubscriptions.forEach((sub) => {
    const already = list.some(
      (s) =>
        s.id === sub.id ||
        (s.email && sub.studentEmail && s.email.toLowerCase() === sub.studentEmail.toLowerCase()) ||
        (s.phone && sub.studentPhone && s.phone === sub.studentPhone) ||
        s.name.toLowerCase() === sub.studentName.toLowerCase()
    );
    if (!already) {
      list.unshift({
        id: sub.id,
        name: sub.studentName,
        email: sub.studentEmail,
        phone: sub.studentPhone,
        grade: sub.grade || "Class 10",
        board: sub.board || "CBSE",
        subject: sub.subject || "Science",
        mediumOfLearning: sub.mediumOfLearning || "Hinglish",
        updatedAt: sub.submittedAt || "Just now",
        totalSessions: 1,
        totalQuizzes: 0,
        quizAccuracy: 100,
        weakTopics: [],
        strongTopics: [sub.subject || "All Subjects"],
        isRealFirestoreUser: true,
        notesCount: 0,
        isPro: sub.isPro,
        subscriptionStatus: sub.status,
        subscriptionPlan: sub.planName,
        subscriptionExpires: sub.expiresAt ? new Date(sub.expiresAt).toLocaleDateString() : undefined,
        utrNumber: sub.utrNumber,
        paymentAmount: sub.amountINR || 0,
        submittedAt: sub.submittedAt,
        approvedBy: sub.approvedBy,
        notes: sub.notes,
        isManualAdminProvisioned: sub.isManualAdminProvisioned || true,
        isSuspended: (sub.status as string) === "suspended",
        suspensionReason: (sub.status as string) === "suspended" ? sub.notes || "Administrative freeze" : undefined,
      });
    }
  });

  return list;
}
