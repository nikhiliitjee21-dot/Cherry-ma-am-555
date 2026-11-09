/**
 * explainerTopicPartitioner.ts
 * Clean markdown topic slicer and source-of-truth partitioner for Explainer Mode.
 * Faithfully cloned from Test-ai-tutor- reference architecture.
 *
 * Strict < 140 LOC, 100% modular.
 */
import { sanitizeRawBoardData } from "../../utils/boardFilter";

/**
 * Slices uploaded document markdown into cohesive topic segments based on
 * Level 1 (#) or Level 2 (##) headings, or paragraph boundaries.
 */
export function sliceMarkdownToTopics(markdown: string, _mode?: string): string[] {
  if (!markdown || !markdown.trim()) return [];

  // Filter out top-level metadata lines like # Chapter:, ## Subject:, or [DOC_TYPE: ...]
  const lines = markdown.split("\n");
  const cleanedLines: string[] = [];

  for (const line of lines) {
    const trimmed = line.trim();
    if (
      /^#+\s*(Chapter|Title|Subject)\s*:/i.test(trimmed) ||
      /^\[DOC_TYPE:[^\]]*\]/i.test(trimmed)
    ) {
      continue;
    }
    cleanedLines.push(line);
  }

  const cleanedMarkdown = cleanedLines.join("\n").trim();
  if (!cleanedMarkdown) {
    return [markdown.trim()];
  }

  // Count Level 1 headers (# ) that represent actual topics
  const level1Matches = cleanedMarkdown.match(/^#\s+[^#\n]+/gm) || [];
  const level1Count = level1Matches.length;
  // Count Level 2 headers (## ) that represent topics or subtopics
  const level2Matches = cleanedMarkdown.match(/^##\s+[^#\n]+/gm) || [];
  const level2Count = level2Matches.length;

  let rawBlocks: string[] = [];

  if (level1Count >= 2) {
    // Split cleanly on Level 1 headers (# ) so sub-sections remain intact
    const splitRegex = /(?=^#\s+[^#\n]+)/gm;
    rawBlocks = cleanedMarkdown.split(splitRegex);
  } else if (level2Count >= 2 && level1Count <= 1) {
    // If only one or zero Level 1 header, split on Level 2 headers (## )
    const splitRegex = /(?=^##\s+[^#\n]+)/gm;
    rawBlocks = cleanedMarkdown.split(splitRegex);
  } else {
    // Single topic or notes without standard markdown headings
    const paragraphs = cleanedMarkdown.split(/\n\s*\n+/);
    if (paragraphs.length >= 4) {
      const grouped: string[] = [];
      let temp = "";
      for (const p of paragraphs) {
        if (temp && (temp + "\n\n" + p).length > 600) {
          grouped.push(temp.trim());
          temp = p;
        } else {
          temp = temp ? temp + "\n\n" + p : p;
        }
      }
      if (temp.trim()) grouped.push(temp.trim());
      rawBlocks = grouped;
    } else {
      rawBlocks = [cleanedMarkdown];
    }
  }

  // Sanitize blocks: merge any stub/empty blocks with the following block
  const validTopics: string[] = [];
  let pendingHeader = "";

  for (const block of rawBlocks) {
    const trimmed = block.trim();
    if (!trimmed) continue;

    const contentWithoutHeader = trimmed.replace(/^#+\s*[^\n]+\n?/, "").trim();
    if (contentWithoutHeader.length < 20 && rawBlocks.length > 1) {
      pendingHeader = pendingHeader ? pendingHeader + "\n\n" + trimmed : trimmed;
    } else {
      const combined = pendingHeader ? pendingHeader + "\n\n" + trimmed : trimmed;
      pendingHeader = "";
      validTopics.push(combined);
    }
  }

  if (pendingHeader && validTopics.length > 0) {
    validTopics[validTopics.length - 1] += "\n\n" + pendingHeader;
  } else if (pendingHeader) {
    validTopics.push(pendingHeader);
  }

  return validTopics.length > 0 ? validTopics : [markdown.trim()];
}

/**
 * Builds formatted chalkboard block starting with # [Topic Title] at top.
 */
export function generateSourceContentBlock(topicMarkdown: string, topicIndex: number): string {
  if (!topicMarkdown || !topicMarkdown.trim()) return "";

  const lines = topicMarkdown.split("\n");
  let mainTitle = "";
  const bodyLines: string[] = [];

  for (const line of lines) {
    if (!mainTitle && line.trim().startsWith("#")) {
      mainTitle = line.trim();
    } else {
      bodyLines.push(line);
    }
  }

  if (!mainTitle) {
    mainTitle = `# TOPIC PART ${topicIndex + 1}`;
  }

  const cleanBody = bodyLines.join("\n").trim();
  const rawResult = !cleanBody ? `${mainTitle}\n\n${topicMarkdown.trim()}` : `${mainTitle}\n\n${cleanBody}`;
  return sanitizeRawBoardData(rawResult);
}

/**
 * Builds the comprehensive verbatim source of truth for all sequential parts
 * to anchor Gemini Live directly to the uploaded syllabus segment.
 */
export function buildTopicsVerbatimSourceOfTruth(topicsList: string[]): string {
  const totalTopics = topicsList.length;
  let sourceOfTruth = "\n\n==================================================\n" +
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
