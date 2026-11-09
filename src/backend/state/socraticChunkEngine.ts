/**
 * socraticChunkEngine.ts
 * Decomposes any uploaded syllabus document, textbook page, or notes
 * into an ordered sequence of granular Socratic Chunks.
 *
 * Strict < 240 LOC, 100% modular architecture.
 */

import { sanitizeRawBoardData } from "../../utils/boardFilter";
import { formatSocraticChalkboardChunk } from "./socraticBoardFormatter";
import { partitionToAtomicMicroChunks, classifyChunkPedagogy, countPedagogicalWords } from "./microChunkEngine";
import { consolidateOrphanMicroChunks } from "./chunkConsolidator";
import { resolveSocraticChunkTitle } from "./chunkTitleClassifier";

export interface SocraticChunk {
  index: number;
  title: string;
  content: string;
  anchorQuote: string;
  hasDiagram: boolean;
  hasMath: boolean;
  rawText: string;
  choreographyStyle?: "write_then_read" | "simultaneous_chalk_and_talk";
}

/**
 * Strips out artificial prediction polls and poll options from explainer notes.
 */
export function stripPredictionPollsFromText(text: string): string {
  if (!text) return "";
  return text
    .replace(/###\s*❓\s*(?:PREDICTION\s*POLL|Prediction\s*Poll|Socratic\s*Doubt\s*Poll)[\s\S]*?(?=\n#{1,3}\s|\n\([a-z]\)|\n\d+\.|$)/gi, "")
    .replace(/(?:^|\n)\s*-\s*\[(?:[A-D])\]\s*[^\n]+/g, "")
    .trim();
}

/**
 * Extracts a concise verbatim quote (1-2 sentences) from the chunk content.
 */
function extractAnchorQuote(text: string): string {
  const clean = text
    .replace(/^#+\s*[^\n]+\n?/gm, "")
    .replace(/<svg[\s\S]*?<\/svg>/gi, "")
    .trim();

  if (!clean) return "";

  // Look for a formal definition or first substantive sentence
  const sentenceMatch = clean.match(/([^.?!:\n]+(?:[.?!]|$))/);
  if (sentenceMatch && sentenceMatch[1] && sentenceMatch[1].trim().length > 15) {
    return sentenceMatch[1].trim();
  }

  const lines = clean.split("\n").map((l) => l.trim()).filter(Boolean);
  return lines[0] ? lines[0].slice(0, 140).trim() : "";
}

/**
 * Decomposes raw document markdown into sequential, fine-grained Socratic chunks.
 * Preserves the exact chronological order of the uploaded document.
 * Protects LaTeX math blocks ($$...$$) and SVG diagrams (<svg>...</svg>) from being split.
 */
export function extractSocraticDocumentChunks(
  markdown: string,
  docMode?: string,
  subject?: string
): SocraticChunk[] {
  if (!markdown || !markdown.trim()) return [];

  const sanitized = stripPredictionPollsFromText(markdown);
  const rawLines = sanitized.split("\n");

  // Filter top metadata lines like # Chapter:, ## Subject:
  const contentLines: string[] = [];
  let mainChapterTitle = "";

  const firstNonEmptyIdx = rawLines.findIndex((l) => l.trim().length > 0);
  const firstNonEmpty = firstNonEmptyIdx !== -1 ? rawLines[firstNonEmptyIdx].trim() : "";
  const hasSubsequentTopics = rawLines.slice(firstNonEmptyIdx + 1).some((l) => /^##\s+/.test(l.trim()));

  for (let idx = 0; idx < rawLines.length; idx++) {
    const line = rawLines[idx];
    const trimmed = line.trim();
    if (/^#+\s*(?:Chapter|Title|Subject)\s*:/i.test(trimmed) || /^\[DOC_TYPE:[^\]]*\]/i.test(trimmed)) {
      if (!mainChapterTitle && /^#+\s*(?:Chapter|Title)\s*:\s*(.+)$/i.test(trimmed)) {
        const m = trimmed.match(/^#+\s*(?:Chapter|Title)\s*:\s*(.+)$/i);
        if (m && m[1]) mainChapterTitle = m[1].replace(/[*_#]/g, "").trim();
      }
      continue;
    }
    if (idx === firstNonEmptyIdx && /^#\s+[^#\n]+$/.test(firstNonEmpty) && hasSubsequentTopics) {
      if (!mainChapterTitle) {
        mainChapterTitle = firstNonEmpty.replace(/^#+\s*/, "").replace(/[*_]/g, "").trim();
      }
      continue;
    }
    contentLines.push(line);
  }

  if (contentLines.length === 0) return [];

  // Block-aware accumulator: guarantees no $$ or <svg> is split mid-block
  const rawBlocks: string[] = [];
  let currentBlockLines: string[] = [];
  let inMathBlock = false;
  let inSvgBlock = false;
  let inCodeBlock = false;

  const flushCurrentBlock = () => {
    const joined = currentBlockLines.join("\n").trim();
    if (joined.length > 0) {
      rawBlocks.push(joined);
    }
    currentBlockLines = [];
  };

  const isMicroBoundary = (
    line: string,
    currentBlockLines: string[],
    totalBlockLen: number
  ): boolean => {
    const trimmed = line.trim();
    if (!trimmed) return totalBlockLen >= 400;
    if (/^#{1,4}\s+[^\n]+/.test(trimmed)) return true;
    if (/^(?:Worked\s+Example|Numerical\s+Problem|Problem\s*:|Definition\s*:|Key\s+Concepts?\s*:|Summary\s*:|Theorem\s*:|Law\s*:)/i.test(trimmed)) return true;
    if (/^>\s*(?:⚠️|💡|Note|Warning|Tip|Caution|\*\*)/i.test(trimmed)) return true;

    const cleanStep = trimmed.replace(/^#+\s*/, "").replace(/[*_]/g, "").trim();
    const isToFind = /^To\s*Find\s*:/i.test(cleanStep);
    const hasGiven = currentBlockLines.some((l) => /Given\s*:/i.test(l));

    // Do NOT split 'To Find:' away from 'Given:'. Keep Problem Setup together.
    if (isToFind && (hasGiven || totalBlockLen < 300)) return false;

    // Do NOT split short formula lead-in labels away from their equation
    const isFormulaLabel = /^(?:Formula\s*:|Equation\s*:|Key\s+Formula\s*:|Relation\s*:)/i.test(cleanStep);
    if (isFormulaLabel && totalBlockLen < 250) return false;

    if (/^(?:Step\s*\d+|Given\s*:|To\s*Find\s*:|Calculation\s*:)/i.test(cleanStep) && currentBlockLines.length > 0) {
      if (totalBlockLen < 150) return false;
      return true;
    }

    // Equations/SVGs remain glued to preceding lead-ins unless already extensive (>= 450 chars)
    if (totalBlockLen >= 450 && (trimmed.startsWith("$$") || trimmed.startsWith("<svg"))) return true;

    // Preserve compact rule-sets and numbered lists unless extensive (>= 800 chars)
    const isListItem = /^(?:[-*•]|\d+[\.)]|\([a-zA-Z0-9]+\)|[a-zA-Z][\.)])\s+/.test(trimmed);
    if (totalBlockLen >= 800 && isListItem) return true;

    return false;
  };

  for (let i = 0; i < contentLines.length; i++) {
    const line = contentLines[i];
    const trimmed = line.trim();

    // Track math, svg, and code block states
    if (trimmed.startsWith("```")) inCodeBlock = !inCodeBlock;
    if (trimmed.includes("<svg")) inSvgBlock = true;
    if (trimmed.includes("</svg>")) inSvgBlock = false;

    const dollarCount = (trimmed.match(/\$\$/g) || []).length;
    if (inMathBlock && trimmed.startsWith("#")) inMathBlock = false;
    if (dollarCount % 2 === 1) {
      inMathBlock = !inMathBlock;
    } else if (inMathBlock && trimmed.endsWith("$$") && dollarCount > 0) {
      inMathBlock = false;
    }

    const isProtected = inMathBlock || inSvgBlock || inCodeBlock;
    const currentLen = currentBlockLines.reduce((acc, l) => acc + l.length + 1, 0);

    // If we hit a new boundary line and are NOT inside an equation or svg:
    if (!isProtected && isMicroBoundary(line, currentBlockLines, currentLen)) {
      const cleanStep = trimmed.replace(/^#+\s*/, "").replace(/[*_]/g, "").trim();
      const isStep = /^(?:Step\s*\d+|Given\s*:|To\s*Find\s*:|Calculation\s*:)/i.test(cleanStep);
      // Don't split if current block only has an isolated title header (e.g. # Chapter 1)
      const currentText = currentBlockLines.join("\n").trim();
      const isOnlyHeader =
        currentText.startsWith("#") && !isStep && currentText.split("\n").length <= 2 && currentText.length < 80;

      const isNewHeader = trimmed.startsWith("#");
      if (!isOnlyHeader && (currentText.length >= 80 || (isNewHeader && currentText.length > 0))) {
        flushCurrentBlock();
      }
    }

    currentBlockLines.push(line);
  }

  flushCurrentBlock();

  // If no clear subheadings, split by double newlines into balanced micro-chunks
  let rawFinalBlocks = rawBlocks;
  if (rawFinalBlocks.length <= 1) {
    const text = contentLines.join("\n").trim();
    const paragraphs = text.split(/\n\s*\n+/).map((p) => p.trim()).filter(Boolean);
    if (paragraphs.length >= 2) {
      rawFinalBlocks = paragraphs;
    }
  }

  // Micro-Chunk Partitioning: strictly enforces bite-sized (25–40 word) chunks
  const atomicBlocks: string[] = [];
  for (const block of rawFinalBlocks) {
    const parts = partitionToAtomicMicroChunks(block, mainChapterTitle || "Lesson");
    atomicBlocks.push(...parts);
  }

  const consolidatedBlocks = consolidateOrphanMicroChunks(atomicBlocks);

  const chunks: SocraticChunk[] = [];
  let chunkIdx = 0;
  let activeSectionTitle = mainChapterTitle ? mainChapterTitle.replace(/^#+\s*/, "").replace(/[*_$]/g, "").trim() : "";

  for (const block of consolidatedBlocks) {
    if (!block || block.trim().length < 5) continue;

    const titleResult = resolveSocraticChunkTitle({
      block,
      chunkIndex: chunkIdx,
      activeSectionTitle,
      mainChapterTitle,
    });
    const title = titleResult.title;
    activeSectionTitle = titleResult.newActiveSectionTitle;

    const hasDiagram = /<svg[\s\S]*?<\/svg>/i.test(block);
    const hasMath = /\$\$[\s\S]*?\$\$|\$[^$]+\$|\\begin\{|\\ce\{/i.test(block);
    const anchorQuote = extractAnchorQuote(block);
    const pedagogy = classifyChunkPedagogy(block);

    const formattedBlock = formatSocraticChalkboardChunk({
      title,
      rawBlock: block,
      chunkIndex: chunkIdx,
      totalChunks: atomicBlocks.length,
      docMode,
      mainChapterTitle: chunkIdx === 0 ? mainChapterTitle : undefined,
      subject,
    });

    chunks.push({
      index: chunkIdx,
      title,
      content: sanitizeRawBoardData(formattedBlock),
      anchorQuote,
      hasDiagram,
      hasMath,
      rawText: block,
      choreographyStyle: pedagogy.style,
    });

    chunkIdx++;
  }

  return chunks;
}
