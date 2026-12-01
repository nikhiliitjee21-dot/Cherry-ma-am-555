/**
 * cherryHistoryCompactor.ts
 * Manages conversational history sliding window, turn compaction,
 * and dialogue context formatting for Gemini Live reconnection.
 *
 * Strict < 100 LOC, 100% modular architecture.
 */

export interface DialogueTurn {
  sender: "student" | "cherry";
  text: string;
}

export const MAX_STORED_TURNS = 30;

/**
 * Appends a speech turn into session history with sliding window protection (max 30 items).
 * Mutates the active array and keeps RAM footprint bounded.
 */
export function appendSessionHistory(
  history: DialogueTurn[],
  turn: DialogueTurn,
  maxTurns: number = MAX_STORED_TURNS
): DialogueTurn[] {
  if (!turn.text || !turn.text.trim()) return history;
  history.push({ sender: turn.sender, text: turn.text.trim() });
  if (history.length > maxTurns) {
    history.splice(0, history.length - maxTurns);
  }
  return history;
}

/**
 * Formats the most recent dialogue turns (default 4-5) for injection into Gemini Live context.
 */
export function formatRecentTurnsForGemini(
  history: DialogueTurn[] = [],
  limit: number = 5
): string {
  if (!history || history.length === 0) return "";
  const recent = history.slice(-limit);
  const formattedLines = recent.map((turn) => {
    const speaker = turn.sender === "student" ? "Student" : "Cherry Ma'am";
    const clean = turn.text.replace(/\s+/g, " ").trim().slice(0, 160);
    return `* ${speaker}: "${clean}"`;
  });
  return formattedLines.join("\n");
}

/**
 * Generates a concise micro-summary of earlier discussion if history exceeds recent turns threshold.
 */
export function getCompactHistorySummary(history: DialogueTurn[] = []): string {
  if (!history || history.length <= 5) return "";
  const earlier = history.slice(0, history.length - 5);
  const totalEarlierTurns = earlier.length;
  const topicsDiscussed = new Set<string>();

  for (const turn of earlier) {
    if (/\$\$?[^$\n]+\$\$?/.test(turn.text)) topicsDiscussed.add("formula steps");
    if (/ohm|newton|law|principle|definition/i.test(turn.text)) topicsDiscussed.add("core concepts");
    if (/example|numerical|calculate|solve/i.test(turn.text)) topicsDiscussed.add("numerical practice");
  }

  const topicSummary = topicsDiscussed.size > 0 ? Array.from(topicsDiscussed).join(", ") : "interactive concepts";
  return `Earlier classroom discussion covered ${topicSummary} across ${totalEarlierTurns} previous turns.`;
}
