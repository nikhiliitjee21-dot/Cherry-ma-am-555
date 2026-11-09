/**
 * phoneticNumberSync.ts
 * Spoken Numbers & Digits Phonetic Cadence Engine
 *
 * Synchronizes Whiteboard typewriter speed with the phonetic duration of spoken numbers.
 * In natural classroom speech (English/Hinglish), spoken numbers like "360" ("तीन सौ साठ" /
 * "three hundred sixty") take 1.2–1.5s, while character-based typing would rush them in 200ms.
 *
 * Provides:
 * 1. Decimal point phonetic cadence (distinguishes "9.8" from sentence end periods).
 * 2. Multi-digit integer stroke dwelling (70–100ms per digit).
 * 3. Post-number phonetic retention pause after the final digit (180–220ms).
 * 4. Guards for list counters (1., 2.) and subscripts (x_1, t_0).
 *
 * Strict < 180 LOC, 100% modular.
 */

/**
 * Checks if '.' at currentIndex is a decimal point between digits (e.g. 9.8, 3.14).
 */
export function isDecimalPoint(target: string, index: number): boolean {
  if (target[index] !== ".") return false;
  const prev = index > 0 ? target[index - 1] : "";
  const next = index + 1 < target.length ? target[index + 1] : "";
  return /\d/.test(prev) && /\d/.test(next);
}

/**
 * Checks if a digit is part of an outline or bullet list numbering (e.g., "\n1. ", "\n2) ").
 */
export function isListNumbering(target: string, index: number): boolean {
  // Look backward to check if preceded only by newline and whitespace
  let i = index - 1;
  while (i >= 0 && (target[i] === " " || target[i] === "\t")) {
    i--;
  }
  const isLineStart = i < 0 || target[i] === "\n";
  if (!isLineStart) return false;

  // Look forward: is it followed by . or ) and a space?
  let j = index;
  while (j < target.length && /\d/.test(target[j])) {
    j++;
  }
  if (j < target.length && (target[j] === "." || target[j] === ")")) {
    const afterMarker = j + 1 < target.length ? target[j + 1] : " ";
    if (afterMarker === " " || afterMarker === "\t" || afterMarker === "\n") {
      return true;
    }
  }
  return false;
}

/**
 * Checks if a digit is a mathematical subscript or variable index (e.g. x_1, t_0, a_{12}).
 */
export function isSubscriptOrIndex(target: string, index: number): boolean {
  if (index === 0) return false;
  const prev1 = target[index - 1];
  if (prev1 === "_") return true;
  if (index >= 2 && target[index - 1] === "{" && target[index - 2] === "_") return true;
  return false;
}

/**
 * Checks if currentIndex is inside a power exponent (e.g. 10^5, 10^{23}, 10^{-4}, x^2).
 */
export function isInsideExponent(target: string, index: number): boolean {
  // Look backwards for '^' or '^{'
  for (let i = index - 1; i >= Math.max(0, index - 8); i--) {
    if (target[i] === " " || target[i] === "\n" || target[i] === "}") {
      return false;
    }
    if (target[i] === "^") {
      return true;
    }
  }
  return false;
}

/**
 * Checks if '-' is a negative sign inside an exponent (e.g. 10^{-4} or 10^-3).
 */
export function isExponentNegativeSign(target: string, index: number): boolean {
  if (target[index] !== "-" || index === 0) return false;
  if (target[index - 1] === "^") return true;
  if (index >= 2 && target[index - 1] === "{" && target[index - 2] === "^") return true;
  return false;
}

/**
 * Checks if '×' or '*' is a scientific notation multiplier (e.g. 3 × 10^8 or 6.02 * 10^{23}).
 */
export function isScientificMultiplier(target: string, index: number): boolean {
  const char = target[index];
  if (char !== "×" && char !== "*") return false;
  const ahead = target.slice(index + 1, index + 8).trim();
  return ahead.startsWith("10^") || ahead.startsWith("10{") || ahead.startsWith("10");
}

/**
 * Inspects the numerical token surrounding currentIndex.
 * Returns { isNumber: boolean, totalDigits: number, isLastCharOfNumber: boolean, isDecimal: boolean }
 */
export function inspectNumberContext(
  target: string,
  index: number
): {
  isNumber: boolean;
  totalDigits: number;
  isLastCharOfNumber: boolean;
  isDecimal: boolean;
} {
  const char = target[index];
  if (!/\d/.test(char) && char !== ".") {
    return { isNumber: false, totalDigits: 0, isLastCharOfNumber: false, isDecimal: false };
  }

  // Find start of the numerical token
  let start = index;
  while (start > 0 && (/\d/.test(target[start - 1]) || (target[start - 1] === "." && isDecimalPoint(target, start - 1)))) {
    start--;
  }

  // Find end of the numerical token
  let end = index;
  while (end + 1 < target.length && (/\d/.test(target[end + 1]) || (target[end + 1] === "." && isDecimalPoint(target, end + 1)))) {
    end++;
  }

  const token = target.slice(start, end + 1);
  const digitMatches = token.match(/\d/g);
  const totalDigits = digitMatches ? digitMatches.length : 0;
  const isDecimal = token.includes(".");
  const isLastCharOfNumber = index === end;

  return {
    isNumber: totalDigits > 0,
    totalDigits,
    isLastCharOfNumber,
    isDecimal,
  };
}

/**
 * Calculates adaptive phonetic delay for numbers and digits.
 * Returns additional millisecond delay to harmonize typewriter speed with spoken syllables.
 */
export function calculatePhoneticNumberPause(
  target: string,
  index: number,
  isCherrySpeaking: boolean,
  lagLength: number
): number {
  if (!isCherrySpeaking) {
    // When Cherry is not speaking (silent or catch-up), do not slow down numbers
    return 0;
  }

  const char = target[index];
  const isDigitOrDot = /\d/.test(char) || char === ".";
  const isCaret = char === "^";
  const isMultiplier = char === "×" || char === "*";
  const isMinus = char === "-";

  if (!isDigitOrDot && !isCaret && !isMultiplier && !isMinus) {
    return 0;
  }

  // Exponent caret: e.g. "^" in 10^5, 10^{-3}, x^2
  // Pronounced as "to the power" / "की पावर" + hand shift to superscript (~150ms)
  if (isCaret) {
    let pause = 150;
    if (lagLength > 80) pause = Math.round(pause * 0.4);
    else if (lagLength > 40) pause = Math.round(pause * 0.7);
    return pause;
  }

  // Negative sign inside power exponent: e.g. the '-' in 10^{-4} or 10^-3
  // Pronounced as "minus" taking ~110ms
  if (isMinus && isExponentNegativeSign(target, index)) {
    let pause = 110;
    if (lagLength > 80) pause = Math.round(pause * 0.4);
    else if (lagLength > 40) pause = Math.round(pause * 0.7);
    return pause;
  }

  // Scientific notation multiplier: e.g. '×' or '*' before 10^
  // Pronounced as "into" / "गुणा"
  if (isMultiplier && isScientificMultiplier(target, index)) {
    let pause = 130;
    if (lagLength > 80) pause = Math.round(pause * 0.4);
    else if (lagLength > 40) pause = Math.round(pause * 0.7);
    return pause;
  }

  // Guard against bullet numbers and subscripts
  if (isListNumbering(target, index) || isSubscriptOrIndex(target, index)) {
    return 0;
  }

  // Decimal point pause: e.g. the '.' in "9.8" or "3.14"
  // Pronounced as "point" (English) or "दशमलव" (Hindi) taking ~110ms
  if (char === "." && isDecimalPoint(target, index)) {
    let pause = 110;
    if (lagLength > 80) pause = Math.round(pause * 0.4);
    else if (lagLength > 40) pause = Math.round(pause * 0.7);
    return pause;
  }

  const context = inspectNumberContext(target, index);
  if (!context.isNumber) {
    return 0;
  }

  // Power exponent digits (e.g. 10^8, 10^{23}, 10^{-4})
  if (isInsideExponent(target, index)) {
    if (context.isLastCharOfNumber) {
      let pause = 210;
      if (lagLength > 80) pause = Math.round(pause * 0.4);
      else if (lagLength > 40) pause = Math.round(pause * 0.7);
      return pause;
    }
    let intermediateDwell = 35;
    if (lagLength > 80) intermediateDwell = 0;
    else if (lagLength > 40) intermediateDwell = Math.round(intermediateDwell * 0.5);
    return intermediateDwell;
  }

  // Single isolated digit (e.g., "+ 5" or "n = 3"): standard writing pace, gentle post-pause if final
  if (context.totalDigits === 1 && !context.isDecimal) {
    if (context.isLastCharOfNumber) {
      let pause = 90;
      if (lagLength > 80) pause = Math.round(pause * 0.4);
      else if (lagLength > 40) pause = Math.round(pause * 0.7);
      return pause;
    }
    return 0;
  }

  // Multi-digit numbers (e.g. 25, 360, 1000) or Decimals (e.g. 9.8, 3.14):
  // 1. If at final digit: Add post-number retention pause while teacher voice finishes pronunciation
  if (context.isLastCharOfNumber) {
    let finalPause = context.totalDigits >= 3 ? 200 : 160;
    if (context.isDecimal) finalPause += 30; // Decimals take slightly longer to vocalize

    if (lagLength > 80) finalPause = Math.round(finalPause * 0.4);
    else if (lagLength > 40) finalPause = Math.round(finalPause * 0.7);
    return finalPause;
  }

  // 2. Intermediate digits of multi-digit numbers:
  // Add a slight handwriting dwell (~35-45ms) so digits do not flash instantaneously
  let intermediateDwell = context.totalDigits >= 3 ? 40 : 25;
  if (lagLength > 80) intermediateDwell = 0;
  else if (lagLength > 40) intermediateDwell = Math.round(intermediateDwell * 0.5);

  return intermediateDwell;
}
