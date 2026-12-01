import { ExtractedChapterInsights } from "../../../types";
import { UnifiedPosterData } from "../../../types/unifiedInfographicTypes";
import { synthesizePrismRefractionPoster } from "./prismRefractionSynthesizer";
import { synthesizeCircularMotionPoster } from "./circularMotionSynthesizer";
import { synthesizeDynamicInsightPoster } from "./dynamicInsightPosterSynthesizer";

export function synthesizePhysicsPoster(
  insights: ExtractedChapterInsights,
  subject: string,
  grade: string,
  title: string
): UnifiedPosterData {
  const t = `${title} ${insights.coreConcepts.join(" ")}`.toLowerCase();
  if (t.includes("prism") || t.includes("refraction") || t.includes("deviation") || t.includes("optics") || (t.includes("light") && !t.includes("electricity"))) {
    return synthesizePrismRefractionPoster(insights, subject, grade, title);
  }

  if (
    t.includes("circular") ||
    t.includes("centripetal") ||
    t.includes("centrifugal") ||
    t.includes("angular") ||
    t.includes("banking") ||
    (t.includes("rotat") && !t.includes("optical"))
  ) {
    return synthesizeCircularMotionPoster(insights, subject, grade, title);
  }

  const isForcePressure =
    title.toLowerCase().includes("force") ||
    title.toLowerCase().includes("pressure") ||
    title.toLowerCase().includes("thrust");

  if (!isForcePressure && (insights.rawInsight || insights.coreConcepts.length > 2)) {
    return synthesizeDynamicInsightPoster(insights, "physics", subject, grade, title);
  }

  const f1 = insights.keyFormulas[0] || {
    name: "Governing Force Equation",
    formulaLatex: "\\vec{F} = m \\cdot \\vec{a}",
    siUnit: "N (Newton)",
  };
  const f2 = insights.keyFormulas[1] || {
    name: "Pressure / Energy Definition",
    formulaLatex: "P = \\frac{F}{A}",
    siUnit: "Pa (Pascal)",
  };

  return {
    domain: "physics",
    heroHeader: {
      title: title.toUpperCase(),
      subtitle: `${subject} – ${grade} | Chapter: ${title}`,
      badgeIcon: "lightbulb",
      stickyNote: "Small Concepts... Big Ideas!",
      domain: "physics",
    },
    modules: [
      {
        id: "mod-1-big-idea",
        number: 1,
        title: "THE BIG IDEA",
        subtitle: "The entire chapter can be understood as one connected chain:",
        colorTheme: "navy",
        layoutType: "hybrid_flow",
        data: {
          chain: [
            { label: "FORCE", color: "blue" },
            { label: "EFFECT", color: "sky" },
            { label: "TURNING EFFECT", color: "amber" },
            { label: "THRUST", color: "purple" },
            { label: "PRESSURE", color: "rose" },
            { label: "LIQUID PRESSURE", color: "teal" },
          ],
          definitionTitle: isForcePressure ? "Force" : f1.name,
          definitionBody:
            insights.summary ||
            "A push or pull acting upon an object resulting from its interaction with another object.",
          bullets: insights.coreConcepts.slice(0, 4),
          pushPullLabel: "Push / Pull",
        },
      },
      {
        id: "mod-2-primary-law",
        number: 2,
        title: isForcePressure
          ? "TURNING EFFECT = MOMENT OF FORCE"
          : `${f1.name.toUpperCase()} = CORE GOVERNING LAW`,
        subtitle: isForcePressure
          ? "When a body is pivoted, force can produce rotation."
          : insights.coreConcepts[0] || "Governing mathematical relationship.",
        colorTheme: "emerald",
        layoutType: "formula_matrix",
        data: {
          formulaLatex: isForcePressure ? "M = F \\times d" : f1.formulaLatex,
          variablesExplanation: isForcePressure
            ? "where d is the perpendicular distance from the pivot to the line of action of force."
            : f1.variables || `Governed by parameters in ${f1.name}.`,
          mostImportantInsight: isForcePressure
            ? "Same force + larger perpendicular distance ➔ larger turning effect."
            : `Master ${f1.name}: proportional sensitivity determines system response.`,
          insightPoints: isForcePressure
            ? [
                "a long spanner is easier to use,",
                "a door handle is placed away from the hinges,",
                "changing the point/direction of force changes rotation.",
              ]
            : insights.keyTakeaways.slice(0, 3),
          unit: isForcePressure ? "N · m" : f1.siUnit || "SI Unit",
          numericalPatterns: isForcePressure
            ? [
                { formulaLatex: "M = Fd" },
                { formulaLatex: "F = \\frac{M}{d}" },
                { formulaLatex: "d = \\frac{M}{F}" },
              ]
            : [{ formulaLatex: f1.formulaLatex }, { formulaLatex: f2.formulaLatex }],
          deductiveTakeaway: isForcePressure
            ? "So if you halve the distance, you need twice the force for the same moment."
            : "Doubling driving input directly shifts dynamic equilibrium.",
        },
      },
      {
        id: "mod-3-contrast",
        number: 3,
        title: isForcePressure
          ? "THRUST vs PRESSURE — DON'T MIX THEM"
          : `${f1.name.toUpperCase()} vs ${f2.name.toUpperCase()} — CONTRAST`,
        colorTheme: "purple",
        layoutType: "contrast_grid",
        data: {
          conceptA: {
            title: isForcePressure ? "Thrust" : f1.name,
            definition: isForcePressure
              ? "Force acting normally / perpendicularly on a surface"
              : insights.coreConcepts[0] || "Primary governing variable",
            formulaLatex: isForcePressure ? "T = F" : f1.formulaLatex,
            nature: isForcePressure ? "Vector quantity" : "Vector quantity",
            unit: isForcePressure ? "Unit: N" : `Unit: ${f1.siUnit || "N"}`,
            dependsOn: isForcePressure ? "Depends on force" : "Independent physical state",
          },
          conceptB: {
            title: isForcePressure ? "Pressure" : f2.name,
            definition: isForcePressure
              ? "Thrust per unit area"
              : insights.coreConcepts[1] || "Derived boundary response",
            formulaLatex: isForcePressure ? "P = \\frac{F}{A}" : f2.formulaLatex,
            nature: isForcePressure ? "Scalar quantity" : "Scalar quantity",
            unit: isForcePressure ? "Unit: Pa" : `Unit: ${f2.siUnit || "Pa"}`,
            dependsOn: isForcePressure ? "Depends on force and area" : "Area & boundary conditions",
          },
          keyRelationships: isForcePressure
            ? ["P \\propto F", "P \\propto \\frac{1}{A}"]
            : [`${f1.name} \\propto Rate`, `Sensitivity \\propto \\frac{1}{R}`],
          thereforePoints: isForcePressure
            ? ["• More force ➔ more pressure", "• More area ➔ less pressure", "• Less area ➔ more pressure"]
            : ["• Direct proportional scaling", "• Inverse sensitivity at boundaries"],
        },
      },
      {
        id: "mod-4-extreme-cases",
        number: 4,
        title: isForcePressure
          ? "SMALL AREA = HIGH PRESSURE vs LARGE AREA = LOW PRESSURE"
          : "BOUNDARY REGIMES & CRITICAL LIMITS",
        colorTheme: "cyan",
        layoutType: "classified_cards",
        data: {
          cards: [
            {
              badge: "High Pressure (Small Area)",
              condition: "Sharp / pointed ➔ small contact area ➔ high pressure",
              examples: ["nail", "needle", "knife edge", "pointed heel", "push pin"],
              color: "rose",
            },
            {
              badge: "Low Pressure (Large Area)",
              condition: "Broad surface ➔ large contact area ➔ low pressure",
              examples: [
                "camel's broad feet",
                "skis on snow",
                "wide building foundations",
                "tank caterpillar tracks",
                "railway sleepers",
              ],
              color: "emerald",
            },
          ],
        },
      },
      {
        id: "mod-5-liquid-pressure",
        number: 5,
        title: isForcePressure
          ? "LIQUID PRESSURE & HYDROSTATIC PARADOX"
          : "EXPERIMENTAL OBSERVATION & PARAMETER SENSITIVITY",
        colorTheme: "navy",
        layoutType: "hybrid_flow",
        data: {
          points: [
            "Liquids exert pressure: downward, sideways, and in all directions.",
            "Liquid pressure depends on depth/height of liquid column and density.",
            "Hydrostatic Paradox: Liquid in connected tubes settles at the same level regardless of shape or volume.",
          ],
          therefore: "Greater depth ➔ greater pressure; Greater density ➔ greater pressure.",
          paradoxNote: "Same connected liquid ➔ same level (P = h · ρ · g).",
        },
      },
      {
        id: "mod-6-applications-table",
        number: 6,
        title: "EVERYDAY APPLICATIONS & PROBLEM-SOLVING MAP",
        colorTheme: "emerald",
        layoutType: "systematic_table",
        data: {
          headers: ["Application", "Physics Behind It", "Quick Rule"],
          rows: [
            { cols: ["Sharp nail", "Small area ➔ high pressure", "P = F / A"] },
            { cols: ["Knife blade", "Thin edge ➔ piercing pressure", "Area ↓ ➔ Pressure ↑"] },
            { cols: ["Camel's feet", "Broad pads ➔ spreads weight", "Large Area ➔ low sink"] },
            { cols: ["Skis", "Long surface ➔ doesn't sink in snow", "P = F / A"] },
            { cols: ["Dam bottom thicker", "Liquid pressure increases with depth", "P = h · ρ · g"] },
            { cols: ["Water pipe leakage", "Deeper hole shoots water farther", "Jet velocity v = √(2gh)"] },
          ],
        },
      },
    ],
    bottomBar: {
      memoryChain: [
        { label: "FORCE", formulaOrRule: "Push/Pull ➔ motion", color: "blue" },
        { label: "MOMENT", formulaOrRule: "M = F × d", color: "amber" },
        { label: "THRUST", formulaOrRule: "Force normal to surface", color: "purple" },
        { label: "PRESSURE", formulaOrRule: "P = F / A", color: "rose" },
        { label: "LIQUID PRESSURE", formulaOrRule: "Depth ↑ ➔ Pressure ↑", color: "teal" },
      ],
      highValueInsights: [
        "A force doesn't always produce translation; with a pivot, it produces rotation.",
        "Use the perpendicular distance, not any distance, in torque calculations.",
        "Pressure is not the same as force: area matters fundamentally.",
        "Liquid pressure acts equally in all directions at the same depth.",
        "Pressure increases proportionally with depth/height and liquid density.",
      ],
      footerSlogan: "Understand the Concept ➔ See the Connection ➔ Score Better!",
    },
  };
}
