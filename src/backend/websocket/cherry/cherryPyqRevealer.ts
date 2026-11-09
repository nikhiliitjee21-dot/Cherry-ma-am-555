/**
 * cherryPyqRevealer.ts
 *
 * Socratic helper for 10-Year PYQ Board Exam Solver mode.
 * Extracts only the Question Statement, Board Year, and Marks Weightage
 * for the initial digital chalkboard at t=0ms, strictly withholding the
 * step-marking scheme, formulas, and traps until the student attempts
 * their first step via voice.
 *
 * Strict < 100 LOC, modular architecture.
 */

/**
 * Extracts the initial question statement from PYQ markdown, hiding early answer spoilers.
 */
export function extractPyqOpeningBoard(questionMarkdown: string, qHeading: string): string {
  if (!questionMarkdown || !questionMarkdown.trim()) {
    return `# 🏆 10-YEAR PYQ • BOARD EXAM QUESTION\n### 📌 ${qHeading}\n- Loading board exam question...`;
  }

  // Split before answer/solution spoilers: Step-Marking Scheme, Formulas, Examiner Traps, Solutions
  const spoilerRegex = /(?=^(?:[#*_\s-]*\*{0,2}(?:Official\s*Step-Marking|Step-Marking\s*Scheme|Core\s*Law\s*&?\s*Formula|Examiner\s*Trap|Solution|Worked\s*Solution|Answer\s*Key)))/gmi;
  const parts = questionMarkdown.split(spoilerRegex);
  const questionOnly = (parts[0] || "").trim();

  const baseContent = questionOnly.length > 25
    ? questionOnly
    : questionMarkdown.split(/\n\s*\n+/)[0] || questionMarkdown;

  const examChallengeCard =
    `\n\n### 🎯 Board Exam Challenge:\n` +
    `- 📋 **Examiner Prompt**: Review the problem statement above.\n` +
    `- 🎤 **Voice Challenge**: *Exam hall me aapka Step 1 kya hota? Freely mic se boliye, examiner ki tarah step-marking decode karte hain!*`;

  return `# 🏆 10-YEAR PYQ • BOARD EXAM QUESTION\n### 📌 ${qHeading}\n\n${baseContent}${examChallengeCard}`;
}
