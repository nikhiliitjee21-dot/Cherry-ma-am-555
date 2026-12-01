/**
 * Comprehensive Pedagogical Fallback Generator for Visual Cheat Sheets
 * Coordinates domain selection and returns publication-grade Bento layout.
 */

import { generatePhysicsFallback, generateChemistryFallback } from "./infographicFallbackTemplates";

export function generateUniversalFallback(
  topic: string,
  subject = "Science",
  grade = "Class 10",
  _rawText?: string
): any {
  const cleanTopic = (topic || "Core Academic Concept").trim();
  const lower = cleanTopic.toLowerCase();

  const isPhysics =
    lower.includes("newton") ||
    lower.includes("motion") ||
    lower.includes("force") ||
    lower.includes("gravit") ||
    lower.includes("electr") ||
    lower.includes("optics") ||
    lower.includes("light") ||
    lower.includes("work") ||
    lower.includes("energy");

  const isChemistry =
    lower.includes("ammonia") ||
    lower.includes("acid") ||
    lower.includes("base") ||
    lower.includes("salt") ||
    lower.includes("chemical") ||
    lower.includes("bond") ||
    lower.includes("period") ||
    lower.includes("reaction");

  if (isPhysics) {
    return generatePhysicsFallback(cleanTopic, subject, grade);
  }
  if (isChemistry) {
    return generateChemistryFallback(cleanTopic, subject, grade);
  }

  return generateGeneralFallback(cleanTopic, subject, grade);
}

function generateGeneralFallback(topic: string, subject: string, grade: string) {
  const title = topic.toUpperCase();
  return {
    metadata: {
      title,
      subtitle: `Essential first-principles summary and high-yield revision for ${grade} ${subject}.`,
      domain: "science",
      subjectBadge: subject.toUpperCase(),
      gradeBadge: grade.toUpperCase(),
      chapterBadge: title,
      tagBadge: "HIGH-YIELD REVISION",
      weightageBadge: "8-10 Marks • Exam Master",
      moleculeFormulaLatex: "\\text{" + title + "}",
      relativeMassOrWeight: "Core Syllabus Concept",
      geometricStructure: "Modular Cognitive Schema",
    },
    overviewSection: {
      card1_occurrence: {
        cardTitle: "TAXONOMY & CORE FOUNDATIONS",
        bullets: [
          { label: "First Principles", text: `Governing theoretical definition and axiomatic basis of ${topic}.`, iconKey: "book" },
          { label: "Mathematical Foundation", text: "Quantitative relationships, governing ratios, and boundary definitions.", iconKey: "scale" },
          { label: "Practical Applications", text: "Key laboratory observations, experimental verification, and real-world utility.", iconKey: "sparkles" },
        ],
      },
      card2_forms: {
        cardTitle: "CLASSIFICATION & MANIFESTATIONS",
        items: [
          { id: 1, name: "Fundamental State", description: "Standard operating conditions and baseline theoretical behavior.", badge: "Baseline", iconKey: "layers" },
          { id: 2, name: "Dynamic Transition", description: "Behavior during active transformations, energy transfer, or external shifts.", badge: "Dynamic", iconKey: "cube" },
          { id: 3, name: "Equilibrium Regime", description: "State where opposing tendencies balance and observables remain steady.", badge: "Balanced", iconKey: "atom" },
          { id: 4, name: "Critical Limits", description: "Behavior at upper and lower boundaries where classical approximations fail.", badge: "Boundary", iconKey: "flask" },
        ],
      },
    },
    labOrPrepSection: {
      sectionTitle: "DERIVATION & EXPERIMENTAL SETUP",
      reactantsOrInputs: "Standard initial conditions, controlled parameters, and measurement probes",
      reactionEquationLatex: "\\Delta E = \\int F \\cdot ds = \\text{Constant}",
      precautionsAndDrying: "Ensure all environmental variables are calibrated and baseline zero-error is eliminated.",
      collectionMethod: "Empirical observation with repeated measurement logging to minimize random error.",
      unsuitableAlert: {
        title: "Common Reasoning Error",
        warningText: "Failing to verify boundary conditions before applying generalized formulas.",
        reagentsOrExceptions: ["Overlooking sign conventions", "Assuming constant rates over non-linear domains"],
        balancedEquations: ["\\oint \\vec{B} \\cdot d\\vec{A} = 0"],
      },
    },
    manufactureOrProcessSection: {
      sectionTitle: "ANALYTICAL DECOMPOSITION & STAGES",
      reactantsRatio: "Standard Parameter Ratio = 1 : 1",
      reactionEquationLatex: "\\sum_{i=1}^{n} X_i = \\text{Invariant}",
      favourableConditions: [
        { parameter: "Input Quality", condition: "Controlled parameters", optimalRange: "Within limits", role: "Ensures reproducibility" },
        { parameter: "Constraint State", condition: "Conservation boundary", optimalRange: "Isolated", role: "Prevents energy dissipation" },
        { parameter: "Measurement Window", condition: "Steady-state regime", optimalRange: "t > t_transient", role: "Eliminates startup noise" },
        { parameter: "Validation Rule", condition: "Cross-check with law", optimalRange: "100% agreement", role: "Guarantees theoretical rigor" },
      ],
      flowStages: [
        { stageNumber: 1, stageTitle: "Problem Framing", description: "Identify given variables, target unknowns, and boundary conditions." },
        { stageNumber: 2, stageTitle: "Governing Law Selection", description: "Choose matching theorem or equation without unstated assumptions." },
        { stageNumber: 3, stageTitle: "Mathematical Reduction", description: "Simplify equations symbolically before plugging numeric values." },
        { stageNumber: 4, stageTitle: "Unit & Dimension Check", description: "Verify that final answer carries correct physical dimensions." },
      ],
    },
    caseStudies: [
      { id: 1, title: "Standard Benchmark Case", condition: "Nominal conditions at STP", resultText: "Validates theoretical prediction with 99.8% precision." },
      { id: 2, title: "High-Stress Regime", condition: "Maximum load / saturation", resultText: "Non-linear response emerges, requiring secondary correction terms." },
      { id: 3, title: "Transient Recovery", condition: "Sudden impulse disturbance", resultText: "System oscillates before settling into new equilibrium point." },
      { id: 4, title: "Optimization Case", condition: "Minimizing loss functions", resultText: "Peak efficiency achieved at the symmetric saddle point." },
    ],
    examTrapsSection: {
      title: "EXAM PITFALLS & SILLY MISTAKES",
      traps: [
        {
          trapNumber: 1,
          misconception: "Plugging numbers directly into formulas without stating the underlying theorem.",
          correction: "Examiners award step marks for stating the governing law before computation.",
          examTip: "Always write the full formula in symbols before substituting numeric values.",
        },
        {
          trapNumber: 2,
          misconception: "Forgetting to convert non-standard units (e.g. cm, grams, hours) into SI units.",
          correction: "Convert all quantities to meters, kilograms, and seconds before applying formulas.",
          examTip: "Check your units in the first 10 seconds of reading any problem.",
        },
        {
          trapNumber: 3,
          misconception: "Confusing scalar and vector properties in multi-dimensional problems.",
          correction: "Treat directional quantities with separate orthogonal coordinate components.",
          examTip: "Always specify the direction or sign convention (+/-) alongside the magnitude.",
        },
      ],
    },
    mnemonicSection: {
      acronym: "F.A.S.T.",
      explanation: "Formula stated, Assumptions verified, SI units checked, Trap warnings reviewed.",
    },
    footerNote: "Review this 1-page visual summary 30 minutes before exams for maximum retention.",
  };
}
