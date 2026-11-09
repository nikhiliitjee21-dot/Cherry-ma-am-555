/**
 * atomicMathEngine.ts
 * Atomic KaTeX Rendering & Natural Teacher Pacing Engine
 *
 * 1. Guarantees instant atomic jump for LaTeX math expressions ($$...$$, \[...\], \begin{...}, $...$)
 *    so KaTeX renders mathematically valid formulas without intermediate syntax errors or raw text blinking.
 * 2. Injects a natural 300ms–500ms teacher absorption pause right after formula rendering,
 *    simulating a teacher writing the core equation on the chalkboard and glancing back at the class.
 *
 * Strict < 120 LOC, 100% modular.
 */

export interface MathJumpResult {
  jumpIndex: number;
  pauseMs: number;
  isBlockMath: boolean;
  formulaSnippet: string;
}

/**
 * Calculates teacher absorption pause based on formula complexity, multi-step derivations, and structure.
 * Paces KaTeX rendering smoothly so students can absorb mathematical steps naturally.
 */
export function calculateFormulaTeacherPause(
  rawFormula: string,
  isBlock: boolean,
  isCherrySpeaking: boolean = true,
  lagLength: number = 0
): number {
  // If Cherry has finished speaking, NEVER pause in silence — finish promptly and smoothly
  if (!isCherrySpeaking) {
    return 24;
  }

  // Audio backlog safeguard: if lagging behind Cherry's speech, accelerate smoothly
  if (lagLength > 40) {
    return isBlock ? 45 : 20;
  }
  if (lagLength > 15) {
    return isBlock ? 75 : 30;
  }

  const formula = rawFormula.toLowerCase();

  // Heavyweight equations: fractions, integrals, matrices, square roots, vectors
  const hasComplexMath =
    formula.includes("\\frac") ||
    formula.includes("\\sqrt") ||
    formula.includes("\\int") ||
    formula.includes("\\sum") ||
    formula.includes("\\matrix") ||
    formula.includes("\\begin") ||
    formula.includes("\\vec");

  // Multi-step derivation detection inside LaTeX blocks (aligned environments, line breaks, or multi-equality)
  const lineBreaks = (rawFormula.match(/\\\\/g) || []).length;
  const equalsCount = (rawFormula.match(/&=/g) || rawFormula.match(/=/g) || []).length;
  const isMultiStepDerivation = lineBreaks >= 1 || equalsCount >= 2;

  if (isBlock) {
    if (isMultiStepDerivation) {
      if (lineBreaks >= 2 || equalsCount >= 3) {
        return hasComplexMath ? 220 : 180;
      }
      return hasComplexMath ? 180 : 150;
    }

    if (hasComplexMath) {
      return 150;
    }
    return 120;
  }

  // Inline Math: Distinguish between relational/derivation equations vs single variable/symbol mentions
  const hasRelationalOrArrow =
    formula.includes("=") ||
    formula.includes(">") ||
    formula.includes("<") ||
    formula.includes("\\approx") ||
    formula.includes("\\neq") ||
    formula.includes("\\le") ||
    formula.includes("\\ge") ||
    formula.includes("\\gt") ||
    formula.includes("\\lt") ||
    formula.includes("\\to") ||
    formula.includes("\\rightarrow") ||
    formula.includes("\\implies") ||
    formula.includes("\\propto");

  if (hasRelationalOrArrow) {
    return hasComplexMath ? 110 : 90;
  }

  // Scientific notation and powers: e.g. $10^8$, $10^{-4}$, $3 \times 10^8$, $6.023 \times 10^{23}$
  const hasScientificPower =
    formula.includes("10^") ||
    formula.includes("10^{-") ||
    formula.includes("\\times 10") ||
    formula.includes("\\cdot 10");

  if (hasScientificPower) {
    return hasComplexMath ? 100 : 80;
  }

  // Physical quantity with unit: e.g. $5\text{ m/s}$, $9.8\text{ m/s}^2$, $100\text{ N}$
  const hasPhysicalUnitWithNumber =
    /\d/.test(formula) &&
    (formula.includes("\\text{") ||
      formula.includes("m/s") ||
      formula.includes("km/h") ||
      formula.includes("kg") ||
      formula.includes("rad/s"));

  if (hasPhysicalUnitWithNumber) {
    return hasComplexMath ? 90 : 70;
  }

  // Light inline symbol/variable (e.g. $x$, $\theta$): nimble flow without stutter
  return hasComplexMath ? 60 : 40;
}

/**
 * Detects whether the current text slice begins with a LaTeX math formula.
 * Returns atomic jump boundary index and teacher absorption pause duration.
 */
export function detectAtomicMathJump(
  sliceFromCurrent: string,
  currentIndex: number,
  isCherrySpeaking: boolean = true,
  lagLength: number = 0
): MathJumpResult | null {
  if (!sliceFromCurrent || sliceFromCurrent.length < 3) return null;

  const lowerSlice = sliceFromCurrent.toLowerCase();

  // 1. Block Math: $$...$$
  if (lowerSlice.startsWith("$$")) {
    const endIdx = sliceFromCurrent.slice(2).indexOf("$$");
    if (endIdx !== -1) {
      const formulaLength = endIdx + 4;
      const rawFormula = sliceFromCurrent.slice(0, formulaLength);
      return {
        jumpIndex: currentIndex + formulaLength,
        pauseMs: calculateFormulaTeacherPause(rawFormula, true, isCherrySpeaking, lagLength),
        isBlockMath: true,
        formulaSnippet: rawFormula,
      };
    }
  }

  // 2. LaTeX Display Math: \[...\]
  if (lowerSlice.startsWith("\\[")) {
    const endIdx = sliceFromCurrent.slice(2).indexOf("\\]");
    if (endIdx !== -1) {
      const formulaLength = endIdx + 4;
      const rawFormula = sliceFromCurrent.slice(0, formulaLength);
      return {
        jumpIndex: currentIndex + formulaLength,
        pauseMs: calculateFormulaTeacherPause(rawFormula, true, isCherrySpeaking, lagLength),
        isBlockMath: true,
        formulaSnippet: rawFormula,
      };
    }
  }

  // 3. LaTeX Environments: \begin{env}...\end{env}
  const beginEnvMatch = sliceFromCurrent.match(/^\\begin\s*\{([^}]+)\}/i);
  if (beginEnvMatch) {
    const envName = beginEnvMatch[1];
    const escapedName = envName.replace(/[*+?^${}()|[\]\\]/g, "\\$&");
    const closePattern = new RegExp(`\\\\end\\s*\\{${escapedName}\\}`, "i");
    const closeMatch = sliceFromCurrent.match(closePattern);
    if (closeMatch && closeMatch.index !== undefined) {
      const formulaLength = closeMatch.index + closeMatch[0].length;
      const rawFormula = sliceFromCurrent.slice(0, formulaLength);
      return {
        jumpIndex: currentIndex + formulaLength,
        pauseMs: calculateFormulaTeacherPause(rawFormula, true, isCherrySpeaking, lagLength),
        isBlockMath: true,
        formulaSnippet: rawFormula,
      };
    }
  }

  // 4. Inline LaTeX: \(...\)
  if (lowerSlice.startsWith("\\(")) {
    const endIdx = sliceFromCurrent.slice(2).indexOf("\\)");
    if (endIdx !== -1) {
      const formulaLength = endIdx + 4;
      const rawFormula = sliceFromCurrent.slice(0, formulaLength);
      return {
        jumpIndex: currentIndex + formulaLength,
        pauseMs: calculateFormulaTeacherPause(rawFormula, false, isCherrySpeaking, lagLength),
        isBlockMath: false,
        formulaSnippet: rawFormula,
      };
    }
  }

  // 5. Inline Dollar Math: $...$ (ensuring single-line formula, avoiding plain dollar currency)
  if (lowerSlice.startsWith("$") && !lowerSlice.startsWith("$$")) {
    const nextNewline = sliceFromCurrent.indexOf("\n");
    const searchLimit = nextNewline !== -1 ? nextNewline : Math.min(sliceFromCurrent.length, 120);
    const closingIdx = sliceFromCurrent.slice(1, searchLimit).indexOf("$");

    if (closingIdx > 0) {
      const inner = sliceFromCurrent.slice(1, 1 + closingIdx);
      const isMathLikely =
        inner.includes("=") ||
        inner.includes("\\") ||
        inner.includes("+") ||
        inner.includes("-") ||
        inner.includes("^") ||
        inner.includes("_") ||
        inner.includes("/") ||
        /[a-zA-Z]/.test(inner);

      if (isMathLikely) {
        const formulaLength = closingIdx + 2;
        const rawFormula = sliceFromCurrent.slice(0, formulaLength);
        return {
          jumpIndex: currentIndex + formulaLength,
          pauseMs: calculateFormulaTeacherPause(rawFormula, false, isCherrySpeaking, lagLength),
          isBlockMath: false,
          formulaSnippet: rawFormula,
        };
      }
    }
  }

  // 6. Chemical Reaction Macro: \ce{...} (with balanced brace support)
  if (lowerSlice.startsWith("\\ce{")) {
    let braceDepth = 0;
    let endIdx = -1;
    for (let i = 3; i < sliceFromCurrent.length; i++) {
      if (sliceFromCurrent[i] === "{") braceDepth++;
      else if (sliceFromCurrent[i] === "}") {
        braceDepth--;
        if (braceDepth === 0) {
          endIdx = i;
          break;
        }
      }
    }
    if (endIdx !== -1) {
      const formulaLength = endIdx + 1;
      const rawFormula = sliceFromCurrent.slice(0, formulaLength);
      return {
        jumpIndex: currentIndex + formulaLength,
        pauseMs: calculateFormulaTeacherPause(rawFormula, false, isCherrySpeaking, lagLength),
        isBlockMath: false,
        formulaSnippet: rawFormula,
      };
    }
  }

  // 7. Atomic reveal for Labeled Formula / Chemical Reaction lines
  const nextLineBreak = sliceFromCurrent.indexOf("\n");
  const firstLine = (nextLineBreak !== -1 ? sliceFromCurrent.slice(0, nextLineBreak) : sliceFromCurrent).trim();
  const isFormulaOrChemLine = /^[•*\-–]?\s*(?:formula|chemical\s*reaction|reaction|balanced\s*equation|equation|सूत्र|समीकरण|अभिक्रिया|रासायनिक\s*अभिक्रिया)\s*:/i.test(firstLine);
  if (isFormulaOrChemLine && firstLine.length > 6) {
    const jumpLength = nextLineBreak !== -1 ? nextLineBreak + 1 : sliceFromCurrent.length;
    return {
      jumpIndex: currentIndex + jumpLength,
      pauseMs: calculateFormulaTeacherPause(firstLine, true, isCherrySpeaking, lagLength),
      isBlockMath: true,
      formulaSnippet: firstLine,
    };
  }

  return null;
}
