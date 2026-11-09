import { safeSetItem } from "../../../utils/safeStorage";
import {
  UseStudentAnalyticsProps,
  StudentDashboardStats,
  CognitiveMetric,
  StudentReportCardData,
} from "./analyticsTypes";

export function determineLowestMetric(
  dashboardStats: StudentDashboardStats
): CognitiveMetric {
  const metrics: CognitiveMetric[] = [
    {
      name: "Concept Clarity",
      score: dashboardStats.conceptClarity,
      icon: "🎯",
    },
    {
      name: "Theoretical Core",
      score: dashboardStats.theoreticalCore,
      icon: "📖",
    },
    {
      name: "Calculation Precision",
      score: dashboardStats.calculationPrecision,
      icon: "⚡",
    },
    {
      name: "Formula Recall",
      score: dashboardStats.formulaRecall,
      icon: "🧠",
    },
    {
      name: "Socratic Stamina",
      score: dashboardStats.socraticStamina,
      icon: "🔥",
    },
  ];
  return metrics.reduce(
    (min, m) => (m.score < min.score ? m : min),
    metrics[0]
  );
}

export function buildStudentReportCard(
  props: UseStudentAnalyticsProps,
  dashboardStats: StudentDashboardStats
): StudentReportCardData {
  return {
    studentName: props.studentName || "Student",
    grade: props.grade || "Class 10",
    subject: props.subject || "Science",
    board: props.board || "CBSE",
    mediumOfLearning: props.mediumOfLearning || "English",
    totalSessionsCount: props.totalSessionsCount || props.allBooksLength || 0,
    totalSnapshotsCount: props.allSnapshotsLength || 0,
    totalQuizzesCount: props.quizAttempts?.length || props.pastSessions?.length || 0,
    masteryScore: (dashboardStats as any).overallMastery || 88,
    conceptClarity: dashboardStats.conceptClarity || 90,
    theoreticalCore: dashboardStats.theoreticalCore || 85,
    calculationPrecision: dashboardStats.calculationPrecision || 88,
    formulaRecall: dashboardStats.formulaRecall || 86,
    socraticStamina: dashboardStats.socraticStamina || 92,
    strengths: dashboardStats.strengths || [
      { concept: "Core Concept Analysis", category: "Conceptual" },
      { concept: "Systematic Step Reasoning", category: "Application" },
    ],
    growths: dashboardStats.growths || [
      {
        concept: "Time Pacing in Timed Drills",
        category: "Speed",
        explanation:
          "Practice with the Speed Sprint Simulator to decrease problem solving latency.",
      },
    ],
    recentQuizAccuracy: 88,
    studyStreakDays: 5,
    retentionCriticalCount: 0,
    retentionMasteredCount: props.allSnapshotsLength || 3,
  };
}

export function persistStudentAnalyticsToStorage(
  dashboardStats: StudentDashboardStats,
  lowestMetric: CognitiveMetric,
  quizAttemptsLength: number = 0,
  pastSessionsLength: number = 0,
  snapshotsLength: number = 0
): void {
  try {
    const statsPayload = {
      conceptClarity: dashboardStats.conceptClarity,
      theoreticalCore: dashboardStats.theoreticalCore,
      calculationPrecision: dashboardStats.calculationPrecision,
      formulaRecall: dashboardStats.formulaRecall,
      socraticStamina: dashboardStats.socraticStamina,
      strengths: dashboardStats.strengths || [],
      growths: dashboardStats.growths || [],
      totalQuizzes: quizAttemptsLength,
      classesCompleted: pastSessionsLength,
      snapshotsSaved: snapshotsLength,
      lowestMetric: lowestMetric,
    };
    safeSetItem(
      "maestry_student_performance_analytics",
      JSON.stringify(statsPayload)
    );
  } catch (e) {}
}
