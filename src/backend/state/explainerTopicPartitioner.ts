/**
 * explainerTopicPartitioner.ts
 * Clean markdown topic slicer and source-of-truth partitioner for Explainer Mode.
 * Unifies topic partitioning with mode-aware markdownSlicer to guarantee
 * that Socratic diagnostic units (Find My Mistake, Doubt Solver, Socratic problem)
 * remain cohesive and never fracture into spoiler sub-topics.
 *
 * Strict < 100 LOC, 100% modular.
 */

export { sliceMarkdownToTopics, generateSourceContentBlock } from "./markdownSlicer";

/**
 * Builds the comprehensive verbatim source of truth for all sequential parts
 * to anchor Gemini Live directly to the uploaded syllabus segment.
 */
export function buildTopicsVerbatimSourceOfTruth(topicsList: string[]): string {
  const totalTopics = topicsList.length;
  let sourceOfTruth =
    "\n\n==================================================\n" +
    "[MANDATORY AND ABSOLUTE SOURCE OF TRUTH BY PART (SEGMENT)]:\n" +
    "Below is the complete verbatim text of the uploaded document partitioned into sequential parts.\n" +
    `You are teaching a multi-part lesson. On whichever Part X you are currently on (from Part 1 to Part ${totalTopics}), you MUST look up its matching block below and write its key definitions, equations, and bullet points on the whiteboard in Phase 2 ('concept').\n` +
    "Keep the blackboard notes concise and clear. Do not copy long, wordy paragraphs verbatim; write the most essential, high-value formulas and definitions so the board remains readable and interactive.\n\n";

  topicsList.forEach((t, i) => {
    sourceOfTruth += `=== VERBATIM SOURCE OF TRUTH FOR PART ${i + 1} ===\n${t.trim()}\n=== END OF VERBATIM SOURCE OF TRUTH FOR PART ${i + 1} ===\n\n`;
  });
  sourceOfTruth += "==================================================\n";

  return sourceOfTruth;
}
