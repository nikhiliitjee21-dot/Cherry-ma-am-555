import {
  StrengthItem,
  GrowthItem,
  StudentDashboardStats,
} from "./analyticsTypes";

export const DEFAULT_STRENGTHS: StrengthItem[] = [
  {
    concept: "Linear Equation Formulation",
    category: "Conceptual Application",
  },
  {
    concept: "Standard Chalkboard Definitions",
    category: "Theoretical Core",
  },
];

export const DEFAULT_GROWTHS: GrowthItem[] = [
  {
    concept: "Multi-Step Calculation Flow",
    category: "Calculations & Solving",
    explanation: "Watch for signs when transposing terms across algebraic equations.",
  },
  {
    concept: "Formulas for Area & Volume",
    category: "Formula Retention",
    explanation: "Practice active recall on area coefficients of common geometric shapes.",
  },
];

export function calculateSocraticStamina(
  pastSessions: any[] = [],
  snapshots: any[] = [],
  quizAttempts: any[] = [],
  masteredCards: Record<string, boolean> = {}
): number {
  const classesSess = pastSessions?.length || 0;
  const totalSnapshots = snapshots?.length || 0;
  const totalQuizzes = quizAttempts?.length || 0;
  const masteredCount = Object.keys(masteredCards).filter(
    (k) => masteredCards[k]
  ).length;

  const sessionScore = Math.min(45, classesSess * 15);
  const snapScore = Math.min(25, totalSnapshots * 5);
  const quizScore = Math.min(20, totalQuizzes * 10);
  const cardScore = Math.min(10, masteredCount * 2);

  return Math.min(
    100,
    Math.max(30, sessionScore + snapScore + quizScore + cardScore)
  );
}

export function filterSubjectAttempts(quizAttempts: any[], subject: string): any[] {
  let subjectAttempts = quizAttempts.filter(
    (a) => (a.subject || "").toLowerCase() === subject.toLowerCase()
  );
  if (subjectAttempts.length === 0) {
    subjectAttempts = quizAttempts; // Fallback to all
  }
  return subjectAttempts;
}

export function computeDashboardStats(
  quizAttempts: any[] = [],
  subject: string = "Science",
  pastSessions: any[] = [],
  snapshots: any[] = [],
  masteredCards: Record<string, boolean> = {}
): StudentDashboardStats {
  const subjectAttempts = filterSubjectAttempts(quizAttempts, subject);

  let conceptClarity = 75;
  let theoreticalCore = 70;
  let calculationPrecision = 60;
  let formulaRecall = 65;

  let strengths: StrengthItem[] = [];
  let growths: GrowthItem[] = [];
  let totalQuestionsAnalyzed = 0;
  let totalConfidenceSure = 0;
  let totalConfidenceCount = 0;

  if (subjectAttempts.length > 0) {
    let conceptWeightedCorrect = 0, conceptWeightTotal = 0;
    let theoryWeightedCorrect = 0, theoryWeightTotal = 0;
    let calcWeightedCorrect = 0, calcWeightTotal = 0;
    let formulaWeightedCorrect = 0, formulaWeightTotal = 0;

    subjectAttempts.forEach((attempt) => {
      const history = attempt.history || [];
      history.forEach((h: any) => {
        totalQuestionsAnalyzed++;

        const category = (h.cognitiveCategory || "").toLowerCase();
        const skill = (h.cognitiveSkill || "").toLowerCase();
        const isCorrect = !!h.isCorrect;

        // Difficulty Weight (Level 1: 1.0, Level 2: 1.25, Level 3: 1.5)
        const diffStr = (h.difficulty || "").toLowerCase();
        const diffWeight = diffStr.includes("3") || diffStr.includes("challenging") || diffStr.includes("hard")
          ? 1.5
          : diffStr.includes("2") || diffStr.includes("standard") || diffStr.includes("medium")
          ? 1.25
          : 1.0;

        // Confidence Meter Factor (sure: 1.0, guess: 0.7)
        let confMultiplier = 1.0;
        if (h.confidence) {
          totalConfidenceCount++;
          if (h.confidence === "sure") {
            totalConfidenceSure++;
          } else if (h.confidence === "guess") {
            confMultiplier = 0.7;
          }
        }

        const effectiveScore = isCorrect ? diffWeight * confMultiplier : 0;
        const maxScore = diffWeight;

        // 1. Concept Clarity Axis
        if (
          skill.includes("concept") ||
          skill.includes("fbd") ||
          skill.includes("graph") ||
          category.includes("concept") ||
          category.includes("clarity")
        ) {
          conceptWeightTotal += maxScore;
          conceptWeightedCorrect += effectiveScore;
        }

        // 2. Theoretical Core Axis
        if (
          category.includes("theory") ||
          category.includes("theoretical") ||
          category.includes("core") ||
          skill.includes("theory") ||
          skill.includes("principle")
        ) {
          theoryWeightTotal += maxScore;
          theoryWeightedCorrect += effectiveScore;
        }

        // 3. Calculation Precision Axis
        if (
          skill.includes("calculation") ||
          skill.includes("solving") ||
          category.includes("calculation") ||
          category.includes("solving") ||
          category.includes("precision")
        ) {
          calcWeightTotal += maxScore;
          calcWeightedCorrect += effectiveScore;
        }

        // 4. Formula Recall Axis
        if (
          skill.includes("formula") ||
          category.includes("formula") ||
          category.includes("retention") ||
          category.includes("recall")
        ) {
          formulaWeightTotal += maxScore;
          formulaWeightedCorrect += effectiveScore;
        }

        // Quadrant penalty/boost:
        // Roadblock/concept_gap heavily penalizes concept clarity
        if (h.quadrant === "concept_gap" || h.quadrant === "roadblock") {
          conceptWeightTotal += 0.5;
        }

        if (isCorrect) {
          if (h.conceptTested && !strengths.some((s) => s.concept === h.conceptTested)) {
            strengths.push({
              concept: h.conceptTested,
              category: h.cognitiveCategory || (h.cognitiveSkill ? h.cognitiveSkill.replace(/_/g, " ") : "Topic Mastery"),
            });
          }
        } else {
          if (h.conceptTested && !growths.some((g) => g.concept === h.conceptTested)) {
            const trapNote = h.trapTag ? ` [Trap: ${h.trapTag}]` : "";
            const distractorNote = h.chosenDistractorReason ? ` - ${h.chosenDistractorReason}` : "";
            growths.push({
              concept: h.conceptTested,
              category: h.cognitiveCategory || (h.cognitiveSkill ? h.cognitiveSkill.replace(/_/g, " ") : "Topic Mastery"),
              explanation:
                h.explanation ||
                (trapNote + distractorNote) ||
                h.theoryTested ||
                "A quick chalkboard review will help solidify this concept!",
            });
          }
        }
      });
    });

    if (conceptWeightTotal > 0) conceptClarity = Math.min(100, Math.max(15, Math.round((conceptWeightedCorrect / conceptWeightTotal) * 100)));
    if (theoryWeightTotal > 0) theoreticalCore = Math.min(100, Math.max(15, Math.round((theoryWeightedCorrect / theoryWeightTotal) * 100)));
    if (calcWeightTotal > 0) calculationPrecision = Math.min(100, Math.max(15, Math.round((calcWeightedCorrect / calcWeightTotal) * 100)));
    if (formulaWeightTotal > 0) formulaRecall = Math.min(100, Math.max(15, Math.round((formulaWeightedCorrect / formulaWeightTotal) * 100)));
  }

  const socraticStamina = calculateSocraticStamina(
    pastSessions,
    snapshots,
    quizAttempts,
    masteredCards
  );

  if (strengths.length === 0) {
    strengths = [...DEFAULT_STRENGTHS];
  }
  if (growths.length === 0) {
    growths = [...DEFAULT_GROWTHS];
  }

  const confidenceScore = totalConfidenceCount > 0 ? Math.round((totalConfidenceSure / totalConfidenceCount) * 100) : 85;

  return {
    conceptClarity,
    theoreticalCore,
    calculationPrecision,
    formulaRecall,
    socraticStamina,
    strengths,
    growths,
    subjectAttempts,
    totalQuestionsAnalyzed,
    isRealTelemetry: totalQuestionsAnalyzed > 0,
    confidenceScore,
  };
}
