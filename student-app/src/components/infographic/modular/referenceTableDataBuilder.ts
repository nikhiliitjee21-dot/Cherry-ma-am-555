import { UnifiedPosterData } from "../../../types/unifiedInfographicTypes";
import { ReferenceTableRow } from "./InfographicReferenceTable";

export interface BuiltReferenceTable {
  title: string;
  headers: [string, string, string, string];
  rows: ReferenceTableRow[];
  quickTips: string[];
}

export function buildReferenceTableForPoster(data: UnifiedPosterData): BuiltReferenceTable {
  const { domain, heroHeader, modules } = data;
  const title = (heroHeader.title || "").toLowerCase();

  // 1. Mathematics / Coordinate Geometry
  if (domain === "mathematics" || title.includes("coordinate") || title.includes("geometry") || title.includes("calculus") || title.includes("algebra")) {
    return {
      title: "PROBLEM PATTERN REFERENCE SUMMARY",
      headers: ["Situation Pattern", "Objective Strategy", "Active Ratio Target", "Key Equation / Action"],
      rows: [
        {
          iconType: "target",
          patternName: "Standard Setup",
          objective: "Find unknown coordinates P(x, y)",
          targetRatio: "m_1 : m_2",
          keyEquation: "x = \\frac{m_1 x_2 + m_2 x_1}{m_1 + m_2},\\ y = \\frac{m_1 y_2 + m_2 y_1}{m_1 + m_2}",
        },
        {
          iconType: "search",
          patternName: "Ratio Discovery",
          objective: "Given coordinates, isolate dividing ratio",
          targetRatio: "k : 1",
          keyEquation: "x = \\frac{k x_2 + x_1}{k + 1}\\ \\Rightarrow\\text{Solve for } k",
        },
        {
          iconType: "compass",
          patternName: "Axis Boundary Match",
          objective: "Intersection point on x-axis or y-axis",
          targetRatio: "y = 0\\text{ on x-axis}",
          keyEquation: "y = \\frac{m_1 y_2 + m_2 y_1}{m_1 + m_2} = 0",
        },
        {
          iconType: "layers",
          patternName: "Trisection Split",
          objective: "Locate two internal trisection markers",
          targetRatio: "1:2\\text{ and }2:1",
          keyEquation: "P = \\left(\\frac{x_2 + 2x_1}{3},\\frac{y_2 + 2y_1}{3}\\right)",
        },
      ],
      quickTips: [
        "Choose the simplest equation (x or y) to solve for the target unknown.",
        "Check that the dividing ratio k is strictly positive for internal division.",
        "Always verify your answer by substituting back into the original distance relations.",
      ],
    };
  }

  // 2. Physics / Optics / Mechanics
  if (domain === "physics" || title.includes("prism") || title.includes("optics") || title.includes("motion") || title.includes("force")) {
    return {
      title: "PHYSICAL PATTERN REFERENCE SUMMARY",
      headers: ["Phenomenon / Setup", "Governing Condition", "Critical State Target", "Governing Equation / Action"],
      rows: [
        {
          iconType: "target",
          patternName: "Angle of Deviation",
          objective: "Total angular change across refracting surfaces",
          targetRatio: "r_1 + r_2 = A",
          keyEquation: "\\delta = i_1 + i_2 - A",
        },
        {
          iconType: "search",
          patternName: "Minimum Deviation",
          objective: "Symmetric refraction inside equilateral prism",
          targetRatio: "i_1 = i_2 = i",
          keyEquation: "\\delta_{\\min} = 2i - A\\ \\Rightarrow\\ r = \\frac{A}{2}",
        },
        {
          iconType: "compass",
          patternName: "Refractive Index Law",
          objective: "Material constant from minimum deviation",
          targetRatio: "\\text{Snell's Law}",
          keyEquation: "\\mu = \\frac{\\sin((A + \\delta_{\\min})/2)}{\\sin(A/2)}",
        },
        {
          iconType: "layers",
          patternName: "Thin Prism Approximation",
          objective: "Small apex angle behavior (A < 10°)",
          targetRatio: "A \\ll 1",
          keyEquation: "\\delta \\approx (\\mu - 1)A",
        },
      ],
      quickTips: [
        "Inside an equilateral prism at minimum deviation, the refracted ray is parallel to the base.",
        "Higher refractive index (or shorter violet wavelength) produces maximum angular deviation.",
        "A glass slab produces no angular deviation because parallel faces cancel deviation.",
      ],
    };
  }

  // 3. Chemistry: Organic Nomenclature & Hydrocarbons
  if (title.includes("nomenclature") || title.includes("organic") || title.includes("carbon") || title.includes("iupac") || title.includes("hydrocarbon")) {
    return {
      title: "IUPAC NOMENCLATURE & REACTION SUMMARY",
      headers: ["Compound Class", "Functional Group / Suffix", "Lowest Locant Rule", "Governing IUPAC Rule / Equation"],
      rows: [
        {
          iconType: "target",
          patternName: "Parent Carbon Chain",
          objective: "Select longest continuous carbon chain containing principal functional group",
          targetRatio: "\\text{Max Continuous C's}",
          keyEquation: "\\text{Prefix} + \\text{Root} + \\text{Primary Suffix} + \\text{Secondary Suffix}",
        },
        {
          iconType: "search",
          patternName: "Numbering Hierarchy",
          objective: "Assign lowest locants to principal group, then multiple bonds, then substituents",
          targetRatio: "-\\text{COOH} > -\\text{CHO} > -\\text{OH} > = > \\equiv",
          keyEquation: "\\text{Principal Functional Group gets lowest locant priority}",
        },
        {
          iconType: "compass",
          patternName: "Substituent Order",
          objective: "List branched alkyl groups and halogens in strict alphabetical order",
          targetRatio: "\\text{Ethyl before Methyl}",
          keyEquation: "2\\text{-Ethyl-}4\\text{-methylpentane (di, tri ignored in alpha)}",
        },
        {
          iconType: "layers",
          patternName: "Multiple Bonds",
          objective: "Double bond (-ene) given numerical priority over triple bond (-yne) when equidistant",
          targetRatio: "-\\text{ene} > -\\text{yne}",
          keyEquation: "\\text{Alk-x-en-y-yne (terminal 'e' of -ene is dropped)}",
        },
      ],
      quickTips: [
        "Principal functional group takes absolute priority over double and triple bonds.",
        "Numbering is chosen to give the lowest set of locants at the first point of difference.",
        "Prefixes di-, tri-, tetra- are not considered when arranging substituent names alphabetically.",
      ],
    };
  }

  // 3b. Chemistry / Industrial Synthesis (Ammonia & Gas Synthesis)
  if (title.includes("ammonia") || title.includes("haber") || title.includes("gas synthesis")) {
    return {
      title: "REACTION & PROCESS REFERENCE SUMMARY",
      headers: ["Process Stage", "Optimal Operating Condition", "Active Catalyst / Medium", "Governing Reaction / Result"],
      rows: [
        {
          iconType: "target",
          patternName: "Stoichiometric Ratio",
          objective: "Gas volumetric composition",
          targetRatio: "1 : 3\\text{ by vol}",
          keyEquation: "N_2(g) + 3H_2(g) \\rightleftharpoons 2NH_3(g) + \\text{Heat}",
        },
        {
          iconType: "search",
          patternName: "Temperature Range",
          objective: "Exothermic reaction equilibrium compromise",
          targetRatio: "450^\\circ\\text{C} - 500^\\circ\\text{C}",
          keyEquation: "\\text{Rate vs Yield Optimization}",
        },
        {
          iconType: "compass",
          patternName: "Pressure Elevation",
          objective: "Le Chatelier volume contraction",
          targetRatio: "> 200\\text{ atm}",
          keyEquation: "\\text{Shifts equilibrium toward products}",
        },
        {
          iconType: "layers",
          patternName: "Catalytic Activation",
          objective: "Lower activation energy barrier",
          targetRatio: "Fe + Mo / Al_2O_3",
          keyEquation: "\\text{Finely divided iron with promoter}",
        },
      ],
      quickTips: [
        "Do not use conc. H2SO4 or anhydrous CaCl2 for drying NH3 as they react chemically.",
        "Ammonia is collected by downward displacement of air because it is lighter than air.",
        "Unreacted nitrogen and hydrogen gases are recirculated continuously for maximum efficiency.",
      ],
    };
  }

  // 4. Social Science / History / Humanities
  if (domain === "social_science" || title.includes("nationalism") || title.includes("revolution")) {
    return {
      title: "HISTORICAL PATTERN REFERENCE SUMMARY",
      headers: ["Era / Event", "Ideological Catalyst", "Target Shift", "Institutional Outcome"],
      rows: [
        {
          iconType: "target",
          patternName: "1789 Revolution",
          objective: "Sovereignty shift from monarch to citizens",
          targetRatio: "La patrie + Le citoyen",
          keyEquation: "\\text{Equal citizenship, tricolor flag, civil code}",
        },
        {
          iconType: "search",
          patternName: "Napoleonic Era",
          objective: "Administrative modernization & rationalization",
          targetRatio: "Code Civil 1804",
          keyEquation: "\\text{Abolition of feudal privileges vs censorship}",
        },
        {
          iconType: "compass",
          patternName: "1848 Barricades",
          objective: "Middle-class demand for constitutional unity",
          targetRatio: "Frankfurt Parliament",
          keyEquation: "\\text{Nationalism shifts from ideals to statecraft}",
        },
        {
          iconType: "layers",
          patternName: "Unification (1861-71)",
          objective: "Military and diplomatic state consolidation",
          targetRatio: "Bismarck & Cavour",
          keyEquation: "\\text{Unified nation-state under royal hegemony}",
        },
      ],
      quickTips: [
        "Nationalism in 19th-century Europe was institutionalized via language, hymns, and uniform laws.",
        "Liberalism demanded representative government and abolition of internal customs duties (Zollverein).",
        "1848 marked the inflection point where nationalism merged with conservative state power.",
      ],
    };
  }

  // 5. General Academic Fallback Table
  const formula1 = modules[0]?.data?.formulaLatex || "y = f(x)";
  return {
    title: "AXIOMATIC PATTERN REFERENCE SUMMARY",
    headers: ["Axiom Pattern", "Operational Objective", "Standard Condition", "Governing Equation / Rule"],
    rows: [
      {
        iconType: "target",
        patternName: "Primary Principle",
        objective: "Establish fundamental baseline relation",
        targetRatio: "Standard SI",
        keyEquation: formula1,
      },
      {
        iconType: "search",
        patternName: "Proportionality Rule",
        objective: "Identify scaling factors between variables",
        targetRatio: "\\text{Direct / Inverse}",
        keyEquation: "\\Delta y \\propto \\Delta x",
      },
      {
        iconType: "compass",
        patternName: "Boundary Verification",
        objective: "Test extreme parameter limits",
        targetRatio: "x \\to 0,\\ x \\to \\infty",
        keyEquation: "\\text{Verify limiting behavior}",
      },
      {
        iconType: "layers",
        patternName: "Practical Application",
        objective: "Apply governing equation to standard problems",
        targetRatio: "\\text{Section C / D}",
        keyEquation: "\\text{Systematic substitution}",
      },
    ],
    quickTips: [
      "Always check dimensions and standard SI units before calculation.",
      "Identify the primary unknown variable and choose the most direct relation.",
      "Review edge-case traps and sign conventions before submitting final answers.",
    ],
  };
}
