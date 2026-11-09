import { ExtractedChapterInsights } from "../../../types";
import { UnifiedPosterData } from "../../../types/unifiedInfographicTypes";
import { synthesizeSectionFormulaPoster } from "./sectionFormulaSynthesizer";
import { synthesizeDynamicInsightPoster } from "./dynamicInsightPosterSynthesizer";

export function synthesizeMathsPoster(
  insights: ExtractedChapterInsights,
  subject: string,
  grade: string,
  title: string
): UnifiedPosterData {
  const t = `${title} ${insights.coreConcepts.join(" ")}`.toLowerCase();
  if (t.includes("section") || t.includes("trisection") || t.includes("ratio") || t.includes("division") || (t.includes("coordinate") && !t.includes("straight line"))) {
    return synthesizeSectionFormulaPoster(insights, subject, grade, title);
  }

  const cleanTitle =
    insights.chapterTitle && !/^(\d{6,14}|[0-9a-fA-F_-]{6,})$/.test(insights.chapterTitle.trim())
      ? insights.chapterTitle
      : !/^(\d{6,14}|[0-9a-fA-F_-]{6,})$/.test(title.trim())
      ? title
      : "Coordinate Geometry: Straight Lines";

  const isStraightLines =
    cleanTitle.toLowerCase().includes("line") ||
    cleanTitle.toLowerCase().includes("slope") ||
    cleanTitle.toLowerCase().includes("coordinate") ||
    insights.coreConcepts.some((c) => c.toLowerCase().includes("slope") || c.toLowerCase().includes("line"));

  if (!isStraightLines && (insights.rawInsight || insights.coreConcepts.length > 2)) {
    return synthesizeDynamicInsightPoster(insights, "mathematics", subject, grade, title);
  }

  const mathCards =
    !isStraightLines && insights.keyFormulas && insights.keyFormulas.length > 0 && !insights.keyFormulas[0].name.toLowerCase().includes("fundamental")
      ? insights.keyFormulas.slice(0, 4).map((f, i) => ({
          title: `${i + 1}. ${f.name}`,
          formulaLatex: f.formulaLatex,
          variables: f.variables ? `(${f.variables})` : undefined,
          tip: f.siUnit ? `Standard Form / Unit: ${f.siUnit}` : undefined,
        }))
      : [
          {
            title: "1. Slope-Intercept Form",
            formulaLatex: "y = mx + c",
            variables: "(where m = slope, c = y-intercept)",
            tip: "c tells you where the line crosses the y-axis.",
          },
          {
            title: "2. Point-Slope Form",
            formulaLatex: "y - y_1 = m(x - x_1)",
            variables: "(where (x_1, y_1) = given point, m = slope)",
            tip: "Uses the slope and a specific point on the line.",
          },
          {
            title: "3. Two-Points Form",
            formulaLatex: "y - y_1 = \\left(\\frac{y_2 - y_1}{x_2 - x_1}\\right)(x - x_1)",
            variables: "(where (x_1, y_1) and (x_2, y_2) = two fixed points)",
            tip: "First find the slope, then use the point-slope form.",
          },
          {
            title: "4. Slopes of Equally Inclined Lines",
            formulaLatex: "m = \\pm 1",
            variables: "(tan 45° = +1, tan 135° = -1)",
            tip: "A line equally inclined to both axes has a slope of +1 or -1.",
          },
        ];

  return {
    domain: "mathematics",
    heroHeader: {
      title: cleanTitle.toUpperCase(),
      subtitle: `${subject} – ${grade} | Chapter: ${cleanTitle}`,
      badgeIcon: "geometry",
      stickyNote: isStraightLines
        ? "Same Line... Different Forms... Same Equation!"
        : "Governing Mathematical Laws & Exact Forms",
      domain: "mathematics",
    },
    modules: [
      {
        id: "math-mod-1-formula-matrix",
        number: 1,
        title: "CORE MATHEMATICAL FORMULA MATRIX",
        subtitle: isStraightLines
          ? "Key representations and algebraic forms of a straight line in 2D Euclidean space."
          : `Core algebraic expressions and identities for ${cleanTitle}.`,
        colorTheme: "navy",
        layoutType: "formula_matrix",
        data: {
          cards: mathCards,
        },
      },
      {
        id: "math-mod-2-intercepts",
        number: 2,
        title: "GEOMETRIC INTERPRETATION OF INTERCEPTS",
        subtitle: "Intercepts determine specific geometric markers where a line cuts reference boundaries.",
        colorTheme: "emerald",
        layoutType: "contrast_grid",
        data: {
          conceptA: {
            title: "Y-Intercept (c)",
            definition: "Distance from the origin O to point B where the line crosses the y-axis.",
            points: [
              "• Coordinates of this intersection point are (0, c).",
              "• Evaluated algebraically by substituting x = 0.",
            ],
            formulaLatex: "(0, c)",
          },
          conceptB: {
            title: "X-Intercept (a)",
            definition: "Distance from the origin O to point A where the line crosses the x-axis.",
            points: [
              "• Coordinates of this intersection point are (a, 0).",
              "• Evaluated algebraically by substituting y = 0.",
            ],
            formulaLatex: "(a, 0)",
          },
        },
      },
      {
        id: "math-mod-3-strategic-roadmap",
        number: 3,
        title: "STRATEGIC ROADMAP: CHOOSING THE RIGHT FORM OF A LINE",
        subtitle: "Depending on what target coordinates or properties are provided, select optimal form.",
        colorTheme: "purple",
        layoutType: "strategic_roadmap",
        data: {
          types: [
            {
              name: "Type 1: Know Slope + Y-crossing",
              use: "Slope-Intercept Form: y = mx + c",
              why: "The constant term c gives the y-intercept (where x = 0).",
              example: "m = 2, c = 3 ➔ y = 2x + 3",
            },
            {
              name: "Type 2: Know One Point + Slope",
              use: "Point-Slope Form: y - y_1 = m(x - x_1)",
              why: "Uses basic trigonometric projection where tan θ = m.",
              example: "(x₁, y₁) = (2, 3), m = 4 ➔ y - 3 = 4(x - 2)",
            },
            {
              name: "Type 3: Know Two Points",
              use: "Two-Points Form",
              steps: [
                "Step 1: Calculate slope m = (y₂ - y₁) / (x₂ - x₁)",
                "Step 2: Plug m into point-slope equation",
              ],
              example: "(1, 2) and (3, 8) ➔ m = (8-2)/(3-1) = 3 ➔ y - 2 = 3(x - 1)",
            },
          ],
        },
      },
      {
        id: "math-mod-4-slopes-matrix",
        number: 4,
        title: "THE CONSTRAINT OF EQUALLY INCLINED LINES",
        subtitle: "A line is equally inclined to axes if it creates symmetrical geometric angles with x & y axes.",
        colorTheme: "cyan",
        layoutType: "systematic_table",
        data: {
          headers: ["Orientation", "Inclination (θ)", "Slope (m)", "Visual Behavior"],
          rows: [
            { cols: ["Upward (1st quadrant)", "45°", "m = 1 (tan 45°)", "Rises equally as x increases"] },
            { cols: ["Downward (2nd quadrant)", "135° (-45°)", "m = -1 (tan 135°)", "Falls equally as x increases"] },
          ],
          operationalInsight:
            "Whenever a problem uses the phrase 'equally inclined to the axes', immediately isolate m = ±1 as your designated slope parameter.",
        },
      },
    ],
    bottomBar: {
      memoryChain: [
        { label: "SLOPE m", formulaOrRule: "tan θ = (y₂-y₁)/(x₂-x₁)", color: "blue" },
        { label: "Y-INTERCEPT c", formulaOrRule: "(0, c) boundary crossing", color: "sky" },
        { label: "POINT-SLOPE", formulaOrRule: "y - y₁ = m(x - x₁)", color: "purple" },
        { label: "EQUALLY INCLINED", formulaOrRule: "m = ± 1", color: "amber" },
      ],
      highValueInsights: [
        "Parallel lines share equal slopes (m₁ = m₂); perpendicular lines satisfy m₁ · m₂ = -1.",
        "Vertical lines have undefined slope (x = k); horizontal lines have zero slope (y = k).",
        "Converting any linear equation Ax + By + C = 0 to y = (-A/B)x - C/B instantly reveals slope and intercept.",
        "Equally inclined lines mean inclination θ is 45° or 135°, giving m = +1 or -1.",
      ],
      footerSlogan: "Right Form + Correct Interpretation = Easy Solving",
    },
  };
}
