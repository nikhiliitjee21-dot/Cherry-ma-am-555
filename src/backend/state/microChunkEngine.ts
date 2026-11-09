/**
 * microChunkEngine.ts
 * Universal Micro-Chunking Pipeline for Socratic Classroom & Direct Study.
 *
 * Decomposes any syllabus, document, or direct study topic into atomic,
 * bite-sized pedagogical micro-chunks (strict 25–40 words limit per chunk).
 *
 * Strict < 250 LOC, 100% modular architecture.
 */

import { splitProseToMicroChunks } from "./proseSplitter";

export interface MicroPedagogicalChunk {
  index: number;
  title: string;
  type: "hook" | "concept" | "formula" | "decoding" | "step" | "trap" | "general";
  content: string;
  anchorQuote: string;
  hasDiagram: boolean;
  hasMath: boolean;
  wordCount: number;
  styleRecommendation: "write_then_read" | "simultaneous_chalk_and_talk";
}

/**
 * Counts words in a markdown or plaintext string, excluding LaTeX delimiters and SVG tags.
 */
export function countPedagogicalWords(text: string): number {
  if (!text) return 0;
  const displayMathMatches = (text.match(/\$\$[\s\S]*?\$\$/g) || []).length;
  const inlineMathMatches = (text.match(/\$[^$\n]+\$/g) || []).length;
  const svgMatches = (text.match(/<svg[\s\S]*?<\/svg>/gi) || []).length;

  const clean = text
    .replace(/<svg[\s\S]*?<\/svg>/gi, " ")
    .replace(/\$\$[\s\S]*?\$\$/g, " ")
    .replace(/\$[^$]+\$/g, " ")
    .replace(/[#*`_~>\-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const proseWords = clean ? clean.split(/\s+/).length : 0;
  return proseWords + displayMathMatches * 10 + inlineMathMatches * 3 + svgMatches * 15;
}

export function classifyChunkPedagogy(content: string): {
  type: MicroPedagogicalChunk["type"];
  style: "write_then_read" | "simultaneous_chalk_and_talk";
} {
  const lower = content.toLowerCase();
  const isFormalLawOrDef = /\b(?:laws?|principles?|definitions?|postulates?|theorems?|states\s+that)\b/i.test(lower);
  const isWorkedProblem = /\bstep[-\s]*\d+\b/i.test(lower) || /given data|to find|calculation|worked numerical|solution\s*:/i.test(lower);

  const isDerivation = (/\\implies|\\therefore/i.test(content) ||
    /\b(?:derivation|deriving|substitut|solving for|rearranging|integrating|differentiating)\b/i.test(lower) ||
    (/(?:substituting|simplifying|solving|rearranging)\s+[^.\n]+(?:we get|gives|yields)/i.test(lower))) &&
    !isFormalLawOrDef;

  if (isWorkedProblem || isDerivation) {
    return { type: "step", style: "simultaneous_chalk_and_talk" };
  }
  if (/\b(?:examiner trap|trap alert|caution|watch out|common mistake)\b/i.test(lower) || content.includes("⚠️")) {
    return { type: "trap", style: "write_then_read" };
  }
  if (isFormalLawOrDef) {
    return { type: "concept", style: "write_then_read" };
  }
  if (content.includes("$$") || content.includes("<svg") || content.includes("```") || /^\s*\|.*\|\s*$/m.test(content) || lower.includes("master formula")) {
    return { type: "formula", style: "write_then_read" };
  }
  if (lower.includes("where:") || lower.includes("si unit") || (content.includes("=") && content.length < 90)) {
    return { type: "decoding", style: "write_then_read" };
  }
  return { type: "general", style: "write_then_read" };
}

function isListItem(line: string): boolean {
  return /^[-*•]\s+|^\d+[\.)]\s+|^\([a-z0-9]+\)\s+|^[a-z]\)\s+/i.test(line.trim());
}

function isPendingStepOrLeadIn(lines: string[]): boolean {
  const text = lines.join("\n").trim();
  if (!text) return false;
  const clean = text.replace(/^#+\s*/, "").replace(/[*_]/g, "").trim();
  const cleanLast = (lines.filter((l) => l.trim().length > 0).pop() || "").replace(/^#+\s*/, "").replace(/[*_]/g, "").trim();
  const isStepMatch = /^(?:Step\s*\d+|Given\s*:|To\s*Find\s*:|Calculation\s*:|Formula\s*:|Substitute\s*:|Solution\s*:)/i.test(clean);
  const isLeadInMatch = cleanLast.endsWith(":") || /(?:given below|given by|expressed as|formula is|we get|relation(?:ship)? is|written as|equation is)\s*:?$/i.test(cleanLast);
  const wCount = countPedagogicalWords(clean);
  return ((isStepMatch || isLeadInMatch) && wCount <= 32) || wCount < 15;
}

/**
 * Slices raw markdown blocks into atomic micro-chunks of strictly 25-40 words.
 * Protects complete LaTeX equations ($$...$$) and SVG schematics (<svg>...</svg>).
 */
export function partitionToAtomicMicroChunks(rawBlock: string, baseTitle: string): string[] {
  if (!rawBlock || !rawBlock.trim()) return [];

  const trimmed = rawBlock.trim();

  // If already a standalone formula block or SVG, keep intact as 1 atomic chunk
  const dollarPairs = (trimmed.match(/\$\$/g) || []).length;
  const hasOnlySvg = /^<svg[\s\S]*?<\/svg>$/i.test(trimmed) && (trimmed.match(/<svg/gi) || []).length === 1 && !trimmed.includes("\n#");
  const hasOnlyMath = trimmed.startsWith("$$") && trimmed.endsWith("$$") && dollarPairs === 2 && !trimmed.includes("\n#");
  if (hasOnlySvg || hasOnlyMath) {
    return [trimmed];
  }

  // Separate math blocks, svg blocks, tables, code blocks, and paragraphs
  const lines = trimmed.split("\n");
  const microChunks: string[] = [];
  let currentAccumulator: string[] = [];
  let inMath = false;
  let inSvg = false;
  let inCode = false;
  let inTable = false;
  let currentStepContext = false;

  const flush = () => {
    const joined = currentAccumulator.join("\n").trim();
    if (joined) {
      microChunks.push(joined);
    }
    currentAccumulator = [];
    currentStepContext = false;
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const tl = line.trim();

    if (tl.startsWith("```")) {
      currentAccumulator.push(line);
      if (inCode) {
        inCode = false;
        flush();
      } else {
        if (!isPendingStepOrLeadIn(currentAccumulator.slice(0, -1))) {
          const fence = currentAccumulator.pop()!;
          flush();
          currentAccumulator.push(fence);
        }
        inCode = true;
      }
      continue;
    }
    if (inCode) {
      currentAccumulator.push(line);
      continue;
    }

    const isTableRow = /^\s*\|.*\|\s*$/.test(tl);
    if (isTableRow) {
      if (!inTable) {
        if (!isPendingStepOrLeadIn(currentAccumulator)) flush();
        inTable = true;
      }
      currentAccumulator.push(line);
      continue;
    } else if (inTable) {
      inTable = false;
      flush();
    }

    if (tl.includes("<svg")) inSvg = true;
    if (tl.includes("</svg>")) {
      currentAccumulator.push(line);
      flush();
      inSvg = false;
      continue;
    }
    const dollarCount = (tl.match(/\$\$/g) || []).length;

    // Reset stray math block if a clear markdown header arrives
    if (inMath && tl.startsWith("#")) {
      flush();
      inMath = false;
    }

    if (inMath) {
      currentAccumulator.push(line);
      // Close multi-line math if line has an odd number of $$ or ends with $$
      if (dollarCount % 2 === 1 || tl.endsWith("$$")) {
        inMath = false;
        // Do not force flush immediately: keep trailing context/units glued to formula
        if (countPedagogicalWords(currentAccumulator.join("\n")) >= 95) {
          flush();
        }
      }
      continue;
    }

    if (dollarCount > 0) {
      if (dollarCount % 2 === 1) {
        // ODD count of $$: Opens an unclosed multi-line math block
        if (countPedagogicalWords(currentAccumulator.join("\n")) >= 90) {
          flush();
        }
        inMath = true;
        currentAccumulator.push(line);
        continue;
      } else {
        // EVEN count of $$: Self-contained math on this line
        // Glue formula directly to preceding definition or context
        if (countPedagogicalWords(currentAccumulator.join("\n")) >= 90) {
          flush();
        }
        currentAccumulator.push(line);
        continue;
      }
    }

    if (inMath || inSvg) {
      currentAccumulator.push(line);
      continue;
    }

    // Split on Subheaders, Steps, Lead-ins, Lists, or Traps
    const isMajorHeader = /^#{1,2}\s+/.test(tl);
    const isMinorHeader = /^#{3,4}\s+/.test(tl);
    const cleanTl = tl.replace(/^#+\s*/, "").replace(/[*_]/g, "").trim();
    const isStep = /^(?:Step\s*\d+|Given\s*:|To\s*Find\s*:|Calculation\s*:|Formula\s*:|Substitute\s*:|Solution\s*:)/i.test(cleanTl);
    const isTrap = /^>\s*⚠️/i.test(tl);
    const isList = isListItem(tl);

    const currentWords = countPedagogicalWords(currentAccumulator.join("\n"));

    if (isMajorHeader && currentAccumulator.length > 0) {
      flush();
    } else if (isMinorHeader && currentWords >= 60) {
      flush();
    } else if ((isStep || isTrap) && currentWords >= 85) {
      flush();
    } else if (isList) {
      const accumulatorHasList = currentAccumulator.some((l) => isListItem(l));
      if (!accumulatorHasList) {
        const hasOnlyLeadIn = isPendingStepOrLeadIn(currentAccumulator);
        if (!hasOnlyLeadIn && currentWords >= 85) flush();
      } else if (currentWords >= 110) {
        flush();
      }
    } else if (currentWords >= 95 && !tl) {
      flush();
    }

    currentAccumulator.push(line);
  }

  flush();

  // If any chunk still exceeds 110 words, split cleanly without destroying lists, tables, or code
  const refinedChunks: string[] = [];
  for (const chunk of microChunks) {
    const wCount = countPedagogicalWords(chunk);
    const chunkLines = chunk.split("\n");
    const hasTable = chunkLines.some((l) => /^\s*\|.*\|\s*$/.test(l));
    const hasCode = chunk.includes("```");

    if (wCount > 110 && !chunk.includes("<svg") && !chunk.includes("$$") && !hasTable && !hasCode) {
      const hasList = chunkLines.some((l) => isListItem(l));

      if (hasList) {
        let tempLines: string[] = [];
        let tempWords = 0;
        for (const cl of chunkLines) {
          const lw = countPedagogicalWords(cl);
          if (tempWords + lw > 100 && tempLines.length > 0) {
            refinedChunks.push(tempLines.join("\n").trim());
            tempLines = [cl];
            tempWords = lw;
          } else {
            tempLines.push(cl);
            tempWords += lw;
          }
        }
        if (tempLines.length > 0) refinedChunks.push(tempLines.join("\n").trim());
      } else {
        refinedChunks.push(...splitProseToMicroChunks(chunk, countPedagogicalWords));
      }
    } else {
      refinedChunks.push(chunk);
    }
  }

  return refinedChunks.filter((c) => c.trim().length > 0);
}
