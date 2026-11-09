import { ExtractedChapterInsights } from "../../../types";
import { UnifiedPosterData } from "../../../types/unifiedInfographicTypes";

/**
 * Authentic Physics Synthesis for Prism & Optics
 * Directly mirrors Reference 3 (Refraction of Light Through a Prism)
 */
export function synthesizePrismRefractionPoster(
  insights: ExtractedChapterInsights,
  subject: string,
  grade: string,
  title: string
): UnifiedPosterData {
  return {
    domain: "physics",
    heroHeader: {
      title: "REFRACTION OF LIGHT THROUGH A PRISM",
      subtitle: `${subject} – ${grade} | Complete Revision Cheat Sheet: Axiomatic Derivations & Ray Geometry`,
      badgeIcon: "lightbulb",
      stickyNote: "Key Derivation, i-δ Characteristic Curve & Problem Patterns",
      domain: "physics",
    },
    modules: [
      {
        id: "physics-prism-mod-1-derivation",
        number: 1,
        title: "FORMULA & DERIVATIONS",
        subtitle: "Axiomatic proof of total deviation and governing angle relations inside a triangular prism.",
        colorTheme: "navy",
        layoutType: "derivation_cascade",
        data: {
          title: "KEY DERIVATION",
          startEquation: {
            label: "Start with total deviation",
            equation: "\\delta = \\delta_1 + \\delta_2",
          },
          steps: [
            {
              label: "Using individual surface deviations",
              equation: "\\delta = (i_1 - r_1) + (i_2 - r_2)",
              note: "where δ₁ = i₁ - r₁ at first face and δ₂ = i₂ - r₂ at second face",
              eqNumber: "(4.9)",
            },
            {
              label: "Regrouping incident and refracted terms",
              equation: "\\delta = (i_1 + i_2) - (r_1 + r_2)",
            },
            {
              label: "From prism geometry (Inside prism: ∠PNQ = 180° - A)",
              equation: "r_1 + r_2 = A \\quad (A = \\text{angle of prism})",
              eqNumber: "(4.10)",
            },
          ],
          finalFormula: {
            primary: "\\delta = i_1 + i_2 - A",
            alternate: "i_1 + i_2 = A + \\delta",
            eqNumber: "(4.11)",
          },
          compactSummary: [
            { formula: "\\delta_1 = i_1 - r_1", condition: "Deviation at face 1" },
            { formula: "\\delta_2 = i_2 - r_2", condition: "Deviation at face 2" },
            { formula: "r_1 + r_2 = A", condition: "Prism geometry relation" },
            { formula: "\\delta = i_1 + i_2 - A", condition: "General deviation law" },
            { formula: "\\delta_{\\text{min}} = 2i - A", condition: "At minimum deviation (i₁ = i₂ = i)" },
          ],
          specialCase: {
            badge: "THIN PRISM LIMIT",
            title: "Small Angle Approximation",
            formula: "\\delta \\approx (\\mu - 1)A",
            explanation: "where μ is the refractive index of the glass material relative to air.",
          },
        },
      },
      {
        id: "physics-prism-mod-2-factors",
        number: 2,
        title: "FACTORS AFFECTING ANGLE OF DEVIATION (δ)",
        subtitle: "How incident angle, glass material, apex geometry, and wavelength govern deviation.",
        colorTheme: "cyan",
        layoutType: "factors_affecting_strip",
        data: {
          bannerTitle: "FACTORS AFFECTING ANGLE OF DEVIATION (δ)",
          columns: [
            {
              number: 1,
              title: "Angle of Incidence (i)",
              description: "As i increases: δ first decreases, reaches a minimum, then increases.",
              hasMiniCurve: true,
              subPoints: ["i-δ curve is parabolic", "Symmetrical at δ_min"],
            },
            {
              number: 2,
              title: "Refractive Index (μ)",
              relationLatex: "\\mu \\uparrow \\; \\Rightarrow \\; \\delta \\uparrow",
              description: "Higher optical density yields stronger ray bending.",
              subPoints: ["Flint glass > Crown glass", "δ_flint > δ_crown"],
            },
            {
              number: 3,
              title: "Angle of Prism (A)",
              relationLatex: "A \\uparrow \\; \\Rightarrow \\; \\delta \\uparrow",
              description: "Larger apex angle forces longer path through inclined faces.",
              subPoints: ["For small A: δ ≈ (μ - 1)A"],
            },
            {
              number: 4,
              title: "Wavelength (λ) / Colour",
              relationLatex: "\\lambda \\uparrow \\; \\Rightarrow \\; \\mu \\downarrow \\; \\Rightarrow \\; \\delta \\downarrow",
              description: "Shorter wavelength refracts more strongly.",
              subPoints: ["Violet deviates most", "Red deviates least"],
            },
          ],
        },
      },
      {
        id: "physics-prism-mod-3-numerical",
        number: 3,
        title: "NUMERICAL CASES & MINIMUM DEVIATION VERIFICATION",
        subtitle: "Concrete evaluation on an equilateral prism (A = 60°) proving δ_min symmetry.",
        colorTheme: "amber",
        layoutType: "numerical_cases_table",
        data: {
          title: "NUMERICAL EXAMPLE (Equilateral prism, A = 60°)",
          givenCondition: "A = 60^\\circ, \\quad \\delta = i_1 + i_2 - A",
          cases: [
            { caseNum: 1, i1: "70°", i2: "33°", calcLatex: "70^\\circ + 33^\\circ - 60^\\circ", resultLatex: "43^\\circ" },
            { caseNum: 2, i1: "48°", i2: "48°", calcLatex: "48^\\circ + 48^\\circ - 60^\\circ", resultLatex: "36^\\circ", isMinimumDeviation: true },
            { caseNum: 3, i1: "30°", i2: "77°", calcLatex: "30^\\circ + 77^\\circ - 60^\\circ", resultLatex: "47^\\circ" },
          ],
          footerNote: "Minimum deviation (36°) occurs when i₁ = i₂ = 48° (refracted ray runs parallel to prism base).",
          showSpectrumBar: true,
        },
      },
      {
        id: "physics-prism-mod-4-reasoning",
        number: 4,
        title: "REASONING Qs (THINK & UNDERSTAND)",
        subtitle: "High-yield conceptual questions asked repeatedly in board exams.",
        colorTheme: "emerald",
        layoutType: "reasoning_questions",
        data: {
          title: "REASONING Qs (Think & Understand)",
          subtitle: "Standard Board Viva & Exam Reasoning",
          questions: [
            {
              number: 1,
              question: "Why does a prism deviate light?",
              answer: "Because its two refracting surfaces are inclined and not parallel, so the two refractions bend the ray in the same direction.",
            },
            {
              number: 2,
              question: "Why does a glass slab not produce angular deviation?",
              answer: "Because its two refracting surfaces are parallel, producing equal and opposite refractions that cancel out into lateral displacement.",
            },
            {
              number: 3,
              question: "What happens if μ or A increases?",
              answer: "Deviation increases in both cases: higher optical density or larger prism apex creates larger angular displacement.",
            },
            {
              number: 4,
              question: "Which deviates more: flint or crown glass?",
              answer: "Flint glass deviates more because μ_flint > μ_crown for the same wavelength of light.",
              highlightFormula: "μ_flint > μ_crown ➔ δ_flint > δ_crown",
            },
            {
              number: 5,
              question: "Which colour deviates most / least?",
              answer: "Violet deviates most (shortest λ, highest μ) and Red deviates least (longest λ, lowest μ).",
            },
          ],
        },
      },
    ],
    bottomBar: {
      memoryChain: [
        { label: "PRISM RELATION", formulaOrRule: "i₁ + i₂ = A + δ", color: "blue" },
        { label: "MIN DEVIATION", formulaOrRule: "δ_min = 2i - A (when i₁ = i₂)", color: "sky" },
        { label: "REFRACTED RAY", formulaOrRule: "Parallel to base at δ_min", color: "purple" },
        { label: "SPECTRUM ORDER", formulaOrRule: "VIBGYOR (Violet max δ, Red min δ)", color: "amber" },
      ],
      highValueInsights: [
        "In a prism, deviation depends on angle of incidence i, prism angle A, refractive index μ, and wavelength λ.",
        "At minimum deviation, the ray passes symmetrically through the equilateral prism (r₁ = r₂ = A/2).",
        "A parallel glass slab produces zero angular deviation (emergent ray || incident ray), but a prism produces angular deviation.",
        "For small angle prisms (A < 10°), the deviation formula simplifies to δ ≈ (μ - 1)A.",
      ],
      footerSlogan: "Inclined Faces = Net Deviation • Symmetrical Path = Minimum Deviation",
    },
  };
}
