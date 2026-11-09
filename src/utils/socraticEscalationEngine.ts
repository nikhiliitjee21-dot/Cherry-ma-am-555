/**
 * socraticEscalationEngine.ts
 * Manages the Socratic Doubt Resolution 2-Attempt Escalation Rule
 * and Assessment Handshake tracking during Phase 4 ('doubt').
 *
 * Strict < 100 LOC, 100% modular.
 */

export interface DoubtState {
  topicIndex: number;
  attemptCount: number;
  isEscalated: boolean;
  resolved: boolean;
}

const doubtRegistry: Map<number, DoubtState> = new Map();

/**
 * Gets or initializes doubt tracking state for a topic.
 */
export function getDoubtState(topicIndex: number): DoubtState {
  if (!doubtRegistry.has(topicIndex)) {
    doubtRegistry.set(topicIndex, {
      topicIndex,
      attemptCount: 0,
      isEscalated: false,
      resolved: false,
    });
  }
  return doubtRegistry.get(topicIndex)!;
}

/**
 * Evaluates whether student has failed twice on a Socratic probe or expressed total block,
 * triggering the 2-Attempt Escalation Rule to break the loop with direct visual breakdown.
 */
export function recordDoubtResponse(
  topicIndex: number,
  studentSpeech: string,
  isCorrect: boolean
): { shouldEscalate: boolean; attemptCount: number; isResolved: boolean } {
  const state = getDoubtState(topicIndex);
  const cleanSpeech = (studentSpeech || "").toLowerCase().trim();

  // Explicit block phrases: "mujhe nahi pata", "samajh nahi aa raha", "no idea"
  const isDirectSurrender =
    cleanSpeech.includes("nahi pata") ||
    cleanSpeech.includes("pata nahi") ||
    cleanSpeech.includes("samajh nahi") ||
    cleanSpeech.includes("no idea") ||
    cleanSpeech.includes("bhool gaya");

  if (isCorrect) {
    state.resolved = true;
    state.attemptCount = 0;
    return { shouldEscalate: false, attemptCount: state.attemptCount, isResolved: true };
  }

  state.attemptCount += 1;

  if (state.attemptCount >= 2 || isDirectSurrender) {
    state.isEscalated = true;
    return { shouldEscalate: true, attemptCount: state.attemptCount, isResolved: false };
  }

  return { shouldEscalate: false, attemptCount: state.attemptCount, isResolved: false };
}

/**
 * Checks if student speech confirms total clarity to trigger Phase 5 transition handshake.
 * Incorporates negation guards so compound doubt phrases (e.g., "samajh gaya par doubt hai")
 * are not falsely classified as confirmed clarity.
 */
export function isClarityConfirmed(studentSpeech: string): boolean {
  const clean = (studentSpeech || "").toLowerCase().trim();
  if (!clean) return false;

  const isExplicitNoDoubt =
    clean.includes("no doubt") ||
    clean.includes("zero doubt") ||
    clean.includes("koi doubt nahi") ||
    clean.includes("doubt nahi");

  // Filter out expressions containing active doubts, negations, or confusion
  const hasDoubt = clean.includes("doubt") && !isExplicitNoDoubt;

  const hasNegativeMarker =
    (clean.includes("nahi") && !isExplicitNoDoubt) ||
    clean.includes("not clear") ||
    clean.includes("didn't understand") ||
    clean.includes("did not understand") ||
    clean.includes("confusion") ||
    clean.includes("phir se") ||
    clean.includes("repeat");

  // Guard against contrastive pivot markers (e.g. "lekin", "par", "but", "however")
  const hasContrastiveMarker =
    /\b(lekin|par|parantu|kintu|magar|but|however|though|except)\b/i.test(clean);

  // Guard against interrogative inquiry tokens (e.g. "kaise", "kyun", "how", "why")
  const hasQuestionMarker =
    clean.includes("?") ||
    /\b(kaise|kyun|kyu|kahan|kidhar|kab|how|why|where|when|what if)\b/i.test(clean);

  if (hasDoubt || hasNegativeMarker || hasContrastiveMarker || hasQuestionMarker) {
    return false;
  }

  // Progression & continuation commands (e.g. "theek hai aage badho", "continue", "next topic")
  const hasProgressionCommand =
    /\b(aage badho|aage badhein|aage chalo|continue|next topic|next part|next question|move on)\b/i.test(clean);

  // Conversational acknowledgments & affirmations (e.g. "ok", "okay", "ji ma'am", "theek hai")
  const hasConversationalAffirmation =
    /\b(ok|okay|theek hai|thik hai|sahi hai|ji maam|ji ma'am|ji mam|haanji|hanji)\b/i.test(clean);

  return (
    isExplicitNoDoubt ||
    hasProgressionCommand ||
    hasConversationalAffirmation ||
    clean.includes("crystal clear") ||
    clean.includes("makkhan clear") ||
    clean.includes("clear hai") ||
    clean.includes("samajh gaya") ||
    clean.includes("samajh aa gaya") ||
    clean.includes("samajh gayi") ||
    clean.includes("samajh aaya") ||
    clean.includes("all clear") ||
    clean.includes("yes maam") ||
    clean.includes("haan maam") ||
    clean.includes("ha maam") ||
    clean.includes("understood") ||
    clean.includes("got it") ||
    clean === "haan" ||
    clean === "yes" ||
    clean === "ha" ||
    clean === "ji"
  );
}

/**
 * Resets doubt tracker for a topic or session.
 */
export function resetDoubtState(topicIndex?: number): void {
  if (typeof topicIndex === "number") {
    doubtRegistry.delete(topicIndex);
  } else {
    doubtRegistry.clear();
  }
}
