import { useState, useEffect, useMemo, useCallback } from "react";
import {
  getStudentSubscriptions,
  approveStudentSubscription,
  revokeStudentSubscription,
  extendStudentSubscription,
  saveStudentSubscriptionToCloud,
  subscribeToCloudStudentSubscriptions,
  fetchCloudSubscriptionsOnce,
  StudentSubscriptionRecord,
  SubscriptionPlan,
} from "../../../utils/subscriptionStore";
import { db } from "../../../lib/firebase";
import { collection, getDocs, query, limit } from "firebase/firestore";
import { StudentCRMRecord, SAMPLE_STUDENTS } from "../types";
import { mergeStudentsWithSubscriptions } from "../studentUtils";

interface UseAdminStudentsStateProps {
  currentUser: any;
  studentDetails?: {
    name: string;
    grade: string;
    subject: string;
    board?: string;
    mediumOfLearning?: string;
  };
  plans: SubscriptionPlan[];
  onToast?: (message: string, type?: "success" | "error" | "info" | "warning") => void;
}

export function useAdminStudentsState({
  currentUser,
  studentDetails,
  plans,
  onToast,
}: UseAdminStudentsStateProps) {
  const [students, setStudents] = useState<StudentCRMRecord[]>(SAMPLE_STUDENTS);
  const [isLoadingStudents, setIsLoadingStudents] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [gradeFilter, setGradeFilter] = useState<string>("All");
  const [boardFilter, setBoardFilter] = useState<string>("All");
  const [statusFilter, setStatusFilter] = useState<"All" | "pending_verification" | "active" | "free" | "suspended">("All");

  const [selectedStudentForModal, setSelectedStudentForModal] = useState<StudentCRMRecord | null>(null);
  const [managingSubStudent, setManagingSubStudent] = useState<StudentCRMRecord | null>(null);
  const [selectedPlanForApproval, setSelectedPlanForApproval] = useState<string>("semiannual_149");
  const [approvalNotesInput, setApprovalNotesInput] = useState<string>("");
  const [isProcessingAction, setIsProcessingAction] = useState(false);
  const [copiedUtrId, setCopiedUtrId] = useState<string | null>(null);
  const [receiptModalSub, setReceiptModalSub] = useState<StudentSubscriptionRecord | null>(null);
  const [showManualOnboardModal, setShowManualOnboardModal] = useState(false);

  const [studentSubscriptions, setStudentSubscriptions] = useState<StudentSubscriptionRecord[]>(() =>
    getStudentSubscriptions()
  );

  const fetchSubscriptionsFromStorage = useCallback(() => getStudentSubscriptions(), []);

  const handleCopyUtr = (utr: string) => {
    if (!utr) return;
    navigator.clipboard.writeText(utr);
    setCopiedUtrId(utr);
    onToast?.(`Copied UTR: ${utr} 📋`, "info");
    setTimeout(() => setCopiedUtrId(null), 2500);
  };

  const handleExportAudit = () => {
    const headers = "ID,Name,Grade,Board,Subject,Plan,Amount,Status,UTR,Expiry\n";
    const rows = mergedStudents
      .map(
        (s) =>
          `"${s.id}","${s.name}","${s.grade}","${s.board}","${s.subject}","${s.subscriptionPlan || "Free"}","${s.paymentAmount || 0}","${s.subscriptionStatus || "free"}","${s.utrNumber || ""}","${s.subscriptionExpires || ""}"`
      )
      .join("\n");
    const blob = new Blob([headers + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `cherry_students_audit_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    onToast?.("Audit ledger exported successfully! 📊", "success");
  };

  const fetchStudents = useCallback(async (showNotification = false) => {
    setIsLoadingStudents(true);
    try {
      const [, querySnapshot] = await Promise.all([
        fetchCloudSubscriptionsOnce().then((subs) => setStudentSubscriptions(subs)).catch(() => {}),
        getDocs(query(collection(db, "studentProfiles"), limit(30))).catch(() => null),
      ]);
      const firestoreList: StudentCRMRecord[] = [];

      if (querySnapshot) {
        querySnapshot.forEach((docSnap) => {
          const d = docSnap.data();
          firestoreList.push({
            id: docSnap.id,
            name: d.name || "Student " + docSnap.id.slice(0, 5),
            email: d.email || undefined,
            phone: d.phone || undefined,
            grade: d.grade || "Class 10",
            board: d.board || "CBSE",
            subject: d.subject || "Science",
            mediumOfLearning: d.mediumOfLearning || "Hinglish",
            updatedAt: d.updatedAt ? (typeof d.updatedAt === "string" ? new Date(d.updatedAt).toLocaleDateString() : "Active recently") : "Active recently",
            totalSessions: typeof d.totalSessions === "number" ? d.totalSessions : 1,
            totalQuizzes: typeof d.totalQuizzes === "number" ? d.totalQuizzes : 0,
            quizAccuracy: typeof d.quizAccuracy === "number" ? d.quizAccuracy : 0,
            weakTopics: Array.isArray(d.weakTopics) && d.weakTopics.length > 0 ? d.weakTopics : ["PYQ Concept Revision"],
            strongTopics: Array.isArray(d.strongTopics) && d.strongTopics.length > 0 ? d.strongTopics : [d.subject || "Core Fundamentals"],
            isRealFirestoreUser: true,
            notesCount: d.notesCount || 3,
            isManualAdminProvisioned: d.isManualAdminProvisioned || false,
            isSuspended: !!d.isSuspended,
            suspensionReason: d.suspensionReason || undefined,
            suspendedAt: d.suspendedAt?.toDate ? d.suspendedAt.toDate().toLocaleDateString() : undefined,
            suspendedBy: d.suspendedBy || undefined,
          });
        });
      }

      if (studentDetails && studentDetails.name) {
        const exists = firestoreList.some((s) => s.name.toLowerCase() === studentDetails.name.toLowerCase());
        if (!exists) {
          firestoreList.unshift({
            id: currentUser?.uid || "current_session_student",
            name: studentDetails.name,
            email: currentUser?.email || undefined,
            grade: studentDetails.grade || "Class 10",
            board: studentDetails.board || "CBSE",
            subject: studentDetails.subject || "Science",
            mediumOfLearning: studentDetails.mediumOfLearning || "Hinglish",
            updatedAt: "Active Now",
            totalSessions: 5,
            totalQuizzes: 4,
            quizAccuracy: 90,
            weakTopics: ["Light Reflection Trigonometry"],
            strongTopics: [studentDetails.subject || "Fundamentals"],
            isRealFirestoreUser: true,
            notesCount: 4,
          });
        }
      }

      setStudents(firestoreList.length > 0 ? [...firestoreList, ...SAMPLE_STUDENTS] : SAMPLE_STUDENTS);
      if (showNotification) {
        onToast?.(`Synced ${firestoreList.length > 0 ? firestoreList.length + " live students" : "directory"} with Firestore! 🔄`, "success");
      }
    } catch (err) {
      console.warn("Firestore query note (using cached demo profiles):", err);
      setStudents(SAMPLE_STUDENTS);
    } finally {
      setIsLoadingStudents(false);
    }
  }, [currentUser, studentDetails, onToast]);

  useEffect(() => {
    const unsubCloud = subscribeToCloudStudentSubscriptions((cloudSubs) => {
      setStudentSubscriptions(cloudSubs);
    });
    const handleSubUpdate = () => setStudentSubscriptions(getStudentSubscriptions());
    window.addEventListener("cherry_student_subscriptions_updated", handleSubUpdate);
    return () => {
      unsubCloud();
      window.removeEventListener("cherry_student_subscriptions_updated", handleSubUpdate);
    };
  }, []);

  const mergedStudents = useMemo(
    () => mergeStudentsWithSubscriptions(students, studentSubscriptions),
    [students, studentSubscriptions]
  );

  const pendingUtrCount = useMemo(
    () => mergedStudents.filter((s) => s.subscriptionStatus === "pending_verification").length,
    [mergedStudents]
  );
  const activeProCount = useMemo(
    () => mergedStudents.filter((s) => s.isPro || s.subscriptionStatus === "active").length,
    [mergedStudents]
  );
  const totalVerifiedRevenue = useMemo(
    () =>
      mergedStudents
        .filter((s) => s.isPro || s.subscriptionStatus === "active")
        .reduce((sum, s) => sum + (s.paymentAmount || 149), 0),
    [mergedStudents]
  );
  const pendingRevenue = useMemo(
    () =>
      mergedStudents
        .filter((s) => s.subscriptionStatus === "pending_verification")
        .reduce((sum, s) => sum + (s.paymentAmount || 149), 0),
    [mergedStudents]
  );
  const averageOrderValue = useMemo(
    () => (activeProCount > 0 ? Math.round(totalVerifiedRevenue / activeProCount) : 0),
    [totalVerifiedRevenue, activeProCount]
  );

  const handleQuickApprove = async (student: StudentCRMRecord, planId?: string) => {
    setIsProcessingAction(true);
    try {
      const selectedPlan = plans.find((p) => p.id === planId) || plans[0];
      const updated = approveStudentSubscription({
        studentId: student.id,
        planId: selectedPlan.id,
        adminEmail: currentUser?.email || "Admin",
        studentName: student.name,
      });
      if (updated) await saveStudentSubscriptionToCloud(updated);
      setStudentSubscriptions(getStudentSubscriptions());
      onToast?.(`Activated ${selectedPlan.name} for ${student.name}! 🎉`, "success");
      setManagingSubStudent(null);
    } catch {
      onToast?.("Failed to approve subscription", "error");
    } finally {
      setIsProcessingAction(false);
    }
  };

  const handleRevoke = async (student: StudentCRMRecord) => {
    setIsProcessingAction(true);
    try {
      const updated = revokeStudentSubscription(student.id);
      if (updated) await saveStudentSubscriptionToCloud(updated);
      setStudentSubscriptions(getStudentSubscriptions());
      onToast?.(`Revoked access for ${student.name}`, "info");
      setManagingSubStudent(null);
    } catch {
      onToast?.("Failed to revoke subscription", "error");
    } finally {
      setIsProcessingAction(false);
    }
  };

  const handleExtend = async (student: StudentCRMRecord, months: number) => {
    setIsProcessingAction(true);
    try {
      const updated = extendStudentSubscription(student.id, months);
      if (updated) await saveStudentSubscriptionToCloud(updated);
      setStudentSubscriptions(getStudentSubscriptions());
      onToast?.(`Extended validity by ${months} month(s) for ${student.name}! ⏳`, "success");
    } catch {
      onToast?.("Failed to extend validity", "error");
    } finally {
      setIsProcessingAction(false);
    }
  };

  return {
    students,
    isLoadingStudents,
    searchQuery,
    setSearchQuery,
    gradeFilter,
    setGradeFilter,
    boardFilter,
    setBoardFilter,
    statusFilter,
    setStatusFilter,
    selectedStudentForModal,
    setSelectedStudentForModal,
    studentSubscriptions,
    setStudentSubscriptions,
    managingSubStudent,
    setManagingSubStudent,
    selectedPlanForApproval,
    setSelectedPlanForApproval,
    approvalNotesInput,
    setApprovalNotesInput,
    isProcessingAction,
    copiedUtrId,
    setCopiedUtrId,
    receiptModalSub,
    setReceiptModalSub,
    fetchSubscriptionsFromStorage,
    handleCopyUtr,
    handleExportAudit,
    showManualOnboardModal,
    setShowManualOnboardModal,
    mergedStudents,
    pendingUtrCount,
    activeProCount,
    totalVerifiedRevenue,
    pendingRevenue,
    averageOrderValue,
    fetchStudents,
    handleQuickApprove,
    handleRevoke,
    handleExtend,
  };
}
