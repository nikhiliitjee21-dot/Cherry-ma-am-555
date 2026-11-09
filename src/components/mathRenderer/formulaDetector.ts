/**
 * formulaDetector.ts
 * Intelligent detection, normalization & parsing of mathematical formulas,
 * notations, and chemical equations for the digital chalkboard.
 *
 * Strict < 200 LOC, 100% modular.
 */

// Chemical element symbols regex pattern for reaction detection
const CHEMICAL_ELEMENTS_REGEX = /\b(H|He|Li|Be|B|C|N|O|F|Ne|Na|Mg|Al|Si|P|S|Cl|Ar|K|Ca|Sc|Ti|V|Cr|Mn|Fe|Co|Ni|Cu|Zn|Ga|Ge|As|Se|Br|Kr|Rb|Sr|Y|Zr|Nb|Mo|Tc|Ru|Rh|Pd|Ag|Cd|In|Sn|Sb|Te|I|Xe|Cs|Ba|La|Ce|Pr|Nd|Pm|Sm|Eu|Gd|Tb|Dy|Ho|Er|Tm|Yb|Lu|Hf|Ta|W|Re|Os|Ir|Pt|Au|Hg|Tl|Pb|Bi|Po|At|Rn|Fr|Ra|Ac|Th|Pa|U)\d*\b/;

// Reaction arrow pattern
const REACTION_ARROW_REGEX = /(?:->|-->|<=>|<==>|<->|⇌|\\rightarrow|\\longrightarrow|\\rightleftharpoons|\\leftrightarrow)/;

/**
 * Determines whether a string represents a chemical reaction equation.
 */
export function isChemicalEquation(text: string): boolean {
  if (!text || typeof text !== "string") return false;
  const trimmed = text.trim();

  // If already tagged with mhchem
  if (trimmed.startsWith("\\ce{") || trimmed.includes("\\ce{")) return true;

  // Must have a reaction arrow
  if (!REACTION_ARROW_REGEX.test(trimmed)) return false;

  // Filter out pure math logic (e.g. x -> \infty or f: A -> B or =>)
  if (/\b(?:x|y|z|n|t)\s*->\s*(?:\\infty|0|\d+)/i.test(trimmed)) return false;
  if (/^[a-zA-Z]\s*->\s*[a-zA-Z]$/.test(trimmed)) return false;

  // Check for presence of chemical formula signatures:
  // 1. Common chemical compounds: H2O, CO2, CaCO3, NaCl, HCl, NaOH, CH4, H2SO4, etc.
  const commonCompounds = /\b(H2O|CO2|CaCO3|CaO|NaCl|HCl|NaOH|CH4|H2SO4|ZnSO4|FeSO4|CuSO4|NH3|C6H12O6|KClO3|KCl|MgO|Mg|Al2O3|AgNO3|BaCl2|Na2SO4|BaSO4|HNO3|KOH|Ca\(OH\)2|Fe2O3)\b/i;
  if (commonCompounds.test(trimmed)) return true;

  // 2. Chemical states: (s), (l), (g), (aq)
  if (/\((?:s|l|g|aq)\)/i.test(trimmed)) return true;

  // 3. Gas / precipitate indicators
  if (/\b\^|\bv|\\uparrow|\\downarrow/.test(trimmed)) return true;

  // 4. Element matches on both sides of arrow
  const parts = trimmed.split(REACTION_ARROW_REGEX);
  if (parts.length >= 2) {
    const leftHasChem = CHEMICAL_ELEMENTS_REGEX.test(parts[0]) || commonCompounds.test(parts[0]);
    const rightHasChem = CHEMICAL_ELEMENTS_REGEX.test(parts[1]) || commonCompounds.test(parts[1]);
    if (leftHasChem || rightHasChem) return true;
  }

  return false;
}

/**
 * Formats a raw chemical reaction string into a pristine \ce{...} expression for KaTeX + mhchem.
 */
export function formatChemicalReactionToLatex(rawReaction: string): string {
  let cleaned = rawReaction.trim();

  // Remove existing $$ or $ wrappers
  cleaned = cleaned.replace(/^\$\$([\s\S]*)\$\$$/, "$1").trim();
  cleaned = cleaned.replace(/^\$([\s\S]*)\$$/, "$1").trim();

  // If already wrapped in \ce{...}, return clean
  if (/^\\ce\{[\s\S]*\}$/.test(cleaned)) {
    return cleaned;
  }

  // Normalize arrows to standard mhchem syntax
  cleaned = cleaned.replace(/\\rightarrow|\\longrightarrow/g, "->");
  cleaned = cleaned.replace(/\\rightleftharpoons/g, "<=>");
  cleaned = cleaned.replace(/\\leftrightarrow/g, "<->");
  cleaned = cleaned.replace(/⇌/g, "<=>");
  cleaned = cleaned.replace(/→/g, "->");

  // Heat catalyst arrow: ->[\Delta] or ->[heat]
  cleaned = cleaned.replace(/->\[\s*\\?Delta\s*\]/gi, "->[\\Delta]");
  cleaned = cleaned.replace(/->\[\s*heat\s*\]/gi, "->[\\Delta]");

  // Normalize Unicode subscripts to regular digits inside chemical reaction (e.g. H₂O -> H2O)
  const unicodeSubscripts: { [key: string]: string } = {
    "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4",
    "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9"
  };
  cleaned = cleaned.replace(/[₀₁₂₃₄₅₆₇₈₉]/g, (m) => unicodeSubscripts[m] || m);

  return `\\ce{${cleaned}}`;
}

/**
 * Checks if a string represents a mathematical formula, equation or notation.
 */
export function isMathematicalFormula(text: string): boolean {
  if (!text || typeof text !== "string") return false;
  const trimmed = text.trim();

  // If text contains markdown bold (**), italic (*), or bullet points,
  // it is rich text containing math tokens, NOT a single standalone mathematical equation!
  if (/\*\*|__|\*\s+\*\*|(?:^|\n)\s*[-*•]/.test(trimmed)) {
    return false;
  }

  // If text has a leading label with a colon (e.g. "Mathematical distinction : ..."),
  // it is a structured card item or definition, NOT a standalone equation card!
  if (/^[a-zA-Z\s]{3,35}\s*:\s*.+/i.test(trimmed)) {
    return false;
  }

  // Check if text is an explanatory sentence rather than pure math.
  // Count natural language words (3+ chars) excluding standard math symbols & functions.
  const mathExemptKeywords = new Set([
    "sin", "cos", "tan", "cot", "sec", "csc", "log", "ln", "lim", "exp", "max", "min",
    "det", "dim", "deg", "rad", "rev", "frac", "sqrt", "vec", "cdot", "times", "sum",
    "int", "alpha", "beta", "gamma", "theta", "omega", "delta", "pi", "partial", "approx",
    "neq", "infty", "mathbf", "mathrm", "text", "mod", "gcd", "lcm", "arg"
  ]);
  const strippedText = trimmed.replace(/\\[a-zA-Z]+/g, " ").replace(/\$[^$]+\$/g, " ");
  const naturalWords = (strippedText.match(/\b[a-zA-Z]{3,}\b/g) || [])
    .filter(w => !mathExemptKeywords.has(w.toLowerCase()));

  // 3 or more natural language words indicate narrative prose or an explanatory sentence
  if (naturalWords.length >= 3) {
    return false;
  }

  // Explicit LaTeX math wrappers
  if (
    (trimmed.startsWith("$$") && trimmed.endsWith("$$")) ||
    (trimmed.startsWith("$") && trimmed.endsWith("$")) ||
    (trimmed.startsWith("\\[") && trimmed.endsWith("\\]")) ||
    (trimmed.startsWith("\\(") && trimmed.endsWith("\\)")) ||
    /^\\begin\{[a-zA-Z*]+\}/.test(trimmed)
  ) {
    return true;
  }

  // LaTeX math commands (only pure math snippets)
  const latexCommands = /\\(?:frac|sqrt|sum|int|lim|prod|alpha|beta|gamma|theta|omega|Delta|pi|partial|times|cdot|pm|approx|neq|le|ge|infty|vec|mathbf|mathrm)/;
  if (latexCommands.test(trimmed)) return true;

  // Math equations with '=' and variables
  // e.g. F = ma, v = u + at, E = mc^2, s = ut + 1/2at^2, PV = nRT, a^2 + b^2 = c^2
  if (trimmed.includes("=")) {
    // Avoid sentences like "The answer is = 5" or "Name = John"
    const hasMathOp = /[+\-*/^_\\]/.test(trimmed);
    const hasShortVarEquation = /^[a-zA-Z\s]{1,4}\s*=\s*[a-zA-Z0-9+\-*/^_.()\s\\]+$/.test(trimmed);
    const hasExponentOrSubscript = /[\^_]\d+/.test(trimmed);
    if (hasMathOp || hasShortVarEquation || hasExponentOrSubscript) {
      return true;
    }
  }

  return false;
}

/**
 * Normalizes raw math text (e.g. F = m * a, s = ut + 1/2at^2) into standard LaTeX.
 */
export function formatMathFormulaToLatex(rawFormula: string): string {
  let cleaned = rawFormula.trim();

  // Strip wrapping $$ or $
  cleaned = cleaned.replace(/^\$\$([\s\S]*)\$\$$/, "$1").trim();
  cleaned = cleaned.replace(/^\$([\s\S]*)\$$/, "$1").trim();
  cleaned = cleaned.replace(/^\\\[([\s\S]*)\\\]$/, "$1").trim();
  cleaned = cleaned.replace(/^\\\(([\s\S]*)\\\)$/, "$1").trim();

  // Normalize Unicode superscripts & subscripts (e.g. x², cm³)
  const unicodeSuperscripts: { [key: string]: string } = {
    "⁰": "^0", "¹": "^1", "²": "^2", "³": "^3", "⁴": "^4",
    "⁵": "^5", "⁶": "^6", "⁷": "^7", "⁸": "^8", "⁹": "^9",
    "⁺": "^+", "⁻": "^-"
  };
  cleaned = cleaned.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]/g, (m) => unicodeSuperscripts[m] || m);

  // Common fraction shorthand: 1/2, 1/3, 1/4 -> \frac{1}{2}
  cleaned = cleaned.replace(/\b1\/2\b/g, "\\frac{1}{2}");
  cleaned = cleaned.replace(/\b1\/3\b/g, "\\frac{1}{3}");
  cleaned = cleaned.replace(/\b1\/4\b/g, "\\frac{1}{4}");
  cleaned = cleaned.replace(/\b3\/4\b/g, "\\frac{3}{4}");

  // Multiplication operator * -> \cdot
  cleaned = cleaned.replace(/(?<=[a-zA-Z0-9\)\}])\s*\*\s*(?=[a-zA-Z0-9\(\{])/g, " \\cdot ");

  // Plus-minus shorthand +- -> \pm
  cleaned = cleaned.replace(/\+\-/g, "\\pm");

  // Inequalities: <= -> \le, >= -> \ge, != -> \neq
  cleaned = cleaned.replace(/<=/g, "\\le ");
  cleaned = cleaned.replace(/>=/g, "\\ge ");
  cleaned = cleaned.replace(/!=/g, "\\neq ");

  // Square root shorthand: sqrt(x) -> \sqrt{x}
  cleaned = cleaned.replace(/sqrt\(([^)]+)\)/g, "\\sqrt{$1}");

  return cleaned;
}

/**
 * Splits a combined formula line into core equation vs variable explanation / glossary.
 * e.g. "F = m \cdot a (where F = Force, m = Mass, a = Acceleration)"
 * or "2H2 + O2 -> 2H2O [Exothermic reaction, water synthesis]"
 */
export function splitFormulaAndExplanation(content: string): {
  formula: string;
  explanation?: string;
  isReaction: boolean;
} {
  const trimmed = content.trim();
  const isReaction = isChemicalEquation(trimmed);

  // Match explanatory parentheses, brackets, or "where / जहाँ / where:"
  const explanationMatch = trimmed.match(/^([\s\S]+?)(?:\s+[\(\[]\s*(where|जहाँ|जिथे|যেখানে|where:|note:)?\s*([^()\[\]]+)[\)\]]|\s+(?:where|जहाँ|जिथे|যেখানে)\s*:\s*(.+))$/i);

  if (explanationMatch) {
    const rawEq = explanationMatch[1].trim();
    const rawExp = (explanationMatch[3] || explanationMatch[4] || "").trim();
    return {
      formula: rawEq,
      explanation: rawExp || undefined,
      isReaction: isReaction || isChemicalEquation(rawEq),
    };
  }

  return {
    formula: trimmed,
    explanation: undefined,
    isReaction,
  };
}
