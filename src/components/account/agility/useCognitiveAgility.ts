/**
 * useCognitiveAgility.ts
 * Custom hook isolating analytical computations, quadrant classification, and sprint drill state.
 */
import { useState, useMemo } from "react";
import {
  AgilityQuadrant,
  ClassifiedAgilityTopic,
  StaminaAnalyticsData,
} from "./agilityTypes";
import { AGILITY_TOPICS, SESSION_FATIGUE_CURVE } from "./data/agilityTopicsData";

export function useCognitiveAgility(
  quizAttempts: any[] = [],
  externalSubject: string = "all"
) {
  const [staminaQuadrantFilter, setStaminaQuadrantFilter] = useState<
    "all" | AgilityQuadrant
  >("all");
  const [staminaActiveSubject, setStaminaActiveSubject] = useState<string>(
    externalSubject && externalSubject !== "all" ? externalSubject : "all"
  );
  const [selectedAgilityDrillTopic, setSelectedAgilityDrillTopic] =
    useState<ClassifiedAgilityTopic | null>(null);
  const [staminaViewMode, setStaminaViewMode] = useState<"carousel" | "list">(
    "carousel",
  );
  const [activeSprintSeconds, setActiveSprintSeconds] = useState<number>(60);
  const [isSprintRunning, setIsSprintRunning] = useState<boolean>(false);
  const [sprintStepIndex, setSprintStepIndex] = useState<number>(0);
  const [sprintScore, setSprintScore] = useState<number>(0);

  const staminaAnalyticsData: StaminaAnalyticsData = useMemo(() => {
    // 1. Check if real quizAttempts with questions exist
    const hasRealAttempts = Array.isArray(quizAttempts) && quizAttempts.some((a) => Array.isArray(a.history) && a.history.length > 0);

    let classifiedTopics: ClassifiedAgilityTopic[] = [];
    let totalQuestionsAnalyzed = 0;

    if (hasRealAttempts) {
      // Group telemetry by conceptTested or chapter
      const conceptMap: Record<
        string,
        {
          concept: string;
          chapter: string;
          subject: string;
          totalCount: number;
          correctCount: number;
          totalTime: number;
          totalIdealTime: number;
          traps: string[];
          sampleQuestion: any;
        }
      > = {};

      quizAttempts.forEach((attempt) => {
        const attemptSubject = attempt.subject || "General";
        const attemptDoc = attempt.docName || attempt.chapter || attemptSubject;

        if (Array.isArray(attempt.history)) {
          attempt.history.forEach((h: any, idx: number) => {
            totalQuestionsAnalyzed += 1;
            const concept = h.conceptTested || h.theoryTested || `Topic ${idx + 1}`;
            const key = `${attemptSubject}::${concept}`;

            if (!conceptMap[key]) {
              conceptMap[key] = {
                concept,
                chapter: attemptDoc,
                subject: attemptSubject,
                totalCount: 0,
                correctCount: 0,
                totalTime: 0,
                totalIdealTime: 0,
                traps: [],
                sampleQuestion: h,
              };
            }

            conceptMap[key].totalCount += 1;
            if (h.isCorrect) conceptMap[key].correctCount += 1;
            conceptMap[key].totalTime += Number(h.timeSpentSeconds) || 45;
            conceptMap[key].totalIdealTime += Number(h.idealTimeSeconds) || 60;
            if (h.trapTag && !conceptMap[key].traps.includes(h.trapTag)) {
              conceptMap[key].traps.push(h.trapTag);
            }
          });
        }
      });

      classifiedTopics = Object.entries(conceptMap).map(([key, data], idx) => {
        const accuracy = Math.round((data.correctCount / Math.max(1, data.totalCount)) * 100);
        const avgLatencySec = Math.round(data.totalTime / Math.max(1, data.totalCount));
        const benchmarkSec = Math.round(data.totalIdealTime / Math.max(1, data.totalCount)) || 60;

        const isHighAcc = accuracy >= 70;
        const isFast = avgLatencySec <= benchmarkSec;

        let quadrant: AgilityQuadrant = "flow";
        let quadrantTitle = "Flow State (Automaticity)";
        let quadrantBadge = "⚡ Optimal Mastery";
        let quadrantColor = "text-emerald-700 bg-emerald-50 border-emerald-200";
        let prescription =
          "Maintain high-speed automaticity with weekly spaced recall.";

        if (isHighAcc && !isFast) {
          quadrant = "overthink";
          quadrantTitle = "Over-Calculation / Deep Deliberation";
          quadrantBadge = "⏱️ Slow but Accurate";
          quadrantColor = "text-sky-700 bg-sky-50 border-sky-200";
          prescription =
            "Learn algebraic shortcuts and tabular methods to save 30+ seconds per problem.";
        } else if (!isHighAcc && isFast) {
          quadrant = "rushing";
          quadrantTitle = "Impulsive Rushing / Panic Trap";
          quadrantBadge = "⚠️ Rushed Mistakes";
          quadrantColor = "text-amber-700 bg-amber-50 border-amber-200";
          prescription =
            "Enforce 5-second verification before selecting an answer choice.";
        } else if (!isHighAcc && !isFast) {
          quadrant = "roadblock";
          quadrantTitle = "Cognitive Roadblock / Concept Gap";
          quadrantBadge = "🔴 Critical Bottleneck";
          quadrantColor = "text-rose-700 bg-rose-50 border-rose-200";
          prescription =
            "First-principles derivation with Cherry Ma'am on chalkboard to rebuild foundation.";
        }

        const dominantSlip =
          data.traps.length > 0
            ? data.traps[0]
            : !isHighAcc
            ? (data.sampleQuestion?.chosenDistractorReason || "Formula / concept misconception")
            : "None (High Automaticity)";

        const trapTag = data.traps.length > 0 ? data.traps[0] : data.sampleQuestion?.trapTag;
        const cognitiveSkill = data.sampleQuestion?.cognitiveSkill;
        const chosenDistractorReason = data.sampleQuestion?.chosenDistractorReason;

        return {
          id: `real-telemetry-${idx}-${key.replace(/\s+/g, "-")}`,
          topicName: data.concept,
          chapter: data.chapter,
          subject: data.subject,
          accuracy,
          avgLatencySec,
          benchmarkSec,
          dominantSlip,
          speedStrategy:
            quadrant === "flow"
              ? "Direct mental execution with minimal scratchpad work."
              : quadrant === "overthink"
              ? "Eliminate redundant scratchpad derivations using standard identities."
              : quadrant === "rushing"
              ? (trapTag ? `Avoid ${trapTag}: Sanity check calculation before choosing.` : "Sanity check boundary values and units before locking final answer.")
              : (trapTag ? `Review foundation for ${trapTag} with Cherry Ma'am.` : "Step-by-step prerequisite reinforcement and conceptual mapping."),
          rapidFireQuestion:
            data.sampleQuestion?.theoryTested
              ? `Core Concept: ${data.sampleQuestion.theoryTested}`
              : `Fast Check on ${data.concept}: Which approach ensures highest accuracy under time pressure?`,
          rapidFireOptions: [
            "Apply core formula directly with unit verification",
            "Skip boundary check and approximate early",
            "Recalculate intermediate steps using long derivation",
            "Guess based on familiar looking numbers",
          ],
          correctOptionIndex: 0,
          explanation: `To master ${data.concept}, focus on direct formula application without unnecessary steps while monitoring common traps like: ${dominantSlip}.`,
          trapTag,
          chosenDistractorReason,
          cognitiveSkill,
          allTraps: data.traps,
          totalSamples: data.totalCount,
          quadrant,
          quadrantTitle,
          quadrantBadge,
          quadrantColor,
          prescription,
        };
      });
    }

    // Fall back to benchmark AGILITY_TOPICS if no real attempts exist
    if (classifiedTopics.length === 0) {
      classifiedTopics = AGILITY_TOPICS.map((item) => {
        const isHighAcc = item.accuracy >= 75;
        const isFast = item.avgLatencySec <= 45;

        let quadrant: AgilityQuadrant = "flow";
        let quadrantTitle = "Flow State (Automaticity)";
        let quadrantBadge = "⚡ Optimal Mastery";
        let quadrantColor = "text-emerald-700 bg-emerald-50 border-emerald-200";
        let prescription =
          "Maintain high-speed automaticity with weekly spaced recall.";

        if (isHighAcc && !isFast) {
          quadrant = "overthink";
          quadrantTitle = "Over-Calculation / Deep Deliberation";
          quadrantBadge = "⏱️ Slow but Accurate";
          quadrantColor = "text-sky-700 bg-sky-50 border-sky-200";
          prescription =
            "Learn algebraic shortcuts and tabular methods to save 30+ seconds per problem.";
        } else if (!isHighAcc && isFast) {
          quadrant = "rushing";
          quadrantTitle = "Impulsive Rushing / Panic Trap";
          quadrantBadge = "⚠️ Rushed Mistakes";
          quadrantColor = "text-amber-700 bg-amber-50 border-amber-200";
          prescription =
            "Enforce 5-second diagram verification before selecting an answer choice.";
        } else if (!isHighAcc && !isFast) {
          quadrant = "roadblock";
          quadrantTitle = "Cognitive Roadblock / Concept Gap";
          quadrantBadge = "🔴 Critical Bottleneck";
          quadrantColor = "text-rose-700 bg-rose-50 border-rose-200";
          prescription =
            "First-principles derivation with Cherry Ma'am on chalkboard to rebuild foundation.";
        }

        return {
          ...item,
          quadrant,
          quadrantTitle,
          quadrantBadge,
          quadrantColor,
          prescription,
        };
      });
    }

    const filteredTopics = classifiedTopics.filter((t) => {
      if (
        staminaActiveSubject !== "all" &&
        t.subject.toLowerCase() !== staminaActiveSubject.toLowerCase()
      ) {
        return false;
      }
      if (
        staminaQuadrantFilter !== "all" &&
        t.quadrant !== staminaQuadrantFilter
      ) {
        return false;
      }
      return true;
    });

    const flowCount = classifiedTopics.filter((t) => t.quadrant === "flow").length;
    const overthinkCount = classifiedTopics.filter(
      (t) => t.quadrant === "overthink",
    ).length;
    const rushingCount = classifiedTopics.filter(
      (t) => t.quadrant === "rushing",
    ).length;
    const roadblockCount = classifiedTopics.filter(
      (t) => t.quadrant === "roadblock",
    ).length;

    const projectedRawScore = Math.min(
      96,
      Math.max(
        68,
        Math.round(
          (flowCount * 96 +
            overthinkCount * 88 +
            rushingCount * 65 +
            roadblockCount * 45) /
            Math.max(1, classifiedTopics.length),
        ),
      ),
    );
    const confidenceMargin = 4;
    const agilityScore = Math.round(
      ((flowCount * 1.0 +
        overthinkCount * 0.75 +
        rushingCount * 0.5 +
        roadblockCount * 0.3) /
        Math.max(1, classifiedTopics.length)) *
        100,
    );

    // Calibrate Fatigue Curve if real attempts exist
    let sessionFatigueCurve = SESSION_FATIGUE_CURVE;
    let optimalFocusMinutes = 25;

    if (hasRealAttempts && totalQuestionsAnalyzed >= 4) {
      // Split questions into 4 temporal buckets across tests
      const buckets: { total: number; correct: number; totalTime: number }[] = [
        { total: 0, correct: 0, totalTime: 0 },
        { total: 0, correct: 0, totalTime: 0 },
        { total: 0, correct: 0, totalTime: 0 },
        { total: 0, correct: 0, totalTime: 0 },
      ];

      quizAttempts.forEach((attempt) => {
        if (Array.isArray(attempt.history) && attempt.history.length > 0) {
          const len = attempt.history.length;
          attempt.history.forEach((h: any, idx: number) => {
            // Bucket index 0..3 based on normalized progress through test
            const bIdx = Math.min(3, Math.floor((idx / Math.max(1, len)) * 4));
            buckets[bIdx].total += 1;
            if (h.isCorrect) buckets[bIdx].correct += 1;
            buckets[bIdx].totalTime += Number(h.timeSpentSeconds) || 45;
          });
        }
      });

      const phaseNames = [
        "Warm-Up (Phase 1)",
        "Peak Flow (Phase 2)",
        "Cognitive Friction (Phase 3)",
        "Exhaustion Dip (Phase 4)",
      ];

      sessionFatigueCurve = buckets.map((b, idx) => {
        const accuracy = b.total > 0 ? Math.round((b.correct / b.total) * 100) : SESSION_FATIGUE_CURVE[idx].accuracy;
        const latencySec = b.total > 0 ? Math.round(b.totalTime / b.total) : SESSION_FATIGUE_CURVE[idx].latencySec;
        const cognitiveLoad = Math.min(95, Math.max(25, Math.round((latencySec / 60) * 50 + (100 - accuracy) * 0.4)));

        let status = "Calibrated";
        if (idx === 1 && accuracy >= 75) status = "Zone of Genius";
        else if (idx === 3 || accuracy < 65) status = "Late Fatigue";
        else if (idx === 2) status = "Friction Zone";

        return {
          phase: phaseNames[idx],
          accuracy,
          latencySec,
          cognitiveLoad,
          status,
        };
      });

      // Calculate optimal focus minutes based on peak accuracy bucket
      const peakBucketIdx = sessionFatigueCurve.reduce(
        (bestIdx, curr, i, arr) => (curr.accuracy > arr[bestIdx].accuracy ? i : bestIdx),
        0
      );
      optimalFocusMinutes = (peakBucketIdx + 1) * 12;
    }

    return {
      topics: filteredTopics,
      allTopics: classifiedTopics,
      flowCount,
      overthinkCount,
      rushingCount,
      roadblockCount,
      sessionFatigueCurve,
      projectedRawScore,
      confidenceMargin,
      agilityScore,
      optimalFocusMinutes,
      isRealTelemetry: hasRealAttempts,
      totalQuestionsAnalyzed,
    };
  }, [quizAttempts, staminaQuadrantFilter, staminaActiveSubject]);

  return {
    staminaAnalyticsData,
    staminaQuadrantFilter,
    setStaminaQuadrantFilter,
    staminaActiveSubject,
    setStaminaActiveSubject,
    selectedAgilityDrillTopic,
    setSelectedAgilityDrillTopic,
    staminaViewMode,
    setStaminaViewMode,
    activeSprintSeconds,
    setActiveSprintSeconds,
    isSprintRunning,
    setIsSprintRunning,
    sprintStepIndex,
    setSprintStepIndex,
    sprintScore,
    setSprintScore,
  };
}
