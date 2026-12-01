import { TenBlockPosterData } from "../../types";

export function getForcePressureTenBlockData(
  grade: string,
  title: string
): TenBlockPosterData {
  return {
    subtitleBar: `ICSE Active Physics – ${grade} | Chapter: ${title}`,
    tagline: "Small Concepts... Big Ideas!",
    bigIdea: {
      connectedChain: [
        { label: "FORCE", color: "blue" },
        { label: "EFFECT", color: "sky" },
        { label: "TURNING EFFECT", color: "amber" },
        { label: "THRUST", color: "indigo" },
        { label: "PRESSURE", color: "rose" },
        { label: "LIQUID PRESSURE", color: "teal" },
      ],
      coreDefinition:
        "A force is a push or pull that can: start/stop motion, increase/decrease speed, change direction, or change shape/size.",
      definitionBullets: [
        "start/stop motion",
        "increase/decrease speed",
        "change direction",
        "change shape or size",
      ],
      pushPullLabel: "Push / Pull",
    },
    primaryLaw: {
      title: "TURNING EFFECT = MOMENT OF FORCE",
      principleStatement: "When a body is pivoted, force can produce rotation.",
      formulaLatex: "M = F \\times d",
      variablesExplanation:
        "where d is the perpendicular distance from the pivot to the line of action of force.",
      mostImportantInsight:
        "Same force + larger perpendicular distance ➔ larger turning effect.",
      insightExplanationPoints: [
        "a long spanner is easier to use,",
        "a door handle is placed away from hinges,",
        "changing the point/direction of force changes rotation.",
      ],
      unit: "N m",
      numericalPatterns: [
        { formulaLatex: "M = F \\cdot d" },
        { formulaLatex: "F = \\frac{M}{d}" },
        { formulaLatex: "d = \\frac{M}{F}" },
      ],
      proportionalityIntuition:
        "So if you halve the distance, you need twice the force for the same moment.",
    },
    contrastSection: {
      title: "THRUST vs PRESSURE — DON'T MIX THEM",
      conceptA: {
        name: "Thrust",
        definition: "Force acting normally/perpendicularly on a surface",
        formulaLatex: "T = F",
        nature: "Vector quantity",
        unit: "N",
        dependsOn: "Depends on force",
      },
      conceptB: {
        name: "Pressure",
        definition: "Thrust per unit area",
        formulaLatex: "P = \\frac{F}{A}",
        nature: "Scalar quantity",
        unit: "Pa",
        dependsOn: "Depends on force and area",
      },
      keyRelationships: ["P \\propto F", "\\text{but } P \\propto \\frac{1}{A}"],
      thereforePoints: [
        "More force ➔ more pressure",
        "More area ➔ less pressure",
        "Less area ➔ more pressure",
      ],
    },
    extremeCases: {
      title: "SMALL AREA = HIGH PRESSURE",
      highRegime: {
        badge: "High pressure",
        condition: "Sharp/pointed ➔ small contact area ➔ high pressure",
        examples: ["nail", "needle", "knife edge", "pointed heel", "push pin"],
      },
      lowRegime: {
        badge: "Low pressure",
        condition: "Broad surface ➔ large contact area ➔ low pressure",
        examples: [
          "camel's broad feet",
          "skis",
          "wide building foundations",
          "tank caterpillar tracks",
          "railway sleepers",
          "wide bag straps",
        ],
      },
    },
    mediumPhenomenon: {
      title: "LIQUID PRESSURE — THE DEEPER YOU GO, THE GREATER THE PRESSURE",
      directionalRules: [
        "Liquids exert pressure:",
        "• downward",
        "• sideways",
        "• in all directions.",
      ],
      majorFactors: [
        "Liquid pressure depends on depth/height of liquid column and density.",
      ],
      thereforePoints: [
        "Greater depth ➔ greater pressure",
        "Greater density ➔ greater pressure",
      ],
    },
    whyInvestigation: {
      question: "WHY DOES THE BOTTOM HOLE SHOOT WATER FARTHER?",
      heightReason:
        "The bottom hole has a greater height of water column above it.",
      thereforeRule: "Greater water column ➔ greater liquid pressure.",
      practicalApplicationNote:
        "This is also why dams are made thicker toward the bottom.",
    },
    parameterSensitivity: {
      title: "DENSITY INSIGHT",
      coreRule: "At the same depth: Denser liquid ➔ greater pressure.",
      examplePair: "water vs concentrated sugar solution",
      deduction: "Same depth + higher density ➔ higher liquid pressure.",
      realWorldNote:
        "Mercury is denser than water ➔ mercury produces greater pressure at the same height.",
    },
    paradoxSection: {
      title: "HYDROSTATIC PARADOX",
      explanation:
        "A liquid in connected tubes of different shapes and sizes settles at the exact same level, even though the amounts/volumes of liquid differ.",
      rememberRule:
        "Same connected liquid ➔ same level. (Hydrostatic paradox)",
    },
    everydayApplications: [
      { application: "Sharp nail", scienceBehindIt: "Small area ➔ high pressure" },
      { application: "Knife/blade", scienceBehindIt: "Small area ➔ high pressure" },
      { application: "Pointed heel", scienceBehindIt: "Small area ➔ high pressure" },
      { application: "Camel's feet", scienceBehindIt: "Large area ➔ low pressure" },
      { application: "Skis", scienceBehindIt: "Large area ➔ low pressure" },
      { application: "Tank tracks", scienceBehindIt: "Large area ➔ low pressure" },
      { application: "Wide foundation", scienceBehindIt: "Large area ➔ low pressure" },
      { application: "Railway sleepers", scienceBehindIt: "Spread load ➔ lower pressure" },
      { application: "Wide bag straps", scienceBehindIt: "Larger area ➔ lower pressure" },
      { application: "Dam (bottom thicker)", scienceBehindIt: "Liquid pressure increases with depth" },
    ],
    problemSolvingMap: [
      {
        scenarioKeywords: "Rotation / pivot / spanner / door",
        formulaOrRule: "Think: M = Fd",
        iconType: "gear",
      },
      {
        scenarioKeywords: "Nail / needle / heel / skis / camel",
        formulaOrRule: "Think: P = F / A",
        iconType: "pin",
      },
      {
        scenarioKeywords: "Depth / water / dam / hole",
        formulaOrRule: "Think: Liquid pressure ↑ with depth",
        iconType: "water",
      },
      {
        scenarioKeywords: "Water vs another liquid",
        formulaOrRule: "Think: Liquid pressure ↑ with density",
        iconType: "flask",
      },
      {
        scenarioKeywords: "Connected tubes",
        formulaOrRule: "Think: Hydrostatic paradox ➔ liquid seeks its own level",
        iconType: "pipes",
      },
    ],
    examMemoryFormulas: [
      { concept: "FORCE", formulaOrRule: "Push/Pull ➔ changes motion or shape" },
      { concept: "MOMENT", formulaOrRule: "M = F \\times d" },
      { concept: "THRUST", formulaOrRule: "Force normal to surface" },
      { concept: "PRESSURE", formulaOrRule: "P = \\frac{F}{A}" },
      { concept: "LIQUID PRESSURE", formulaOrRule: "Depth ↑ ➔ P ↑, Density ↑ ➔ P ↑" },
    ],
    fiveHighValueInsights: [
      "A force doesn't always produce translation; with a pivot, it can produce rotation.",
      "Use the perpendicular distance, not any distance.",
      "Pressure is not the same as force: area matters.",
      "Liquid pressure acts in all directions.",
      "Pressure increases when depth/height or density increases.",
    ],
    footerSlogan:
      "Understand the Concept ➔ See the Connection ➔ Score Better!",
  };
}
