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

  if (subjectAttempts.length > 0) {
    let conceptCorrect = 0, conceptTotal = 0;
    let theoryCorrect = 0, theoryTotal = 0;
    let calcCorrect = 0, calcTotal = 0;
    let formulaCorrect = 0, formulaTotal = 0;

    subjectAttempts.forEach((attempt) => {
      const history = attempt.history || [];
      history.forEach((h: any) => {
        const category = (h.cognitiveCategory || "").toLowerCase();
        const isCorrect = !!h.isCorrect;

        if (category.includes("concept") || category.includes("clarity")) {
          conceptTotal++;
          if (isCorrect) conceptCorrect++;
        } else if (
          category.includes("theory") ||
          category.includes("theoretical") ||
          category.includes("core")
        ) {
          theoryTotal++;
          if (isCorrect) theoryCorrect++;
        } else if (
          category.includes("calculation") ||
          category.includes("solving") ||
          category.includes("precision")
        ) {
          calcTotal++;
          if (isCorrect) calcCorrect++;
        } else if (
          category.includes("formula") ||
          category.includes("retention") ||
          category.includes("recall")
        ) {
          formulaTotal++;
          if (isCorrect) formulaCorrect++;
        }

        if (isCorrect) {
          if (h.conceptTested && !strengths.some((s) => s.concept === h.conceptTested)) {
            strengths.push({
              concept: h.conceptTested,
              category: h.cognitiveCategory || "Topic Mastery",
            });
          }
        } else {
          if (h.conceptTested && !growths.some((g) => g.concept === h.conceptTested)) {
            growths.push({
              concept: h.conceptTested,
              category: h.cognitiveCategory || "Topic Mastery",
              explanation:
                h.explanation ||
                h.theoryTested ||
                "A quick chalkboard review will help solidify this concept!",
            });
          }
        }
      });
    });

    if (conceptTotal > 0) conceptClarity = Math.round((conceptCorrect / conceptTotal) * 100);
    if (theoryTotal > 0) theoreticalCore = Math.round((theoryCorrect / theoryTotal) * 100);
    if (calcTotal > 0) calculationPrecision = Math.round((calcCorrect / calcTotal) * 100);
    if (formulaTotal > 0) formulaRecall = Math.round((formulaCorrect / formulaTotal) * 100);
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

  return {
    conceptClarity,
    theoreticalCore,
    calculationPrecision,
    formulaRecall,
    socraticStamina,
    strengths,
    growths,
    subjectAttempts,
  };
}
