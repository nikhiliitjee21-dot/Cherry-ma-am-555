/**
 * cherryMistakeRevealer.ts
 *
 * Socratic helper for Find My Mistake diagnostic mode.
 * Extracts only the student's attempt for the initial board at t=0ms,
 * strictly withholding identified mistakes and correct solutions until
 * the student has engaged in Socratic reflection.
 *
 * Strict < 100 LOC, modular architecture.
 */

/**
 * Extracts the opening attempt from diagnostic markdown, hiding spoilers.
 */
export function extractMistakeOpeningBoard(diagnosticMarkdown: string): string {
  if (!diagnosticMarkdown || !diagnosticMarkdown.trim()) {
    return `# 🔍 Diagnostic Error Doctor\n### 📝 Student Attempt\n- Reviewing your calculation steps...`;
  }

  // Split before answer/solution spoilers: Identified Mistakes, Correct Solutions, Key Rules, or Verification
  const spoilerRegex = /(?=^(?:[#*_\s-]*\*{0,2}(?:[🔍📐💡❌✅⚠️📌🎯])?\s*(?:Identified\s*Mistakes?|Mistake\s*Diagnosis|Identified\s*Error|Correct\s*Step-by-Step|Correct\s*Solution|Worked\s*Solution|💡\s*Key\s*Rule|Key\s*Rule|Golden\s*Rule|Verification\s*Result)))/gmi;
  const parts = diagnosticMarkdown.split(spoilerRegex);
  const openingAttempt = (parts[0] || "").trim();

  const baseContent = openingAttempt.length > 20
    ? openingAttempt
    : diagnosticMarkdown.split(/\n\s*\n+/)[0] || diagnosticMarkdown;

  const socraticInvestigationCard =
    `\n\n### 🎯 Socratic Investigation:\n` +
    `- ✍️ **Student Working**: Above attempt is ready for review.\n` +
    `- 🎤 **Voice Prompt**: *Is step par aapne kaunsa formula ya logic socha tha? Freely mic se bataiye!*`;

  return `${baseContent}${socraticInvestigationCard}`;
}
