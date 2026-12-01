/**
 * retrievalPracticeEngine.ts
 * Manages Phase 5 Active Retrieval Practice, Turn 1/2 handshakes,
 * and End-of-Syllabus Graduation vs moveToNextTopic routing.
 *
 * Strict < 100 LOC, 100% modular.
 */

export type RecallClassification = "full" | "partial" | "forgot";

/**
 * Classifies student's flashcard response during Phase 5 Turn 2.
 */
export function classifyRetrievalRecall(
  studentResponse: string,
  keyTerms: string[] = []
): RecallClassification {
  if (!studentResponse || !studentResponse.trim()) {
    return "forgot";
  }

  const clean = studentResponse.toLowerCase().trim();

  // Explicit forgot phrases
  if (
    clean.includes("nahi pata") ||
    clean.includes("bhool gaya") ||
    clean.includes("yaad nahi") ||
    clean.includes("no idea") ||
    clean.includes("pata nahi")
  ) {
    return "forgot";
  }

  // Conversational affirmations (e.g. "ok", "okay", "theek hai", "ji ma'am", "yes")
  // are conversational handoffs rather than failed memory recall!
  const isConversationalAffirm =
    /^(ok|okay|theek hai|thik hai|ji|ji maam|ji ma'am|ji mam|haan|yes|ha|done|understood|got it|all clear|crystal clear)$/i.test(clean);
  if (isConversationalAffirm) {
    return "full";
  }

  // Count key academic terms present in the response
  if (keyTerms.length > 0) {
    const matchedCount = keyTerms.filter((term) => clean.includes(term.toLowerCase())).length;
    const matchRatio = matchedCount / keyTerms.length;

    if (matchRatio >= 0.7 || clean.length > 35) {
      return "full";
    }
    if (matchRatio > 0 || clean.length >= 10) {
      return "partial";
    }
    return "forgot";
  }

  // Fallback heuristics based on sentence depth
  if (clean.length > 25) {
    return "full";
  }
  if (clean.length >= 8) {
    return "partial";
  }
  return "forgot";
}

/**
 * Generates appropriate teacher validation response based on recall case.
 */
export function getRetrievalFeedback(
  recall: RecallClassification,
  fallbackFormula?: string
): string {
  if (recall === "full") {
    return "Perfect recall beta! Pure 100% mastery!";
  }
  if (recall === "partial") {
    return `Bilkul sahi track pe ho beta! Bas thoda sa aur complete karna tha${fallbackFormula ? ` — poora formula tha ${fallbackFormula}` : ""}!`;
  }
  return `Koi baat nahi beta, main concept aur formula tha${fallbackFormula ? ` ${fallbackFormula}` : " jo humne board par dekha"}! Chalo aage badhte hain!`;
}

/**
 * Determines whether the active topic is the last topic in the syllabus.
 */
export function isFinalSyllabusTopic(
  activeTopicIndex: number,
  totalTopics: number
): boolean {
  if (totalTopics <= 0) return true;
  return activeTopicIndex >= totalTopics - 1;
}

/**
 * Formats a clean Socratic Checkpoint / Flashcard Challenge card for the blackboard.
 */
export function generatePhase5CheckpointCard(
  topicOrChunkTitle: string,
  keyRecallQuestion: string
): string {
  const cleanTitle = (topicOrChunkTitle || "Chunk").replace(/^#+\s*/, "").trim();
  return [
    `### ⚡ FLASHCARD CHECKPOINT: ${cleanTitle}`,
    `> **Challenge Question:** ${keyRecallQuestion || "Is section ka main takeaway ya formula ek line me recall karein!"}`,
    `*💡 Tip: Bol kar ya soch kar turant answer karein!*`,
  ].join("\n");
}

/**
 * Generates prompt instructions for Cherry Ma'am's Final Verdict upon syllabus graduation.
 */
export function getPhase5VerdictPrompt(
  topicTitle: string,
  isExplainer: boolean = false
): string {
  if (isExplainer) {
    return `Final chunk of document mastered! Trigger Chapter Graduation: Call classIsComplete(), synthesize the entire uploaded document's core takeaways, deliver your final mastery verdict, and congratulate the student!`;
  }
  return `Final topic of syllabus completed! Trigger Syllabus Graduation: Call classIsComplete(), celebrate complete topic mastery, and give student their final achievement verdict!`;
}
