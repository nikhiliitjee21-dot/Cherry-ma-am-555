/**
 * cherryDoubtRevealer.ts
 *
 * Socratic helper for Doubt Solver mode.
 * Extracts only the Question / Problem Statement for the initial digital
 * chalkboard at t=0ms, strictly withholding the core formula, step-by-step
 * solution, and common pitfalls until the student and teacher deconstruct
 * the problem together.
 *
 * Strict < 100 LOC, modular architecture.
 */

/**
 * Extracts the initial doubt question from doubt markdown, hiding early answer spoilers.
 */
export function extractDoubtOpeningBoard(doubtMarkdown: string, doubtHeading?: string): string {
  const fallbackTitle = doubtHeading || "Doubt Solver";

  if (!doubtMarkdown || !doubtMarkdown.trim()) {
    return `# 💡 DOUBT SOLVER • 1-ON-1 CLASSROOM\n### ❓ ${fallbackTitle}\n- Loading doubt problem statement...`;
  }

  // Split before answer/solution spoilers: Core Concept & Formula, Step-by-Step Solution, Common Pitfall, Final Answer
  const spoilerRegex = /(?=^(?:[#*_\s-]*\*{0,2}(?:💡\s*Core\s*Concept|Core\s*Concept|📐\s*Step-by-Step|Step-by-Step\s*Blackboard\s*Solution|Step-by-Step\s*Solution|⚠️\s*Common\s*Pitfall|Common\s*Pitfall|Solution|Worked\s*Solution|Final\s*Answer|Answer\s*Key)))/gmi;
  const parts = doubtMarkdown.split(spoilerRegex);
  const questionOnly = (parts[0] || "").trim();

  const baseContent = questionOnly.length > 25
    ? questionOnly
    : doubtMarkdown.split(/\n\s*\n+/)[0] || doubtMarkdown;

  const socraticDoubtCard =
    `\n\n### 🎯 Socratic Problem Solving:\n` +
    `- 📋 **Doubt Mounted**: Review the problem statement above.\n` +
    `- 🎤 **Voice Check**: *Is question ko dekh kar aapko kya lagta hai — given kya hai aur hume calculate kya karna hai? Freely mic se bataiye!*`;

  // Avoid duplicate Level 1 header if baseContent already has it
  if (/^#+\s+/m.test(baseContent)) {
    return `${baseContent}${socraticDoubtCard}`;
  }

  return `# 💡 DOUBT SOLVER • 1-ON-1 CLASSROOM\n### ❓ ${fallbackTitle}\n\n${baseContent}${socraticDoubtCard}`;
}
