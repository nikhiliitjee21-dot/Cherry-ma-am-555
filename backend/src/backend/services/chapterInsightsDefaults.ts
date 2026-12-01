import { ExtractedChapterInsights, InfographicBlueprintData } from "../../types";
import { detectPosterDomain } from "./domainSynthesizers/universalPosterDispatcher";

export interface BuildDefaultOptions {
  fileName: string;
  topic: string;
  subject: string;
  grade: string;
  rawText: string;
}

/**
 * Builds default fallback insights when Gemini API is rate-limited or unavailable.
 */
export function buildDefaultChapterInsights(opts: BuildDefaultOptions): ExtractedChapterInsights {
  const { fileName, topic, subject, grade, rawText } = opts;
  const cleanTitle = (topic || fileName.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ")).trim();
  const domain = detectPosterDomain(subject, cleanTitle, [rawText]);
  const lowerTitle = cleanTitle.toLowerCase();

  let detectedSubject = subject || "Science";
  let keyFormulas = [
    { formulaLatex: "\\vec{F} = m \\cdot \\vec{a}", name: "Newton's Second Law", siUnit: "N (Newton)" },
    { formulaLatex: "P = \\frac{F}{A}", name: "Pressure Definition", siUnit: "Pa (Pascal)" },
  ];
  let examTraps = [
    {
      misconception: "Confusing scalar magnitudes with vector directions",
      correctConcept: "Resolve vectors along coordinate axes before arithmetic summation",
      trapAlert: "Frequent source of negative marking in exams",
    },
  ];

  if (domain === "chemistry") {
    detectedSubject = "Chemistry";
    if (lowerTitle.includes("ammonia") || lowerTitle.includes("haber")) {
      keyFormulas = [
        { formulaLatex: "\\text{N}_2 + 3\\text{H}_2 \\rightleftharpoons 2\\text{NH}_3 \\quad (\\Delta H = -92.4\\text{ kJ})", name: "Haber Equilibrium Reaction", siUnit: "1 : 3 Ratio" },
        { formulaLatex: "\\text{NH}_3 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{NH}_4^+ + \\text{OH}^-", name: "Basic Nature in Water", siUnit: "Alkaline Solution" },
      ];
    } else if (lowerTitle.includes("organic") || lowerTitle.includes("carbon") || lowerTitle.includes("iupac")) {
      keyFormulas = [
        { formulaLatex: "\\text{Prefix} + \\text{Root Word} + \\text{Primary Suffix} + \\text{Secondary Suffix}", name: "IUPAC Word Architecture", siUnit: "Universal Nomenclature" },
        { formulaLatex: "\\text{C}_n\\text{H}_{2n+2} \\quad [\\text{Alkane Homologous Series}]", name: "Alkane General Formula", siUnit: "Saturated Hydrocarbon" },
      ];
    } else {
      keyFormulas = [
        { formulaLatex: "\\text{pH} = -\\log_{10}[\\text{H}^+]", name: "pH Scale Formula", siUnit: "Acidity / Basicity" },
        { formulaLatex: "[\\text{H}^+][\\text{OH}^-] = 10^{-14} \\quad (\\text{at } 25^\\circ\\text{C})", name: "Ionic Product of Water", siUnit: "Neutral Equilibrium" },
      ];
    }
    examTraps = [
      {
        misconception: "Confusing physical dilution with neutralisation reaction states",
        correctConcept: "Neutralisation requires stoichiometric balance of acid H+ and base OH- ions",
        trapAlert: "High frequency mistake in qualitative chemistry questions",
      },
    ];
  } else if (domain === "mathematics") {
    detectedSubject = "Mathematics";
    if (lowerTitle.includes("section") || lowerTitle.includes("trisection") || lowerTitle.includes("division")) {
      keyFormulas = [
        { formulaLatex: "P(x,y) = \\left( \\frac{m_1x_2 + m_2x_1}{m_1+m_2}, \\frac{m_1y_2 + m_2y_1}{m_1+m_2} \\right)", name: "Internal Section Formula", siUnit: "Coordinate Ratio" },
        { formulaLatex: "M = \\left( \\frac{x_1+x_2}{2}, \\frac{y_1+y_2}{2} \\right)", name: "Midpoint Formula (1:1 Ratio)", siUnit: "Equal Division" },
      ];
    } else if (lowerTitle.includes("coordinate") || lowerTitle.includes("slope") || lowerTitle.includes("line")) {
      keyFormulas = [
        { formulaLatex: "y - y_1 = m(x - x_1)", name: "Point-Slope Equation", siUnit: "Linear Locus" },
        { formulaLatex: "m = \\frac{y_2 - y_1}{x_2 - x_1} = \\tan\\theta", name: "Slope / Gradient", siUnit: "Inclination Angle" },
      ];
    } else {
      keyFormulas = [
        { formulaLatex: "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}", name: "Quadratic Root Formula", siUnit: "Real / Complex Roots" },
        { formulaLatex: "D = b^2 - 4ac \\quad [D \\ge 0 \\implies \\text{Real Roots}]", name: "Discriminant Criterion", siUnit: "Root Nature" },
      ];
    }
    examTraps = [
      {
        misconception: "Swapping x1 and x2 cross-multiplication coordinates in ratios",
        correctConcept: "Cross-multiply ratio m1 with point B(x2, y2) and m2 with point A(x1, y1)",
        trapAlert: "Negative sign errors in coordinate geometry calculations",
      },
    ];
  } else if (domain === "biology") {
    detectedSubject = "Biology";
    keyFormulas = [
      { formulaLatex: "P = \\frac{1}{f \\text{ (in meters)}}", name: "Lens Power (Vision Correction)", siUnit: "D (Dioptre)" },
      { formulaLatex: "d_{\\text{near}} = 25\\text{ cm} \\quad [\\text{Normal Human Eye}]", name: "Least Distance of Distinct Vision", siUnit: "Near Point" },
    ];
    examTraps = [
      {
        misconception: "Prescribing convex lens for Myopia instead of Concave diverging lens",
        correctConcept: "Myopia (near-sightedness) is corrected with a concave lens to diverge rays onto retina",
        trapAlert: "Frequently confused in lens defect numerical problems",
      },
    ];
  } else if (domain === "social_science") {
    detectedSubject = "Social Science";
    keyFormulas = [
      { formulaLatex: "\\text{Civil Code 1804: Equality Before Law} + \\text{Right to Property}", name: "Napoleonic Code Core Law", siUnit: "Legal Reform" },
      { formulaLatex: "\\text{Net Migration} = \\text{Immigration (Inflow)} - \\text{Emigration (Outflow)}", name: "Demographic Net Migration", siUnit: "Demographic Vector" },
    ];
    examTraps = [
      {
        misconception: "Assuming Napoleon's administrative reforms brought political freedom",
        correctConcept: "Administrative modernization occurred without political liberty; censorship and conscription sparked hostility",
        trapAlert: "Classic 5-mark board exam reasoning trap",
      },
    ];
  } else {
    detectedSubject = "Physics";
    if (lowerTitle.includes("prism") || lowerTitle.includes("refraction") || lowerTitle.includes("optics")) {
      keyFormulas = [
        { formulaLatex: "A + \\delta = i_1 + i_2", name: "Prism Angle & Deviation Law", siUnit: "Degrees / Radians" },
        { formulaLatex: "\\mu = \\frac{\\sin\\left(\\frac{A+\\delta_m}{2}\\right)}{\\sin\\left(\\frac{A}{2}\\right)}", name: "Prism Refractive Index Equation", siUnit: "Dimensionless Ratio" },
      ];
    } else if (lowerTitle.includes("circuit") || lowerTitle.includes("electric") || lowerTitle.includes("current") || lowerTitle.includes("ohm")) {
      keyFormulas = [
        { formulaLatex: "V = I \\cdot R", name: "Ohm's Law", siUnit: "V (Volt)" },
        { formulaLatex: "R_s = R_1 + R_2, \\quad \\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2}", name: "Equivalent Resistance Law", siUnit: "\\Omega \\text{ (Ohm)}" },
      ];
    }
  }

  return {
    adoptedPersona: `Senior Research Professor in ${detectedSubject}`,
    coreDomain: detectedSubject,
    chapterTitle: cleanTitle,
    subject: detectedSubject,
    grade,
    summary: `High-yield chapter summary and distilled insights for ${cleanTitle}.`,
    executiveSummary: `This chapter establishes the core axioms, quantitative models, and systemic applications of ${cleanTitle}.`,
    coreThesis: `Understanding the mathematical and theoretical governing laws of ${cleanTitle} provides a predictive framework for academic mastery.`,
    coreConcepts: [
      `Core theoretical foundations of ${cleanTitle}`,
      "Governing equations and qualitative relationships",
      "Experimental observations and numerical bounds",
    ],
    detailedFrameworks: [
      { name: "Primary Governing Law", explanation: `Core foundational mechanism governing ${cleanTitle}`, practicalApplication: "Foundation for all numerical derivations" },
      { name: "Equilibrium Boundary Conditions", explanation: "Constraints under which system invariants hold", practicalApplication: "Solving complex multi-variable problems" },
    ],
    technicalVocabulary: [
      { term: "Invariant Condition", definition: "A physical or mathematical property that remains unchanged under specific transformations." },
      { term: "Equilibrium State", definition: "A state in which opposing forces or influences are balanced." },
    ],
    criticalAnalysis: {
      unstatedAssumptions: ["Ideal boundary conditions without friction or external dissipative factors."],
      limitations: ["Applies within non-relativistic and standard temperature/pressure regimes."],
      counterArguments: ["Non-linear anomalies observed in real-world high-energy environments."],
    },
    activeRecallQuestions: [
      { question: `What is the primary governing equation of ${cleanTitle} and how does it scale?`, answerKey: ["State governing formula", "Identify proportionality of variables"] },
    ],
    keyFormulas,
    examTraps,
    mnemonics: [{ acronym: "F-A-S-T", explanation: "Formula, Application, Steps, Trap avoidance" }],
    caseStudies: [
      {
        title: "Standard Case Study Scenario",
        scenario: `Observing change in parameters during physical/chemical changes in ${cleanTitle}.`,
        explanation: "Master governing principles across reference boundary conditions.",
        examAngle: "Section D Case-Based Problem",
      },
    ],
    visualDiagramDescription: `Schematic visual representation illustrating fundamental relationships in ${cleanTitle}.`,
    keyTakeaways: [
      "Re-verify SI units before numerical computation",
      "Watch out for sign convention and notation traps",
      "Memorize the primary governing formula",
    ],
    extractedAt: new Date().toISOString(),
    sourceFileName: fileName,
  };
}

/**
 * Builds default blueprint matching Prompt 2 specifications.
 */
export function buildDefaultBlueprint(insights: ExtractedChapterInsights): InfographicBlueprintData {
  return {
    colorPalette: {
      primaryColor: "#796AEF",
      accentColor: "#F59E0B",
      neutralBg: "#F8FAFC",
      headingFont: "Outfit, sans-serif",
      bodyFont: "Inter, sans-serif",
    },
    heroHook: {
      title: `${insights.chapterTitle}: The Master Blueprint`,
      subtitle: insights.summary || `1-Page Visual Revision Architecture for Exam Mastery`,
    },
    coreFramework: {
      frameworkName: insights.coreConcepts[0] || "Foundational Governing Model",
      diagramType: "hub_and_spoke",
      description: "Central axiomatic core with surrounding derivative principles and constraints.",
      componentKeywords: insights.coreConcepts.slice(0, 4),
    },
    keyInsightsCards: [
      {
        header: "Core Governing Law",
        punchySentence: "Fundamental relationship dictating behavior across all standard problem regimes.",
        iconSuggestion: "Icon: Target compass for precision tracking",
      },
      {
        header: "Boundary Conditions",
        punchySentence: "Critical threshold limits where transition effects and equilibrium changes occur.",
        iconSuggestion: "Icon: Shield protecting against edge-case anomalies",
      },
      {
        header: "Examiner Trap Warning",
        punchySentence: "Beware of sign convention flips and unstated unit conversion pitfalls.",
        iconSuggestion: "Icon: Warning triangle for high-frequency exam traps",
      },
    ],
    technicalGlossaryPillars: (insights.technicalVocabulary || [
      { term: "Axiom", definition: "A foundational premise taken to be true." },
      { term: "Equilibrium", definition: "Balanced forces producing net zero acceleration." },
      { term: "Invariant", definition: "A quantity that remains constant under transformation." },
    ]).slice(0, 3).map((t) => ({ term: t.term, oneLineDefinition: t.definition })),
    criticalTakeawayCallout: {
      headline: "The Golden Exam Rule",
      mainLimitationOrRule: insights.keyTakeaways[0] || "Always standardize SI units and double-check coordinate signs before calculating.",
    },
  };
}
