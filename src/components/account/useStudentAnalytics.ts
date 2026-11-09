import { useMemo, useEffect } from "react";
import {
  UseStudentAnalyticsProps,
  computeDashboardStats,
  determineLowestMetric,
  buildStudentReportCard,
  persistStudentAnalyticsToStorage,
} from "./analytics";

export type { UseStudentAnalyticsProps };

export function useStudentAnalytics(props: UseStudentAnalyticsProps) {
  const {
    quizAttempts = [],
    subject = "Science",
    pastSessions = [],
    snapshots = [],
    masteredCards = {},
    studentName = "Student",
    grade = "Class 10",
    board = "CBSE",
    mediumOfLearning = "English",
    totalSessionsCount = 0,
    allBooksLength = 0,
    allSnapshotsLength = 0,
  } = props;

  const dashboardStats = useMemo(() => {
    return computeDashboardStats(
      quizAttempts,
      subject,
      pastSessions,
      snapshots,
      masteredCards
    );
  }, [quizAttempts, subject, pastSessions, snapshots, masteredCards]);

  const lowestMetric = useMemo(() => {
    return determineLowestMetric(dashboardStats);
  }, [dashboardStats]);

  const reportCardData = useMemo(() => {
    return buildStudentReportCard(
      {
        quizAttempts,
        subject,
        pastSessions,
        snapshots,
        masteredCards,
        studentName,
        grade,
        board,
        mediumOfLearning,
        totalSessionsCount,
        allBooksLength,
        allSnapshotsLength,
      },
      dashboardStats
    );
  }, [
    studentName,
    grade,
    subject,
    board,
    mediumOfLearning,
    totalSessionsCount,
    allBooksLength,
    allSnapshotsLength,
    quizAttempts?.length,
    pastSessions?.length,
    dashboardStats,
  ]);

  // Persist synced performance analytics for Kiara Counselor & Live Voice across all views
  useEffect(() => {
    persistStudentAnalyticsToStorage(
      dashboardStats,
      lowestMetric,
      quizAttempts?.length || 0,
      pastSessions?.length || 0,
      snapshots?.length || 0
    );
  }, [
    dashboardStats,
    quizAttempts?.length,
    pastSessions?.length,
    snapshots?.length,
    lowestMetric,
  ]);

  return {
    dashboardStats,
    lowestMetric,
    reportCardData,
  };
}
