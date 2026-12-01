/**
 * Helper to test if whiteboard content is substantial & academically complete (Anti-Adha-Adhura Gate)
 */
export function isBoardContentComplete(content: string): boolean {
  if (!content || !content.trim()) return false;
  const clean = content
    .replace(/<svg[\s\S]*?<\/svg>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/[#*`_📌💡❓⚡]/g, "")
    .trim();
  const lines = clean.split("\n").map((l) => l.trim()).filter((l) => l.length > 3);

  // If it's merely an intro placeholder, a raw single question, or fewer than 2 meaningful lines without math
  const hasMathOrDiagram = content.includes("<svg") || content.includes("$$") || content.includes("\\[") || content.includes("\\frac");
  const hasRulesOrDerivation = /Rule\s*\d+|Step\s*\d+|Formula|Theorem|Definition|Derivation|Proof|Example/i.test(content);

  if (lines.length < 2 && !hasMathOrDiagram && !hasRulesOrDerivation) {
    return false;
  }

  // Must have at least 80 characters of academic substance or multiple formatted lines
  return lines.length >= 3 || content.trim().length >= 90 || hasMathOrDiagram || hasRulesOrDerivation;
}
