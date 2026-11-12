import { sanitizeRawBoardData } from "../../utils/boardFilter";
import { stripPredictionPollsFromText } from "./socraticChunkEngine";

/**
 * Splits extracted syllabus or document Markdown into distinct pedagogical topic blocks.
 */
export function sliceMarkdownToTopics(markdown: string, mode?: string): string[] {
  if (!markdown || !markdown.trim()) return [];

  const isMistakeDoc =
    mode === "mistake" ||
    /\[DOC_TYPE:\s*mistake\]/i.test(markdown) ||
    /(^|\n)#+\s*(Diagnostic\s*(Mistake|Breakdown)|Identified\s*Mistakes?|Student\s*Attempt)/i.test(markdown) ||
    /Identified Mistakes/i.test(markdown);

  const isDoubtDoc =
    mode === "doubt" ||
    /\[DOC_TYPE:\s*doubt\]/i.test(markdown) ||
    /(^|\n)#+\s*Doubt\s*:/i.test(markdown) ||
    /(^|\n)##\s*❓\s*Question/i.test(markdown);

  const isPYQDoc =
    mode === "pyq" ||
    /\[DOC_TYPE:\s*question_paper\]/i.test(markdown) ||
    /(^|\n)#+\s*(?:10-Year\s*PYQ|Question\s*Paper|Board\s*Exam)/i.test(markdown);

  const isSingleProblemDoc = isMistakeDoc || isDoubtDoc || mode === "socratic";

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

  const cleanedMarkdown = stripPredictionPollsFromText(cleanedLines.join("\n").trim());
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

  const questionMatches = isPYQDoc
    ? (cleanedMarkdown.match(/^#+\s*(?:Question\s*\d+|Q\d+\.?|Problem\s*\d+)/gmi) || [])
    : [];

  if (isPYQDoc && questionMatches.length >= 2) {
    const splitRegex = /(?=^#+\s*(?:Question\s*\d+|Q\d+\.?|Problem\s*\d+)\b)/gmi;
    rawBlocks = cleanedMarkdown.split(splitRegex);
  } else if (level1Count >= 2) {
    // Split cleanly on Level 1 headers (# ) so all sub-sections (##, ###), formulas, and diagrams remain intact
    const splitRegex = /(?=^#\s+[^#\n]+)/gm;
    rawBlocks = cleanedMarkdown.split(splitRegex);
  } else if (!isSingleProblemDoc && level2Count >= 2 && level1Count <= 1) {
    // If only one or zero Level 1 header, split on Level 2 headers (## )
    const splitRegex = /(?=^##\s+[^#\n]+)/gm;
    rawBlocks = cleanedMarkdown.split(splitRegex);
  } else if (!isSingleProblemDoc && (cleanedMarkdown.match(/^[(\[]?[a-z][)\]]\s+[A-Za-z*]+/gm) || []).length >= 2) {
    // Detect labeled sub-topics like (a) Angular Position, (b) Angular Displacement
    const splitRegex = /(?=^[(\[]?[a-z][)\]]\s+[A-Za-z*]+)/gm;
    rawBlocks = cleanedMarkdown.split(splitRegex);
  } else if (!isSingleProblemDoc && (cleanedMarkdown.match(/^###\s+[^#\n]+/gm) || []).length >= 2) {
    // Detect Level 3 section headers
    const splitRegex = /(?=^###\s+[^#\n]+)/gm;
    rawBlocks = cleanedMarkdown.split(splitRegex);
  } else if (
    !isSingleProblemDoc &&
    (cleanedMarkdown.match(/^(?:Rule\s*\d+|Step\s*\d+|Case\s*\d+|\(?\d+\)?\.?\s+[A-Z*]+|\([ivx]+\)\s+[A-Za-z*]+)/gmi) || []).length >= 2
  ) {
    // Detect numbered rules, steps, cases or Roman numerals (e.g., Rule 1, Step 2, (i), (ii))
    const splitRegex = /(?=^(?:Rule\s*\d+|Step\s*\d+|Case\s*\d+|\(?\d+\)?\.?\s+[A-Z*]+|\([ivx]+\)\s+[A-Za-z*]+)\b)/gmi;
    rawBlocks = cleanedMarkdown.split(splitRegex);
  } else if (isSingleProblemDoc) {
    // Keep unified diagnostic/doubt report intact without fracturing question and solution
    rawBlocks = [cleanedMarkdown];
  } else {
    // Single topic or camera notes without standard markdown headings:
    // Partition substantial text (>= 600 chars) into 2-3 digestible chunks by paragraphs
    const paragraphs = cleanedMarkdown.split(/\n\s*\n+/);
    if (paragraphs.length >= 3 && cleanedMarkdown.length >= 600) {
      const grouped: string[] = [];
      let temp = "";
      for (const p of paragraphs) {
        if (temp && (temp + "\n\n" + p).length > 450) {
          grouped.push(temp.trim());
          temp = p;
        } else {
          temp = temp ? temp + "\n\n" + p : p;
        }
      }
      if (temp.trim()) grouped.push(temp.trim());
      rawBlocks = grouped.length >= 2 ? grouped : [cleanedMarkdown];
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
 * Formats a given topic markdown chunk into a sanitized source blackboard presentation block.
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
