import { ExtractedChapterInsights, TenBlockPosterData } from "../../types";

export function synthesizeGenericTenBlockPoster(
  insights: ExtractedChapterInsights,
  subject: string,
  grade: string,
  title: string
): TenBlockPosterData {
  const f1 = insights.keyFormulas[0] || {
    name: "Governing Law",
    formulaLatex: "\\vec{F} = m \\cdot \\vec{a}",
    siUnit: "SI Standard",
  };
  const f2 = insights.keyFormulas[1] || {
    name: "Rate Equation",
    formulaLatex: "W = \\Delta E",
    siUnit: "Joules",
  };

  const c1 = insights.coreConcepts[0] || "Foundational Principle";
  const c2 = insights.coreConcepts[1] || "Quantitative Constraint";
  const c3 = insights.coreConcepts[2] || "Dynamic Equilibrium";
  const c4 = insights.coreConcepts[3] || "Boundary Behavior";

  const connected = [
    { label: title.slice(0, 15).toUpperCase(), color: "blue" },
    { label: (f1.name || "CORE LAW").slice(0, 15).toUpperCase(), color: "sky" },
    { label: (f2.name || "RELATION").slice(0, 15).toUpperCase(), color: "amber" },
    { label: "CONSTRAINTS", color: "indigo" },
    { label: "APPLICATIONS", color: "rose" },
    { label: "EXAM MASTERY", color: "teal" },
  ];

  return {
    subtitleBar: `${subject} – ${grade} | Chapter: ${title}`,
    tagline: "Small Concepts... Big Ideas!",
    bigIdea: {
      connectedChain: connected,
      coreDefinition:
        insights.summary ||
        `Core principles, governing laws, and experimental relationships of ${title}.`,
      definitionBullets: insights.coreConcepts.slice(0, 4),
      pushPullLabel: "Core Mechanism",
    },
    primaryLaw: {
      title: `${f1.name.toUpperCase()} = CORE GOVERNING LAW`,
      principleStatement:
        c1 || "Governing mathematical relationship for all states in this unit.",
      formulaLatex: f1.formulaLatex,
      variablesExplanation: f1.variables || `Governed by parameters in ${f1.name}.`,
      mostImportantInsight: `Master ${f1.name}: proportional sensitivity determines system response.`,
      insightExplanationPoints: insights.keyTakeaways.slice(0, 3),
      unit: f1.siUnit || "Standard SI",
      numericalPatterns: [
        { formulaLatex: f1.formulaLatex },
        { formulaLatex: f2.formulaLatex },
      ],
      proportionalityIntuition: `Doubling the primary variable directly shifts equilibrium according to ${f1.name}.`,
    },
    contrastSection: {
      title: `${f1.name.toUpperCase()} vs ${f2.name.toUpperCase()} — DON'T MIX THEM`,
      conceptA: {
        name: f1.name,
        definition: c1,
        formulaLatex: f1.formulaLatex,
        nature: "Primary state",
        unit: f1.siUnit || "SI Unit",
        dependsOn: "Direct physical parameters",
      },
      conceptB: {
        name: f2.name,
        definition: c2,
        formulaLatex: f2.formulaLatex,
        nature: "Derived response",
        unit: f2.siUnit || "SI Unit",
        dependsOn: "Secondary factors & boundary limits",
      },
      keyRelationships: [
        `${f1.name} \\propto \\text{Rate}`,
        `\\text{Sensitivity} \\propto \\frac{1}{\\text{Resistance}}`,
      ],
      thereforePoints: [
        "Increase parameter ➔ accelerated response",
        "Higher resistance ➔ damped magnitude",
        "Conserve mass and energy at boundary",
      ],
    },
    extremeCases: {
      title: "EXTREME REGIMES: HIGH vs LOW BEHAVIOR",
      highRegime: {
        badge: "High Regime",
        condition: "Maximum driving parameter ➔ peak saturation",
        examples: [
          insights.caseStudies[0]?.title || "High temperature / high stress",
          "Concentrated limits",
          "Rapid transient reaction",
        ],
      },
      lowRegime: {
        badge: "Low Regime",
        condition: "Minimum parameter ➔ baseline stability",
        examples: [
          insights.caseStudies[1]?.title || "Standard temperature & pressure",
          "Dilute equilibrium",
          "Steady state laminar flow",
        ],
      },
    },
    mediumPhenomenon: {
      title: `${title.toUpperCase()} — SYSTEM BEHAVIOR & DIRECTIONAL LAWS`,
      directionalRules: [
        "System behaves under:",
        "• Conservation of energy",
        "• Directional gradient flow",
        "• Isotropic equilibrium in all axes.",
      ],
      majorFactors: [c3, c4],
      thereforePoints: [
        "Higher driving potential ➔ higher flux",
        "Equilibrium restores naturally when unconstrained",
      ],
    },
    whyInvestigation: {
      question: `WHY DOES ${title.toUpperCase()} EXHIBIT CRUCIAL VARIATION?`,
      heightReason:
        insights.coreConcepts[2] ||
        "Differential accumulation of energy and potential gradient across the boundary.",
      thereforeRule: "Greater driving gradient ➔ stronger downstream response.",
      practicalApplicationNote:
        insights.caseStudies[0]?.scenario ||
        "This is the fundamental reason industrial systems require reinforced safety boundaries.",
    },
    parameterSensitivity: {
      title: "PARAMETER SENSITIVITY & MEDIUM INSIGHT",
      coreRule: "Under identical boundaries: Denser/Higher parameter ➔ greater effect.",
      examplePair: "Standard state vs Concentrated/High-stress condition",
      deduction: "Same input + higher intrinsic medium constant ➔ greater output.",
      realWorldNote:
        insights.examTraps[0]?.correctConcept ||
        "Always account for medium permittivity and specific density constants.",
    },
    paradoxSection: {
      title: "COUNTER-INTUITIVE PRINCIPLE & CRUCIAL TRAP",
      explanation:
        insights.examTraps[0]?.misconception ||
        "Commonly misunderstood physical relationship where intuition misleads without mathematical balance.",
      rememberRule:
        insights.examTraps[0]?.correctConcept ||
        "Remember: Standard boundary conditions enforce invariant state equilibrium.",
    },
    everydayApplications: insights.caseStudies.map((cs) => ({
      application: cs.title,
      scienceBehindIt: cs.explanation,
    })),
    problemSolvingMap: [
      {
        scenarioKeywords: `${f1.name} / Primary Given Data`,
        formulaOrRule: `Think: ${f1.name} ➔ ${f1.formulaLatex}`,
        iconType: "gear",
      },
      {
        scenarioKeywords: `${f2.name} / Secondary Response`,
        formulaOrRule: `Think: ${f2.name} ➔ ${f2.formulaLatex}`,
        iconType: "pin",
      },
      {
        scenarioKeywords: "Boundary Equilibrium",
        formulaOrRule: "Think: Conservation of energy & flux balance",
        iconType: "water",
      },
      {
        scenarioKeywords: "Medium or Density shift",
        formulaOrRule: "Think: Proportional scaling factor",
        iconType: "flask",
      },
      {
        scenarioKeywords: "Trick / Counter-intuitive case",
        formulaOrRule: `Think: ${insights.examTraps[0]?.correctConcept?.slice(0, 45) || "Check invariant laws"}`,
        iconType: "pipes",
      },
    ],
    examMemoryFormulas: insights.keyFormulas.slice(0, 5).map((f) => ({
      concept: f.name.toUpperCase(),
      formulaOrRule: f.formulaLatex,
    })),
    fiveHighValueInsights:
      insights.keyTakeaways.length >= 5
        ? insights.keyTakeaways.slice(0, 5)
        : [
            ...insights.keyTakeaways,
            "Re-verify SI units before numerical computation.",
            "Watch out for sign convention traps on vectors.",
            "Identify the invariant quantity before solving multi-step equations.",
            "Ensure formula variables match the precise question parameters.",
          ].slice(0, 5),
    footerSlogan: "Understand the Concept ➔ See the Connection ➔ Score Better!",
  };
}
