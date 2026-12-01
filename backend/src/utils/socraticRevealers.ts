/**
 * socraticRevealers.ts
 *
 * Universal Socratic opening chalkboard extractors for diagnostic & interactive modes:
 * - Find My Mistake (`mode === "mistake"`)
 * - 10-Year PYQ Solver (`mode === "pyq"`)
 * - Doubt Solver (`mode === "doubt"`)
 *
 * Strictly withholds answer keys, solutions, formulas, and identified mistakes at t=0ms,
 * showing only the student attempt / question statement with a Socratic investigation card.
 *
 * Strict < 160 LOC, 100% modular.
 */

import { sanitizeRawBoardData } from "./boardFilter";

/**
 * Extracts the opening attempt from diagnostic markdown, hiding spoilers.
 */
export function extractMistakeOpeningBoard(diagnosticMarkdown: string): string {
  if (!diagnosticMarkdown || !diagnosticMarkdown.trim()) {
    return `# 🔍 Diagnostic Error Doctor\n### 📝 Student Attempt\n- Reviewing your calculation steps...`;
  }

  // Split before answer/solution spoilers: Identified Mistakes, Correct Solutions, Key Rules, or Verification
  const spoilerRegex =
    /(?=^(?:[#*_\s-]*\*{0,2}(?:[🔍📐💡❌✅⚠️📌🎯])?\s*(?:Identified\s*Mistakes?|Mistake\s*Diagnosis|Identified\s*Error|Correct\s*Step-by-Step|Correct\s*Solution|Worked\s*Solution|💡\s*Key\s*Rule|Key\s*Rule|Golden\s*Rule|Verification\s*Result)))/gim;
  const parts = diagnosticMarkdown.split(spoilerRegex);
  const openingAttempt = (parts[0] || "").trim();

  const baseContent =
    openingAttempt.length > 20
      ? openingAttempt
      : diagnosticMarkdown.split(/\n\s*\n+/)[0] || diagnosticMarkdown;

  const socraticInvestigationCard =
    `\n\n### 🎯 Socratic Investigation:\n` +
    `- ✍️ **Student Working**: Above attempt is ready for review.\n` +
    `- 🎤 **Voice Prompt**: *Is step par aapne kaunsa formula ya logic socha tha? Freely mic se bataiye!*`;

  return `${baseContent}${socraticInvestigationCard}`;
}

/**
 * Extracts the initial question statement from PYQ markdown, hiding early answer spoilers.
 */
export function extractPyqOpeningBoard(questionMarkdown: string, qHeading?: string): string {
  const heading = qHeading || "Question";
  if (!questionMarkdown || !questionMarkdown.trim()) {
    return `# 🏆 10-YEAR PYQ • BOARD EXAM QUESTION\n### 📌 ${heading}\n- Loading board exam question...`;
  }

  // Split before answer/solution spoilers: Step-Marking Scheme, Formulas, Examiner Traps, Solutions
  const spoilerRegex =
    /(?=^(?:[#*_\s-]*\*{0,2}(?:Official\s*Step-Marking|Step-Marking\s*Scheme|Core\s*Law\s*&?\s*Formula|Examiner\s*Trap|Solution|Worked\s*Solution|Answer\s*Key)))/gim;
  const parts = questionMarkdown.split(spoilerRegex);
  const questionOnly = (parts[0] || "").trim();

  const baseContent =
    questionOnly.length > 25
      ? questionOnly
      : questionMarkdown.split(/\n\s*\n+/)[0] || questionMarkdown;

  const examChallengeCard =
    `\n\n### 🎯 Board Exam Challenge:\n` +
    `- 📋 **Examiner Prompt**: Review the problem statement above.\n` +
    `- 🎤 **Voice Challenge**: *Exam hall me aapka Step 1 kya hota? Freely mic se boliye, examiner ki tarah step-marking decode karte hain!*`;

  return `# 🏆 10-YEAR PYQ • BOARD EXAM QUESTION\n### 📌 ${heading}\n\n${baseContent}${examChallengeCard}`;
}

/**
 * Extracts the initial doubt question from doubt markdown, hiding early answer spoilers.
 */
export function extractDoubtOpeningBoard(doubtMarkdown: string, doubtHeading?: string): string {
  const fallbackTitle = doubtHeading || "Doubt Solver";

  if (!doubtMarkdown || !doubtMarkdown.trim()) {
    return `# 💡 DOUBT SOLVER • 1-ON-1 CLASSROOM\n### ❓ ${fallbackTitle}\n- Loading doubt problem statement...`;
  }

  // Split before answer/solution spoilers: Core Concept & Formula, Step-by-Step Solution, Common Pitfall, Final Answer
  const spoilerRegex =
    /(?=^(?:[#*_\s-]*\*{0,2}(?:💡\s*Core\s*Concept|Core\s*Concept|📐\s*Step-by-Step|Step-by-Step\s*Blackboard\s*Solution|Step-by-Step\s*Solution|⚠️\s*Common\s*Pitfall|Common\s*Pitfall|Solution|Worked\s*Solution|Final\s*Answer|Answer\s*Key)))/gim;
  const parts = doubtMarkdown.split(spoilerRegex);
  const questionOnly = (parts[0] || "").trim();

  const baseContent =
    questionOnly.length > 25
      ? questionOnly
      : doubtMarkdown.split(/\n\s*\n+/)[0] || doubtMarkdown;

  const socraticDoubtCard =
    `\n\n### 🎯 Socratic Problem Solving:\n` +
    `- 📋 **Doubt Mounted**: Review the problem statement above.\n` +
    `- 🎤 **Voice Check**: *Is question ko dekh kar aapko kya lagta hai — given kya hai aur hume calculate kya karna hai? Freely mic se bataiye!*`;

  if (/^#+\s+/m.test(baseContent)) {
    return `${baseContent}${socraticDoubtCard}`;
  }

  return `# 💡 DOUBT SOLVER • 1-ON-1 CLASSROOM\n### ❓ ${fallbackTitle}\n\n${baseContent}${socraticDoubtCard}`;
}

/**
 * Universal opening board resolver:
 * Routes to the appropriate mode revealer to guarantee zero spoilers at t=0ms.
 */
export function resolveOpeningBoardForMode(
  rawContent: string,
  mode?: string,
  heading?: string
): string {
  if (!rawContent || !rawContent.trim()) return "";
  const sanitized = sanitizeRawBoardData(rawContent);

  if (mode === "mistake") {
    return extractMistakeOpeningBoard(sanitized);
  }
  if (mode === "pyq") {
    const qHead = heading || sanitized.split("\n")[0]?.replace(/^[#*\-•\s]+/, "") || "Question 1";
    return extractPyqOpeningBoard(sanitized, qHead);
  }
  if (mode === "doubt") {
    const dHead = heading || sanitized.split("\n")[0]?.replace(/^[#*\-•\s]+/, "") || "Doubt 1";
    return extractDoubtOpeningBoard(sanitized, dHead);
  }

  return sanitized;
}
