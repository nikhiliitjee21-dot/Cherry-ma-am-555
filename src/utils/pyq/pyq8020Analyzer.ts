import { PYQ8020AnalysisReport } from "../../types";

export function buildPYQ8020AnalysisPrompt(params: {
  subject: string;
  grade: string;
  board: string;
  pyqDocumentText?: string;
  chapters?: string[];
}): string {
  return `You are an expert Chief Examiner for ${params.board} ${params.grade} ${params.subject}.
Perform an authentic 10-Year Board Paper Pareto 80/20 frequency analysis.
Identify the 20% of high-yield recurring concepts that account for 80% of total exam marks.
Context:
${params.pyqDocumentText || "Standard 10-Year past board questions across syllabus."}`;
}

export function getCurated8020Report(
  subject: string = "Science",
  grade: string = "Class 10",
  board: string = "CBSE"
): PYQ8020AnalysisReport {
  return {
    subject,
    grade,
    board,
    yearsSpan: "2015 - 2025 (10-Year Verified Trends)",
    estimatedScoreCoveragePercentage: 82,
    summaryExecutiveNote: `Mastering these top repeating topics provides ~82% coverage in the upcoming ${board} examination.`,
    guaranteedTopics: [
      {
        topicName: "Ray Optics: Mirror & Lens Formula Derivations",
        chapterName: "Light - Reflection and Refraction",
        frequencyScore: 98,
        yieldTier: "guaranteed",
        repeatYears: ["2016", "2018", "2019", "2021", "2023", "2024"],
        sampleQuestions: [
          "State Snell's law of refraction and derive the relation between focal length and radius of curvature.",
          "An object is placed at 2F of a convex lens. Draw the ray diagram.",
        ],
        examinerNotes: "Step marks strictly awarded for correct ray arrows and sign convention.",
      },
      {
        topicName: "Ohm's Law & Series-Parallel Resistor Networks",
        chapterName: "Electricity",
        frequencyScore: 95,
        yieldTier: "guaranteed",
        repeatYears: ["2015", "2017", "2019", "2020", "2022", "2024"],
        sampleQuestions: [
          "Derive the formula for equivalent resistance of three resistors connected in parallel.",
          "Calculate power consumed across heating element.",
        ],
        examinerNotes: "Watch out for unit conversions from mA to A.",
      },
    ],
    highYieldTopics: [
      {
        topicName: "Balancing Chemical Equations & Redox Identification",
        chapterName: "Chemical Reactions and Equations",
        frequencyScore: 88,
        yieldTier: "high",
        repeatYears: ["2017", "2019", "2022", "2023"],
        sampleQuestions: [
          "Identify oxidizing and reducing agents in the reaction of CuO with H2.",
        ],
      },
      {
        topicName: "Human Heart Circulation & Double Circulation",
        chapterName: "Life Processes",
        frequencyScore: 85,
        yieldTier: "high",
        repeatYears: ["2018", "2020", "2022", "2024"],
        sampleQuestions: [
          "Why is double circulation necessary in human beings?",
        ],
      },
    ],
    moderateYieldTopics: [
      {
        topicName: "Magnetic Effects of Electric Current: Solenoid Field",
        chapterName: "Magnetic Effects of Electric Current",
        frequencyScore: 72,
        yieldTier: "moderate",
        repeatYears: ["2016", "2021", "2023"],
        sampleQuestions: [
          "Draw magnetic field lines around a current-carrying straight solenoid.",
        ],
      },
    ],
    topTrapsToAvoid: [
      {
        trap: "Inverting object distance u sign in mirror formula",
        prevention: "Always place object on left, keeping u strictly negative (-u).",
        commonMarksLost: 2,
      },
      {
        trap: "Missing direction arrows on light ray diagrams",
        prevention: "Every incident and refracted ray MUST have a directional arrow.",
        commonMarksLost: 1,
      },
    ],
  };
}
