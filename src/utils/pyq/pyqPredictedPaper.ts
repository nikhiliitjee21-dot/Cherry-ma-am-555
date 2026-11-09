import { AIPredictedPaperReport } from "../../types";

export function buildAIPredictedPaperPrompt(params: {
  subject: string;
  grade: string;
  board: string;
  pyqDocumentText?: string;
  chapters?: string[];
}): string {
  return `You are a Senior Paper Setter for ${params.board} ${params.grade} ${params.subject}.
Predict the official 2026 Examination Question Paper structure with questions, marks, and solution guidelines.`;
}

export function getCuratedPredictedPaperReport(
  subject: string = "Science",
  grade: string = "Class 10",
  board: string = "CBSE"
): AIPredictedPaperReport {
  return {
    paperCode: "CHERRY-PRED-2026",
    subject,
    grade,
    board,
    academicYear: "2025-2026",
    totalMarks: 80,
    totalTimeMinutes: 180,
    generalInstructions: [
      "This question paper consists of 39 questions in 5 sections.",
      "All questions are compulsory. Internal choices are provided in some questions.",
      "Section A consists of 20 objective questions carrying 1 mark each.",
      "Section B consists of 6 Very Short questions carrying 2 marks each.",
      "Section C consists of 7 Short Answer questions carrying 3 marks each.",
      "Section D consists of 3 Long Answer questions carrying 5 marks each.",
      "Section E consists of 3 source-based/case-based units of assessment of 4 marks each.",
    ],
    highProbabilityScoreTips: [
      "Highlight final answers in rectangular boxes for fast evaluation.",
      "Write balanced chemical equations with state symbols (s, l, g, aq).",
      "Draw neat labeled diagrams using pencil and ruler.",
    ],
    sectionsSummary: {
      sectionA: { questionCount: 20, totalMarks: 20 },
      sectionB: { questionCount: 6, totalMarks: 12 },
      sectionC: { questionCount: 7, totalMarks: 21 },
      sectionD: { questionCount: 3, totalMarks: 15 },
      sectionE: { questionCount: 3, totalMarks: 12 },
    },
    questions: [
      {
        id: "q1",
        questionNumber: 1,
        section: "A",
        marks: 1,
        questionText: "When dilute hydrochloric acid is added to iron filings, which gas is produced?",
        chapterName: "Chemical Reactions and Equations",
        likelihoodScore: 94,
        solutionSteps: ["Hydrogen gas and iron(II) chloride are produced. Equation: Fe + 2HCl -> FeCl2 + H2"],
      },
      {
        id: "q21",
        questionNumber: 21,
        section: "B",
        marks: 2,
        questionText: "State two differences between arteries and veins.",
        chapterName: "Life Processes",
        likelihoodScore: 92,
        solutionSteps: [
          "1. Arteries carry oxygenated blood away from heart (thick walls); veins carry deoxygenated blood to heart (thin walls).",
          "2. Veins have valves to prevent backflow; arteries do not have valves.",
        ],
      },
      {
        id: "q27",
        questionNumber: 27,
        section: "C",
        marks: 3,
        questionText: "An object is placed at a distance of 10 cm in front of a concave mirror of focal length 15 cm. Find the nature, position, and magnification of the image formed.",
        chapterName: "Light - Reflection and Refraction",
        likelihoodScore: 96,
        solutionSteps: [
          "Using mirror formula: 1/f = 1/v + 1/u",
          "u = -10 cm, f = -15 cm => 1/v = -1/15 - (-1/10) = 1/30 => v = +30 cm (Virtual & Erect behind mirror)",
          "Magnification m = -v/u = -30/(-10) = +3 (Magnified 3 times)",
        ],
        examinerTrapWarning: "Remember concave mirror focal length is always negative in Cartesian sign convention.",
      },
      {
        id: "q34",
        questionNumber: 34,
        section: "D",
        marks: 5,
        questionText: "Derive the mathematical expression for Ohm's Law and explain the experimental verification with a circuit diagram.",
        chapterName: "Electricity",
        likelihoodScore: 98,
        solutionSteps: [
          "State statement: V proportional to I at constant temperature (V = IR).",
          "Draw circuit with battery, ammeter in series, voltmeter in parallel, rheostat, key.",
          "Plot V-I linear graph with slope equal to resistance R.",
        ],
      },
      {
        id: "q37",
        questionNumber: 37,
        section: "E",
        marks: 4,
        questionText: "Case Study: Modern periodic classification and trends across periods and groups.",
        chapterName: "Classification of Elements",
        likelihoodScore: 89,
        solutionSteps: [
          "(a) Atomic radius decreases across a period due to increased effective nuclear charge.",
          "(b) Electronegativity increases across a period and decreases down a group.",
        ],
      },
    ],
  };
}
