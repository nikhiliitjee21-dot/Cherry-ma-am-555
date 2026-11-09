import { ExtractedChapterInsights } from "../../../types";
import { UnifiedPosterData } from "../../../types/unifiedInfographicTypes";

/**
 * Authentic Mathematics Synthesis for Section Formula & Coordinate Geometry
 * Directly mirrors Reference 2 (Section Formula: Complete Guide)
 */
export function synthesizeSectionFormulaPoster(
  insights: ExtractedChapterInsights,
  subject: string,
  grade: string,
  title: string
): UnifiedPosterData {
  return {
    domain: "mathematics",
    heroHeader: {
      title: "COORDINATE GEOMETRY - SECTION FORMULA: COMPLETE GUIDE",
      subtitle: `${subject} – ${grade} | Internal Division, Trisection & Operational Problem Solving Patterns`,
      badgeIcon: "geometry",
      stickyNote: "Internal Division, Strategic Parameter k:1 & Problem Patterns",
      domain: "mathematics",
    },
    modules: [
      {
        id: "math-section-mod-1-core-theorem",
        number: 1,
        title: "THE CORE THEOREM: THE SECTION FORMULA",
        subtitle: "Find the coordinates of a point P(x, y) dividing line segment AB internally in ratio m₁ : m₂.",
        colorTheme: "navy",
        layoutType: "formula_matrix",
        data: {
          formulaLatex: "x = \\frac{m_1 x_2 + m_2 x_1}{m_1 + m_2} \\quad \\text{and} \\quad y = \\frac{m_1 y_2 + m_2 y_1}{m_1 + m_2}",
          variablesExplanation: "where A(x₁, y₁) and B(x₂, y₂) are endpoints, and P(x, y) divides AB internally in ratio m₁ : m₂.",
          mostImportantInsight: "Special Case (Mid-point): If m₁ = m₂, then P divides AB in ratio 1 : 1.",
          deductiveTakeaway: "Mid-point M = ((x₁ + x₂)/2, (y₁ + y₂)/2)",
          noteTitle: "NOTES & CONSTRAINTS",
          notePoints: [
            "m₁, m₂ are positive real numbers.",
            "Formula is valid for internal division only.",
            "If m₁ = m₂, then P is the exact geometric mid-point of AB.",
          ],
        },
      },
      {
        id: "math-section-mod-2-strategies",
        number: 2,
        title: "OPERATIONAL STRATEGIES & SHORTENING METHODS",
        subtitle: "Replace two unknowns with parameter k:1 to solve coordinate questions in half the time.",
        colorTheme: "emerald",
        layoutType: "strategic_roadmap",
        data: {
          types: [
            {
              name: "STRATEGY 1: The Constant Substitution (k : 1) Method",
              use: "Let ratio be k : 1, where k = m₁ / m₂",
              why: "Solving for single variable k requires only ONE coordinate equation (x or y). Choose whichever coordinate is known!",
              example: "x = (k·x₂ + x₁)/(k + 1)  and  y = (k·y₂ + y₁)/(k + 1)",
            },
            {
              name: "STRATEGY 2: Intersection with Axes or Linear Lines",
              use: "Set unknown coordinate to zero on reference boundary",
              why: "Any point on x-axis has y = 0. Set y = (k·y₂ + y₁)/(k + 1) = 0 to isolate k immediately.",
              example: "If dividing point lies on line y = 3, substitute y = 3 into (k·y₂ + y₁)/(k + 1) = 3 to solve k.",
            },
          ],
          takeawayTitle: "KEY TAKEAWAY",
          takeawayPoints: [
            "Replace two unknowns (m₁, m₂) with one parameter k.",
            "Use the most convenient coordinate equation to solve faster.",
            "Recap formula: x = (k·x₂ + x₁)/(k + 1), y = (k·y₂ + y₁)/(k + 1) (for any real k > 0).",
          ],
        },
      },
      {
        id: "math-section-mod-3-trisection",
        number: 3,
        title: "POINTS OF TRISECTION (SECTION 13.3)",
        subtitle: "Trisection divides segment AB into 3 equal parts using two points P and Q (AP = PQ = QB).",
        colorTheme: "purple",
        layoutType: "contrast_grid",
        data: {
          conceptA: {
            title: "Finding Point P (Ratio 1 : 2)",
            definition: "Point P splits the line segment internally in a ratio of 1 : 2.",
            formulaLatex: "P\\left(\\frac{1\\cdot x_2 + 2\\cdot x_1}{1 + 2}, \\frac{1\\cdot y_2 + 2\\cdot y_1}{1 + 2}\\right) = \\left(\\frac{x_2 + 2x_1}{3}, \\frac{y_2 + 2y_1}{3}\\right)",
            points: [
              "• Weight of A endpoint is doubled (2·x₁).",
              "• Directly derived from section formula with m₁=1, m₂=2.",
            ],
          },
          conceptB: {
            title: "Finding Point Q (Ratio 2 : 1)",
            definition: "Point Q splits the line segment internally in a ratio of 2 : 1.",
            formulaLatex: "Q\\left(\\frac{2\\cdot x_2 + 1\\cdot x_1}{2 + 1}, \\frac{2\\cdot y_2 + 1\\cdot y_1}{2 + 1}\\right) = \\left(\\frac{2x_2 + x_1}{3}, \\frac{2y_2 + y_1}{3}\\right)",
            points: [
              "• Weight of B endpoint is doubled (2·x₂).",
              "• Note: For n equal parts, use ratios 1:(n-1), 2:(n-2), ..., (n-1):1 successively.",
            ],
          },
        },
      },
      {
        id: "math-section-mod-4-problem-summary",
        number: 4,
        title: "PROBLEM PATTERN REFERENCE SUMMARY",
        subtitle: "Exhaustive four-pattern blueprint for all board exam section formula questions.",
        colorTheme: "amber",
        layoutType: "systematic_table",
        data: {
          headers: ["Situation Pattern", "Objective Strategy", "Active Ratio Target", "Key Equation / Action"],
          rows: [
            {
              cols: [
                "Standard Setup",
                "Find unknown coordinates P(x, y)",
                "Use direct formula with given m₁ : m₂",
                "x = (m₁x₂ + m₂x₁)/(m₁+m₂), y = (m₁y₂ + m₂y₁)/(m₁+m₂)",
              ],
            },
            {
              cols: [
                "Ratio Discovery",
                "Given all coordinates; find ratio",
                "Use the k : 1 method on a single axis",
                "x = (kx₂ + x₁)/(k+1) or y = (ky₂ + y₁)/(k+1) ➔ Solve for k",
              ],
            },
            {
              cols: [
                "Axis Boundary Match",
                "Intersection point sits on x-axis",
                "Set y = 0 in the y-coordinate equation",
                "y = (m₁y₂ + m₂y₁)/(m₁+m₂) = 0 (or using k:1 method)",
              ],
            },
            {
              cols: [
                "Trisection Split",
                "Locate both internal trisection markers",
                "Calculate twice: once at 1:2 and once at 2:1",
                "P: 1:2 ➔ ((x₂+2x₁)/3, (y₂+2y₁)/3), Q: 2:1 ➔ ((2x₂+x₁)/3, (2y₂+y₁)/3)",
              ],
            },
          ],
          operationalInsight:
            "Quick Tips: 1. Choose the simplest coordinate equation to find the ratio. 2. Verify k > 0 for internal division. 3. Substitute k into the other coordinate equation to find the unknown coordinate point.",
        },
      },
    ],
    bottomBar: {
      memoryChain: [
        { label: "SECTION FORMULA", formulaOrRule: "P = ((m₁x₂+m₂x₁)/(m₁+m₂), (m₁y₂+m₂y₁)/(m₁+m₂))", color: "blue" },
        { label: "MID-POINT", formulaOrRule: "M = ((x₁+x₂)/2, (y₁+y₂)/2)", color: "sky" },
        { label: "k : 1 METHOD", formulaOrRule: "x = (kx₂+x₁)/(k+1), y = (ky₂+y₁)/(k+1)", color: "purple" },
        { label: "TRISECTION", formulaOrRule: "Ratios 1:2 and 2:1", color: "amber" },
      ],
      highValueInsights: [
        "In internal division, m₁ and m₂ are always positive; if ratio k turns out negative, division is external.",
        "Points on the x-axis always have y = 0; points on the y-axis always have x = 0.",
        "To find the centroid of a triangle with vertices (x₁, y₁), (x₂, y₂), (x₃, y₃), use G = ((x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3).",
        "Trisection points divide the line segment into three equal segments: AP = PQ = QB.",
      ],
      footerSlogan: "Right Ratio + Correct Substitution = Zero Calculation Trap",
    },
  };
}
