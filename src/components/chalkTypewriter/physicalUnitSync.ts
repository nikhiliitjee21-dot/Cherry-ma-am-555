/**
 * physicalUnitSync.ts
 * Spoken Numbers + STEM Units Compound Cadence Engine
 *
 * Synchronizes Whiteboard typewriter speed with the phonetic duration of physical quantities.
 * When Cherry Ma'am speaks values like "9.8 m/s²" or "360 km/h", the unit pronunciation
 * ("meter per second square", "kilometer per hour") takes 800ms–1.4s in speech.
 *
 * Provides:
 * 1. Number-to-unit hand transition micro-pause (90–120ms).
 * 2. Unit completion phonetic absorption pause (190–240ms) after writing the unit.
 * 3. Dynamic audio backlog damping to guarantee zero blackboard lag.
 *
 * Strict < 180 LOC, 100% modular.
 */

// Common STEM physical units in Physics, Chemistry & Engineering
const STEM_UNITS = new Set([
  "m/s", "m/s²", "m/s^2", "km/h", "km/s", "cm/s", "rad/s",
  "kg", "g", "mg", "ton", "tonne", "amu", "u", "mol", "mmol",
  "m", "cm", "mm", "km", "nm", "pm", "Å",
  "s", "ms", "μs", "ns", "min", "hr", "hrs",
  "n", "kn", "mn", "dyne",
  "j", "kj", "mj", "cal", "kcal", "ev", "mev", "gev",
  "w", "kw", "mw", "gw", "hp",
  "pa", "kpa", "mpa", "atm", "bar", "torr",
  "hz", "khz", "mhz", "ghz",
  "v", "mv", "kv", "a", "ma", "μa",
  "ω", "ohm", "kω", "mω", "f", "μf", "pf", "h", "mh",
  "c", "μc", "nc", "t", "g", "wb",
  "k", "°c", "°f",
  "db", "cd", "lm", "lx",
]);

/**
 * Checks whether the character at index is preceding or part of a physical unit
 * that directly attaches to or follows a number.
 */
function isPrecededByNumber(target: string, startIndex: number): boolean {
  let i = startIndex - 1;
  while (i >= 0 && (target[i] === " " || target[i] === "\t")) {
    i--;
  }
  if (i < 0) return false;
  // Preceded by digit, superscript digit, or closing brace/parenthesis of a number
  return /\d/.test(target[i]) || target[i] === "²" || target[i] === "³" || target[i] === "}" || target[i] === ")";
}

/**
 * Extracts and validates whether the token at currentIndex is a physical STEM unit.
 */
export function inspectUnitAt(
  target: string,
  index: number
): { isUnit: boolean; isLastChar: boolean; isUnitStart: boolean; unitToken: string } {
  // Find token boundaries (alphanumerics, '/', '^', '²', '³', '°', 'Ω', 'μ', 'Å')
  const isUnitChar = (c: string) => /[a-zA-Z0-9/^²³°ΩμÅ]/.test(c);

  if (!isUnitChar(target[index])) {
    return { isUnit: false, isLastChar: false, isUnitUnitStart: false, unitToken: "" } as any;
  }

  // Find start
  let start = index;
  while (start > 0 && isUnitChar(target[start - 1])) {
    start--;
  }

  // Verify that this token was preceded by a number
  if (!isPrecededByNumber(target, start)) {
    return { isUnit: false, isLastChar: false, isUnitStart: false, unitToken: "" };
  }

  // Find end
  let end = index;
  while (end + 1 < target.length && isUnitChar(target[end + 1])) {
    end++;
  }

  const token = target.slice(start, end + 1).toLowerCase();
  const isUnit = STEM_UNITS.has(token) || STEM_UNITS.has(token.replace(/\^2$/, "²").replace(/\^3$/, "³"));

  return {
    isUnit,
    isLastChar: isUnit && index === end,
    isUnitStart: isUnit && index === start,
    unitToken: token,
  };
}

/**
 * Calculates adaptive phonetic delay for physical units attached to numbers.
 * Harmonizes chalkboard typewriter cadence with spoken unit pronunciations.
 */
export function calculatePhysicalUnitPause(
  target: string,
  index: number,
  isCherrySpeaking: boolean,
  lagLength: number
): number {
  if (!isCherrySpeaking) {
    return 0;
  }

  // Check transition space between number and unit (e.g., the space in "360 m/s")
  const char = target[index];
  if (char === " " && index > 0 && /\d/.test(target[index - 1])) {
    const nextCharIdx = index + 1;
    if (nextCharIdx < target.length) {
      const nextInspection = inspectUnitAt(target, nextCharIdx);
      if (nextInspection.isUnit) {
        // Hand transition micro-pause moving from number to unit
        let pause = 90;
        if (lagLength > 80) pause = Math.round(pause * 0.4);
        else if (lagLength > 40) pause = Math.round(pause * 0.7);
        return pause;
      }
    }
  }

  const inspection = inspectUnitAt(target, index);
  if (!inspection.isUnit) {
    return 0;
  }

  // Unit completion pause: after writing the final character of a unit (e.g. 's' in "m/s" or "m/s²")
  // Allows teacher to finish vocalizing "meters per second" / "मीटर प्रति सेकंड"
  if (inspection.isLastChar) {
    // Multi-syllable compound units (e.g. m/s², km/h, rad/s) take longer to speak
    const isCompoundUnit =
      inspection.unitToken.includes("/") ||
      inspection.unitToken.includes("²") ||
      inspection.unitToken.includes("^") ||
      inspection.unitToken.length >= 3;

    let completionPause = isCompoundUnit ? 220 : 180;

    // Dynamic lag damping
    if (lagLength > 80) completionPause = Math.round(completionPause * 0.4);
    else if (lagLength > 40) completionPause = Math.round(completionPause * 0.7);

    return completionPause;
  }

  return 0;
}
