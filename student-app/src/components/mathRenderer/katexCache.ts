import katex from "katex";
import "katex/contrib/mhchem";
import { isChemicalEquation, formatChemicalReactionToLatex } from "./formulaDetector";

// Highly efficient caching mechanism with bounded size (max 500 entries) to avoid memory leaks
const KATEX_CACHE_MAX_SIZE = 500;
const katexCache = new Map<string, string>();

export function preprocessMathFormula(formula: string): string {
  let cleaned = formula.trim();

  // Repair tab-escaped macros caused by JSON unescaping (\t in \text, \theta, \tan, etc.)
  cleaned = cleaned.replace(/\t\s*ext\{/g, "\\text{");
  cleaned = cleaned.replace(/\t\s*heta\b/g, "\\theta");
  cleaned = cleaned.replace(/\t\s*an\b/g, "\\tan");
  cleaned = cleaned.replace(/\t\s*imes\b/g, "\\times");
  cleaned = cleaned.replace(/\t\s*au\b/g, "\\tau");

  // Repair missing backslash before common LaTeX keywords
  cleaned = cleaned.replace(/(?<!\\)\btext\{/g, "\\text{");
  cleaned = cleaned.replace(/(?<!\\)\bfrac\{/g, "\\frac{");
  cleaned = cleaned.replace(/(?<!\\)\b(?:cos|sin|tan)\s+heta\b/gi, (m) => `\\${m.trim().replace(/\s+heta/, "\\theta")}`);
  cleaned = cleaned.replace(/(?<!\\)\b(sin|cos|tan|sec|csc|cot)\b(?=\s*\\|\s*[\(\{]|\s*[a-zA-Z])/g, "\\$1");
  cleaned = cleaned.replace(/(\\frac\{[^{}]+\})\s*\\?text\{([^{}]+)\}/g, "$1{\\text{$2}}");

  // If already wrapped in \ce{...}, mhchem will handle chemical formulas natively
  const isDirectMhchem = /^\\ce\{[\s\S]*\}$/.test(cleaned);

  // Auto-route chemical reactions to mhchem \ce{...} for true stoichiometric subscripts & reaction arrows
  if (!isDirectMhchem && isChemicalEquation(cleaned)) {
    return formatChemicalReactionToLatex(cleaned);
  }

  // Wrap geometric shapes in \text{} for pristine KaTeX font rendering
  cleaned = cleaned.replace(/(⬡|⬠|⯃|△|☐|◯|▭|▱|⏢|⬨|◊)/g, "\\text{$1}");

  // Normalize multi-backslashes to single backslash for LaTeX macros/symbols
  cleaned = cleaned.replace(/\\\\([a-zA-Z]+)/g, "\\$1");
  cleaned = cleaned.replace(/\\\\([{}_^#&%|])/g, "\\$1");

  // Clean spaces inside \begin{env} and \end{env} so KaTeX parses them correctly
  cleaned = cleaned.replace(/\\begin\s*\{\s*([a-zA-Z*]+)\s*\}/gi, "\\begin{$1}");
  cleaned = cleaned.replace(/\\end\s*\{\s*([a-zA-Z*]+)\s*\}/gi, "\\end{$1}");

  // Support chemical reaction arrows and equilibrium operators when not inside \ce{}
  if (!isDirectMhchem) {
    // Equilibrium and reversible reaction arrows: <=> or <==>
    cleaned = cleaned.replace(/(?<!\\)<=>/g, "\\rightleftharpoons");
    cleaned = cleaned.replace(/(?<!\\)<->/g, "\\leftrightarrow");
    
    // Reaction arrow with conditions: e.g. ->[\Delta] or ->[heat] or \xrightarrow{heat}
    cleaned = cleaned.replace(/(?<!\\)->\[\s*\\?Delta\s*\]/gi, "\\xrightarrow{\\Delta}");
    cleaned = cleaned.replace(/(?<!\\)->\[\s*([^\]]+)\s*\]/g, "\\xrightarrow{\\text{$1}}");
    cleaned = cleaned.replace(/(?<!\\)-->/g, "\\longrightarrow");
    cleaned = cleaned.replace(/(?<!\\)->/g, "\\rightarrow");
    cleaned = cleaned.replace(/(?<!\\)==>/g, "\\implies");
    cleaned = cleaned.replace(/(?<!\\)=>(?!\w)/g, "\\implies");

    // Gas evolution and precipitate symbols (only if followed by arrow, plus, or end-of-formula; NOT when followed by \circ or exponents)
    cleaned = cleaned.replace(/(?<=[a-zA-Z0-9\)\}])\s*\^(?=\s*($|[+→]))/g, "\\uparrow");
    cleaned = cleaned.replace(/(?<=[a-zA-Z0-9\)\}])\s*v(?=\s*($|[+→]))/gi, "\\downarrow");

    // Chemical states: (aq), (s), (l), (g) to non-italicized subscripts
    cleaned = cleaned.replace(/(?<=[a-zA-Z0-9_}])\s*\((aq|s|l|g)\)/gi, "\\text{ ($1)}");
  }

  // Repair escaped dollars and accidental splits
  cleaned = cleaned.replace(/\\(\$)/g, "$1");
  cleaned = cleaned.replace(/\\uparrow\s*\\?circ\b/g, "^\\circ");
  cleaned = cleaned.replace(/\s*\^\s*\\?circ\b/g, "^\\circ");
  cleaned = cleaned.replace(/\n\s*eq\b/g, "\\neq ");

  // Temperature and degree conversions
  cleaned = cleaned.replace(/°C/g, "^\\circ\\text{C}");
  cleaned = cleaned.replace(/°F/g, "^\\circ\\text{F}");
  cleaned = cleaned.replace(/°/g, "^\\circ");

  // Match backslash-less vector representations: "vecOP" or "vec OP" or "\vec OP"
  cleaned = cleaned.replace(/\\?vec\s*([a-zA-Z]{1,3})/g, "\\vec{$1}");
  cleaned = cleaned.replace(/\bOP\b/g, "\\vec{OP}");

  const mathSymbolsMap: { [key: string]: string } = {
    "Delta\\s*theta": "\\Delta\\theta",
    "Delta\\s*t": "\\Delta t",
    "Deltat": "\\Delta t",
    "dtheta": "d\\theta",
    "d\\s*theta": "d\\theta",
    "theta": "\\theta",
    "Delta": "\\Delta",
    "delta": "\\delta",
    "alpha": "\\alpha",
    "beta": "\\beta",
    "gamma": "\\gamma",
    "Gamma": "\\Gamma",
    "omega": "\\omega",
    "Omega": "\\Omega",
    "phi": "\\phi",
    "pi": "\\pi",
    "lambda": "\\lambda",
    "mu": "\\mu",
    "tau": "\\tau",
    "sigma": "\\sigma",
  };

  for (const [key, replacement] of Object.entries(mathSymbolsMap)) {
    const regex = new RegExp(`(?<!\\\\)\\b${key}\\b`, 'g');
    cleaned = cleaned.replace(regex, replacement);
  }

  // Support numbered variables like theta1, theta2, phi1, phi2
  cleaned = cleaned.replace(/(?<!\\)\btheta([0-9]+)\b/g, "\\theta_$1");
  cleaned = cleaned.replace(/(?<!\\)\bphi([0-9]+)\b/g, "\\phi_$1");

  return cleaned;
}

/**
 * Converts unparsed/errored LaTeX expressions into human-readable Unicode mathematical text.
 * Prevents raw backslashes and LaTeX commands from showing in the user interface.
 */
export function formatLatexToReadableText(formula: string): string {
  if (!formula) return "";
  let clean = formula;
  // Replace fractions: \frac{a}{b} -> (a / b)
  clean = clean.replace(/\\frac\s*\{([^}]+)\}\s*\{([^}]+)\}/g, "($1 / $2)");
  // Replace square roots: \sqrt{a} -> √(a)
  clean = clean.replace(/\\sqrt\s*\{([^}]+)\}/g, "√($1)");
  // Replace superscripts and powers
  clean = clean.replace(/\^2\b/g, "²").replace(/\^3\b/g, "³").replace(/\^\{([^}]+)\}/g, "^($1)");
  // Replace common Greek and mathematical operators
  clean = clean
    .replace(/\\times/g, " × ")
    .replace(/\\cdot/g, " · ")
    .replace(/\\pm/g, " ± ")
    .replace(/\\mp/g, " ∓ ")
    .replace(/\\approx/g, " ≈ ")
    .replace(/\\neq/g, " ≠ ")
    .replace(/\\leq?/g, " ≤ ")
    .replace(/\\geq?/g, " ≥ ")
    .replace(/\\rightarrow/g, " → ")
    .replace(/\\implies/g, " ⟹ ")
    .replace(/\\theta/g, "θ")
    .replace(/\\pi/g, "π")
    .replace(/\\alpha/g, "α")
    .replace(/\\beta/g, "β")
    .replace(/\\gamma/g, "γ")
    .replace(/\\omega/g, "ω")
    .replace(/\\Delta/g, "Δ")
    .replace(/\\mu/g, "μ")
    .replace(/\\sigma/g, "σ")
    .replace(/\\tau/g, "τ")
    .replace(/\\lambda/g, "λ")
    .replace(/\\boxed\{([^}]+)\}/g, "[$1]")
    .replace(/\\text\{([^}]+)\}/g, "$1")
    .replace(/\\mathrm\{([^}]+)\}/g, "$1")
    .replace(/\\mathbf\{([^}]+)\}/g, "$1")
    .replace(/\\vec\{([^}]+)\}/g, "vec($1)")
    .replace(/\\[a-zA-Z]+/g, "")
    .replace(/[{}]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return clean;
}

export const renderKatexCached = (formula: string, displayMode: boolean): string => {
  const cacheKey = `${displayMode ? "block" : "inline"}:${formula}`;
  if (katexCache.has(cacheKey)) {
    return katexCache.get(cacheKey)!;
  }
  try {
    const preprocessed = preprocessMathFormula(formula);
    const html = katex.renderToString(preprocessed, {
      displayMode,
      throwOnError: false,
    });
    if (katexCache.size >= KATEX_CACHE_MAX_SIZE) {
      const firstKey = katexCache.keys().next().value;
      if (firstKey) katexCache.delete(firstKey);
    }
    katexCache.set(cacheKey, html);
    return html;
  } catch (err) {
    console.warn("[MathRenderer] KaTeX render fallback triggered for formula:", formula);
    const readable = formatLatexToReadableText(formula);
    return `<span class="katex-readable-fallback">${readable}</span>`;
  }
};
