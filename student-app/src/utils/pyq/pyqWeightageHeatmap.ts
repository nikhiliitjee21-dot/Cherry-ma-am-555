import { PYQWeightageHeatmapReport } from "../../types";

export function buildPYQWeightageHeatmapPrompt(params: {
  subject: string;
  grade: string;
  board: string;
  pyqDocumentText?: string;
  chapters?: string[];
}): string {
  return `You are a Board Curriculum Strategist.
Build a comprehensive Marking Weightage Heatmap and Section Distribution for ${params.board} ${params.grade} ${params.subject}.`;
}

export function getCuratedWeightageHeatmapReport(
  subject: string = "Science",
  grade: string = "Class 10",
  board: string = "CBSE"
): PYQWeightageHeatmapReport {
  return {
    subject,
    grade,
    board,
    totalExamMarks: 80,
    analyzedYearsSpan: "2015 - 2025",
    executiveHeatmapSummary: `Focus primary revision on Tier-1 units (Chemical Substances & Natural Phenomena) which deliver over 52% of total weightage.`,
    chapterBreakdowns: [
      {
        chapterName: "Chemical Substances - Nature & Behaviour",
        totalMarks: 25,
        percentageWeightage: 31,
        weightageTier: "tier1_critical",
        dominantQuestionTypes: ["MCQs", "Short Answer", "Long Answer"],
        keyHighScoringConcepts: ["Acids, Bases & Salts", "Carbon Compounds", "Metals & Non-metals"],
      },
      {
        chapterName: "World of Living (Biology)",
        totalMarks: 25,
        percentageWeightage: 31,
        weightageTier: "tier1_critical",
        dominantQuestionTypes: ["Case Study", "Diagrams", "Short Answer"],
        keyHighScoringConcepts: ["Life Processes", "Control & Coordination", "Reproduction"],
      },
      {
        chapterName: "Natural Phenomena (Optics)",
        totalMarks: 12,
        percentageWeightage: 15,
        weightageTier: "tier2_important",
        dominantQuestionTypes: ["Ray Diagrams", "Numerical Problems"],
        keyHighScoringConcepts: ["Refraction", "Lens Formula", "Human Eye"],
      },
      {
        chapterName: "Effects of Current (Electricity & Magnetism)",
        totalMarks: 13,
        percentageWeightage: 16,
        weightageTier: "tier2_important",
        dominantQuestionTypes: ["Circuit Numericals", "Magnetic Field Maps"],
        keyHighScoringConcepts: ["Ohm's Law", "Joule's Law", "Solenoid"],
      },
      {
        chapterName: "Natural Resources",
        totalMarks: 5,
        percentageWeightage: 7,
        weightageTier: "tier3_foundational",
        dominantQuestionTypes: ["1-Mark MCQs", "Reasoning"],
        keyHighScoringConcepts: ["Our Environment", "Trophic Levels"],
      },
    ],
    sectionWiseDistribution: {
      sectionA_1Mark: {
        totalMarks: 20,
        questionCount: 20,
        targetTimeMinutes: 30,
        description: "Multiple Choice Questions & Assertion-Reasoning",
      },
      sectionB_2Mark: {
        totalMarks: 12,
        questionCount: 6,
        targetTimeMinutes: 25,
        description: "Very Short Answer (30-50 words)",
      },
      sectionC_3Mark: {
        totalMarks: 21,
        questionCount: 7,
        targetTimeMinutes: 45,
        description: "Short Answer (50-80 words)",
      },
      sectionD_5Mark: {
        totalMarks: 15,
        questionCount: 3,
        targetTimeMinutes: 40,
        description: "Long Answer & Detailed Derivations",
      },
      sectionE_4Mark_CaseStudy: {
        totalMarks: 12,
        questionCount: 3,
        targetTimeMinutes: 30,
        description: "Source-based / Case-based Integrated Assessment Units",
      },
    },
    smartExamDayTimeStrategy: {
      bufferReserveMins: 10,
      readingTimeStrategy: "Spend first 15 mins scanning Section D & E to identify highest confidence options.",
      revisionChecklist: [
        "Verify all numerical solutions have appropriate SI units.",
        "Check arrows on ray diagrams and circuits.",
        "Ensure all questions in sub-parts of Case Studies are numbered correctly.",
      ],
    },
  };
}
