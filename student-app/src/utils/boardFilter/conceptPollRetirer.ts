/**
 * conceptPollRetirer.ts
 * Cleanly retires completed Phase 1 prediction poll/dilemma blocks
 * when transitioning into Phase 2 (Concept) blackboard presentation.
 * 
 * Strict < 80 LOC, 100% modular.
 */

/**
 * Strips completed Phase 1 prediction poll dilemma cards from content
 * once the class transitions into Phase 2 Concept or later phases.
 */
export function retireIntroPollForConceptPhase(content: string): string {
  if (!content) return "";

  // Check if content contains an intro prediction poll or dilemma
  const pollRegex = /(?:###\s*❓\s*PREDICTION\s*POLL|###\s*❓\s*Prediction\s*Poll|###\s*❓\s*(?:Option\s*A|Poll|Dilemma)|###\s*GUT-CHECK\s*DILEMMA|###\s*❓|❓\s*PREDICTION\s*POLL)[\s\S]*?(?=(?:\n\s*#{1,4}\s+(?!❓)|(?:\n\s*•\s*(?!Option|[A-D]\b|\[[A-D]\]))|\n\s*\*\*(?!Option|[A-D]\b)|\n\s*---|(?:\n\s*```(?:xml)?\s*<svg)|[\r\n\s]*<svg|[\r\n\s]*<diagram|$))/i;

  const match = pollRegex.exec(content);
  if (!match) {
    return content;
  }

  // Remove the matched poll block
  let cleaned = content.replace(pollRegex, "").trim();

  // Strip standalone checkbox options if left behind (e.g. - [A], - [B])
  cleaned = cleaned.replace(/(?:^|\n)\s*[-*•]\s*\[(?:[A-D])\]\s*[^\n]+/gi, "");

  // Clean excessive line breaks left behind
  return cleaned.replace(/\n{3,}/g, "\n\n").trim();
}
