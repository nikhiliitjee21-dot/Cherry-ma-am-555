/**
 * quizProfileAggregator.ts
 * Aggregates student quiz scores, accuracy, and weak/strong topics into the parent studentProfiles document
 * Domain: Quiz & Student Analytics (< 150 LOC)
 */
import { doc, setDoc, getDocs, collection, query, limit, orderBy, serverTimestamp } from "firebase/firestore";
import { db } from "../../lib/firebase";

export interface StudentAcademicMetrics {
  totalQuizzes: number;
  quizAccuracy: number;
  weakTopics: string[];
  strongTopics: string[];
  recentScore: number;
}

/**
 * Aggregates all quiz attempts for a student and updates the parent studentProfile in Firestore
 */
export async function aggregateStudentQuizMetrics(
  uid: string,
  newAttemptPayload?: any
): Promise<StudentAcademicMetrics | null> {
  if (!uid || uid === "local_guest_student" || uid.startsWith("local_")) {
    return null;
  }

  try {
    const attemptsRef = collection(db, "studentProfiles", uid, "quizAttempts");
    const q = query(attemptsRef, orderBy("timestamp", "desc"), limit(20));
    const snap = await getDocs(q);

    const attempts: any[] = [];
    snap.forEach((docSnap) => {
      attempts.push(docSnap.data());
    });

    // If newAttemptPayload provided and not yet in query, prepend it
    if (newAttemptPayload && !attempts.some((a) => a.attemptId === newAttemptPayload.attemptId)) {
      attempts.unshift(newAttemptPayload);
    }

    if (attempts.length === 0) {
      return null;
    }

    // Compute metrics
    const totalQuizzes = attempts.length;
    let sumAccuracy = 0;
    const weakTopicSet = new Set<string>();
    const strongTopicSet = new Set<string>();

    attempts.forEach((att) => {
      const acc = typeof att.accuracy === "number" ? att.accuracy : (att.total > 0 ? Math.round((att.score / att.total) * 100) : 0);
      sumAccuracy += acc;

      if (Array.isArray(att.history)) {
        att.history.forEach((h: any) => {
          const concept = h.conceptTested || att.subject || "Core Topic";
          if (h.isCorrect) {
            strongTopicSet.add(concept);
          } else {
            weakTopicSet.add(concept);
          }
        });
      }
    });

    const quizAccuracy = Math.round(sumAccuracy / totalQuizzes);
    const weakTopics = Array.from(weakTopicSet).slice(0, 5);
    const strongTopics = Array.from(strongTopicSet).slice(0, 5);
    const latestAttempt = attempts[0];
    const recentScore = typeof latestAttempt?.accuracy === "number"
      ? latestAttempt.accuracy
      : (latestAttempt?.total > 0 ? Math.round((latestAttempt.score / latestAttempt.total) * 100) : quizAccuracy);

    const metrics: StudentAcademicMetrics = {
      totalQuizzes,
      quizAccuracy,
      weakTopics: weakTopics.length > 0 ? weakTopics : ["Fundamental PYQ Revision"],
      strongTopics: strongTopics.length > 0 ? strongTopics : [latestAttempt?.subject || "Core Concepts"],
      recentScore,
    };

    // Update parent studentProfiles document atomically
    const profileRef = doc(db, "studentProfiles", uid);
    await setDoc(
      profileRef,
      {
        totalQuizzes: metrics.totalQuizzes,
        quizAccuracy: metrics.quizAccuracy,
        weakTopics: metrics.weakTopics,
        strongTopics: metrics.strongTopics,
        recentScore: metrics.recentScore,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );

    return metrics;
  } catch (err) {
    console.warn("[QuizProfileAggregator] Aggregation failed:", err);
    return null;
  }
}
