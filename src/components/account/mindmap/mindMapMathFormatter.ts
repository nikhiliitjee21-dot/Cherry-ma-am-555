/**
 * LaTeX transliteration to Unicode math and text line-wrapping helpers.
 */

export const formatLatexToReadable = (text: string): string => {
  if (!text) return "";
  let formatted = text;

  const subscripts: { [key: string]: string } = {
    "0": "₀",
    "1": "₁",
    "2": "₂",
    "3": "₃",
    "4": "₄",
    "5": "₅",
    "6": "₆",
    "7": "₇",
    "8": "₈",
    "9": "₉",
    a: "ₐ",
    e: "ₑ",
    o: "ₒ",
    x: "ₓ",
    h: "ₕ",
    k: "ₖ",
    l: "ₗ",
    m: "ₘ",
    n: "ₙ",
    p: "ₚ",
    s: "ₛ",
    t: "ₜ",
    i: "ᵢ",
    j: "ⱼ",
  };

  // Convert subscripts first to eliminate nested braces
  for (let i = 0; i < 5; i++) {
    formatted = formatted.replace(/_\{([a-zA-Z0-9]+)\}/g, (_, chars) => {
      return chars
        .split("")
        .map((c: string) => subscripts[c] || c)
        .join("");
    });
    formatted = formatted.replace(
      /_([a-zA-Z0-9])/g,
      (_, char) => subscripts[char] || char,
    );
  }

  // Replace LaTeX frac with division slash
  for (let i = 0; i < 5; i++) {
    formatted = formatted.replace(
      /\\frac\{([^{}]+)\}\{([^{}]+)\}/g,
      "$1/$2",
    );
    formatted = formatted.replace(
      /\\frac\(([^()]+)\)\(([^()]+)\)/g,
      "$1/$2",
    );
  }

  // LaTeX macros mapping
  formatted = formatted.replace(/\\neq\b/g, "≠");
  formatted = formatted.replace(/\\neq/g, "≠");
  formatted = formatted.replace(/\\quad\b/g, "  ");
  formatted = formatted.replace(/\\text\{([^{}]+)\}/g, "$1");
  formatted = formatted.replace(/\\Rightarrow\b/g, "⇒");
  formatted = formatted.replace(/\\Rightarrow/g, "⇒");
  formatted = formatted.replace(/\\dots\b/g, "...");
  formatted = formatted.replace(/\\dots/g, "...");
  formatted = formatted.replace(/\\cdot\b/g, "·");
  formatted = formatted.replace(/\\cdot/g, "·");
  formatted = formatted.replace(/\\pm\b/g, "±");
  formatted = formatted.replace(/\\pm/g, "±");
  formatted = formatted.replace(/\\ge\b/g, "≥");
  formatted = formatted.replace(/\\le\b/g, "≤");
  formatted = formatted.replace(/\\geq\b/g, "≥");
  formatted = formatted.replace(/\\leq\b/g, "≤");
  formatted = formatted.replace(/\\ge/g, "≥");
  formatted = formatted.replace(/\\le/g, "≤");
  formatted = formatted.replace(/\\geq/g, "≥");
  formatted = formatted.replace(/\\leq/g, "≤");
  formatted = formatted.replace(/\\approx\b/g, "≈");
  formatted = formatted.replace(/\\approx/g, "≈");

  // Greek letters mapping
  formatted = formatted.replace(/\\alpha\b/g, "α");
  formatted = formatted.replace(/\\beta\b/g, "β");
  formatted = formatted.replace(/\\gamma\b/g, "γ");
  formatted = formatted.replace(/\\theta\b/g, "θ");
  formatted = formatted.replace(/\\delta\b/g, "δ");
  formatted = formatted.replace(/\\Delta\b/g, "Δ");
  formatted = formatted.replace(/\\lambda\b/g, "λ");
  formatted = formatted.replace(/\\pi\b/g, "π");
  formatted = formatted.replace(/\\omega\b/g, "ω");
  formatted = formatted.replace(/\\phi\b/g, "φ");
  formatted = formatted.replace(/\\sigma\b/g, "σ");
  formatted = formatted.replace(/\\mu\b/g, "μ");
  formatted = formatted.replace(/\\tau\b/g, "τ");

  // Remove math dollar boundaries
  formatted = formatted.replace(/\$\$/g, "");
  formatted = formatted.replace(/\$/g, "");

  // Normalize spaces
  formatted = formatted.replace(/ \s+/g, " ");

  return formatted.trim();
};

export const wrapText = (text: string, maxCharsPerLine: number = 28): string[] => {
  const words = text.split(" ");
  const lines: string[] = [];
  let currentLine = "";

  words.forEach((word) => {
    if ((currentLine + " " + word).trim().length <= maxCharsPerLine) {
      currentLine = (currentLine + " " + word).trim();
    } else {
      if (currentLine) lines.push(currentLine);
      currentLine = word;
    }
  });
  if (currentLine) {
    lines.push(currentLine);
  }
  return lines;
};

export const wrapParentText = (text: string, maxLen: number = 22): string[] => {
  const words = text.split(" ");
  const lines: string[] = [];
  let currentLine = "";
  words.forEach((word) => {
    if ((currentLine + " " + word).trim().length <= maxLen) {
      currentLine = (currentLine + " " + word).trim();
    } else {
      if (currentLine) lines.push(currentLine);
      currentLine = word;
    }
  });
  if (currentLine) lines.push(currentLine);
  return lines;
};
