/**
 * useRetentionMemory.ts
 * Custom hook calculating Ebbinghaus exponential decay, Leitner intervals, and filter states.
 * Dynamically ingests 7-layer Solo Quiz telemetry into active recall flashcards.
 */
import { useState, useMemo } from "react";
import { MEMORY_TRACKS } from "./data/memoryTracksData";
import {
  MemoryTrackItem,
  RetentionComputedItem,
  RetentionEngineData,
  UrgencyLevel,
} from "./retentionTypes";

export const useRetentionMemory = (
  quizAttempts: any[] = [],
  subject: string = "all",
  _grade?: string | number,
) => {
  const [retentionFilterUrgency, setRetentionFilterUrgency] =
    useState<UrgencyLevel>("all");
  const [retentionActiveSubject, setRetentionActiveSubject] =
    useState<string>("all");
  const [retentionViewMode, setRetentionViewMode] = useState<
    "carousel" | "list"
  >("carousel");
  const [selectedRetentionFlashcard, setSelectedRetentionFlashcard] =
    useState<RetentionComputedItem | null>(null);
  const [activeFlashcardFlipped, setActiveFlashcardFlipped] =
    useState<boolean>(false);

  const retentionEngineData: RetentionEngineData = useMemo(() => {
    // 1. Check if real quizAttempts with questions exist
    const hasRealAttempts =
      Array.isArray(quizAttempts) &&
      quizAttempts.some(
        (a) => Array.isArray(a.history) && a.history.length > 0,
      );

    let telemetryCards: MemoryTrackItem[] = [];
    let totalQuestionsAnalyzed = 0;

    if (hasRealAttempts) {
      quizAttempts.forEach((attempt, aIdx) => {
        const attemptSubject =
          attempt.subject || (subject !== "all" ? subject : "Science");
        const attemptDoc =
          attempt.docName || attempt.chapter || attemptSubject;
        const attemptDate =
          attempt.createdAt || attempt.timestamp || attempt.date;

        let daysAgo = 1;
        if (attemptDate) {
          const parsed = new Date(attemptDate).getTime();
          if (!isNaN(parsed)) {
            daysAgo = Math.max(
              0,
              Math.floor((Date.now() - parsed) / (1000 * 60 * 60 * 24)),
            );
          }
        }

        if (Array.isArray(attempt.history)) {
          attempt.history.forEach((h: any, qIdx: number) => {
            totalQuestionsAnalyzed += 1;
            const isCorrect = !!h.isCorrect;
            const isGuess = h.confidence === "guess";
            const isDoubt = h.confidence === "doubt";
            const concept =
              h.conceptTested ||
              h.theoryTested ||
              h.topic ||
              `Core Concept #${qIdx + 1}`;
            const trap = h.trapTag;
            const questionPrompt =
              h.question ||
              h.questionText ||
              h.prompt ||
              `Explain the core mechanism of ${concept}`;
            const answerExplanation =
              h.distractorFeedback ||
              h.explanation ||
              `Correct Solution: ${h.correctAnswer || h.correctOption || "Verified conceptual principle"}`;

            // Calculate initial strength & half-life stability (S in Ebbinghaus R = e^(-t/S))
            let initialStrength = 90;
            let halfLife = 6.0;
            let repetitionCount = 2;

            if (!isCorrect) {
              initialStrength = 40;
              halfLife = 1.8;
              repetitionCount = 0;
            } else if (isGuess || isDoubt) {
              initialStrength = 60;
              halfLife = 3.2;
              repetitionCount = 1;
            } else {
              initialStrength = 94;
              halfLife = 10.5;
              repetitionCount = 3;
            }

            const keyPoints = [
              trap
                ? `⚠️ Trap Identified: ${trap}`
                : `Core Tested: ${concept}`,
              h.correctAnswer || h.correctOption
                ? `Correct Answer: ${h.correctAnswer || h.correctOption}`
                : `Verified against exam syllabus`,
              isGuess
                ? `Telemetry: Answered with uncertainty (Guess Flag)`
                : isCorrect
                ? `Status: Confirmed Mastery (Accurate)`
                : `Status: High Priority Chalkboard Reinforcement Required`,
            ];

            telemetryCards.push({
              id: `telemetry-eb-${aIdx}-${qIdx}-${h.questionId || qIdx}`,
              topicName: concept,
              chapter: attemptDoc,
              subject: attemptSubject,
              initialStrength,
              lastStudiedDaysAgo: Math.max(1, daysAgo),
              repetitionCount,
              halfLifeDays: halfLife,
              keyPoints,
              flashcardPrompt: questionPrompt,
              flashcardAnswer: answerExplanation,
              formulaKatex: h.formulaKatex || h.formula,
              isTelemetryCard: true,
              trapTag: trap,
              distractorExplanation: h.distractorFeedback,
            });
          });
        }
      });
    }

    // Telemetry cards are placed first, followed by curated benchmark tracks
    const sourceTracks: MemoryTrackItem[] =
      telemetryCards.length > 0
        ? [...telemetryCards, ...MEMORY_TRACKS]
        : MEMORY_TRACKS;

    // Compute retention decay scores using Ebbinghaus Model: R = S0 * e^(-t / S)
    const computedItems: RetentionComputedItem[] = sourceTracks.map((item) => {
      // Time t in days
      const t = item.lastStudiedDaysAgo;
      // Exponential decay: R = initial * exp(-t / halfLife)
      const retentionDecimal = Math.exp(-t / item.halfLifeDays);
      const currentRetentionPercent = Math.max(
        12,
        Math.min(100, Math.round(item.initialStrength * retentionDecimal)),
      );

      // Next optimal review day according to Leitner schedule (1, 3, 7, 14, 30 days)
      const reviewIntervals = [1, 3, 7, 14, 30];
      const nextReviewDays =
        reviewIntervals[
          Math.min(reviewIntervals.length - 1, item.repetitionCount)
        ];
      const daysOverdue = Math.max(0, t - nextReviewDays);

      // Urgency Classification
      let urgency: "critical" | "warning" | "stable" = "stable";
      let urgencyLabel = "Optimal Retention";
      let urgencyColor = "text-emerald-700 bg-emerald-50 border-emerald-200";

      if (currentRetentionPercent < 50 || daysOverdue >= 5) {
        urgency = "critical";
        urgencyLabel = "Immediate Revision Due";
        urgencyColor = "text-rose-700 bg-rose-50 border-rose-200";
      } else if (currentRetentionPercent < 72 || daysOverdue > 0) {
        urgency = "warning";
        urgencyLabel = "Decaying (Review Soon)";
        urgencyColor = "text-amber-700 bg-amber-50 border-amber-200";
      }

      // Memory Curve Projection Points: Day 0, Day 1, Day 3, Day 7, Day 14, Day 30
      const curveTimeline = [
        { day: 0, r: 100 },
        { day: 1, r: Math.round(100 * Math.exp(-1 / item.halfLifeDays)) },
        { day: 3, r: Math.round(100 * Math.exp(-3 / item.halfLifeDays)) },
        { day: 7, r: Math.round(100 * Math.exp(-7 / item.halfLifeDays)) },
        { day: 14, r: Math.round(100 * Math.exp(-14 / item.halfLifeDays)) },
        { day: 30, r: Math.round(100 * Math.exp(-30 / item.halfLifeDays)) },
      ];

      return {
        ...item,
        currentRetention: currentRetentionPercent,
        daysOverdue,
        nextReviewDays,
        urgency,
        urgencyLabel,
        urgencyColor,
        curveTimeline,
      };
    });

    // Filter by subject and urgency
    const filtered = computedItems.filter((item) => {
      if (
        retentionActiveSubject !== "all" &&
        item.subject.toLowerCase() !== retentionActiveSubject.toLowerCase()
      ) {
        return false;
      }
      if (
        retentionFilterUrgency !== "all" &&
        item.urgency !== retentionFilterUrgency
      ) {
        return false;
      }
      return true;
    });

    const criticalCount = computedItems.filter(
      (i) => i.urgency === "critical",
    ).length;
    const warningCount = computedItems.filter(
      (i) => i.urgency === "warning",
    ).length;
    const stableCount = computedItems.filter(
      (i) => i.urgency === "stable",
    ).length;
    const avgRetention = Math.round(
      computedItems.reduce((acc, i) => acc + i.currentRetention, 0) /
        Math.max(1, computedItems.length),
    );

    return {
      items: filtered,
      allItems: computedItems,
      criticalCount,
      warningCount,
      stableCount,
      avgRetention,
      isRealTelemetry: hasRealAttempts,
      trackedQuestionsCount: totalQuestionsAnalyzed,
    };
  }, [retentionFilterUrgency, retentionActiveSubject, quizAttempts, subject]);

  return {
    retentionFilterUrgency,
    setRetentionFilterUrgency,
    retentionActiveSubject,
    setRetentionActiveSubject,
    retentionViewMode,
    setRetentionViewMode,
    selectedRetentionFlashcard,
    setSelectedRetentionFlashcard,
    activeFlashcardFlipped,
    setActiveFlashcardFlipped,
    retentionEngineData,
  };
};
