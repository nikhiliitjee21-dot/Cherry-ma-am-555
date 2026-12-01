/**
 * socraticBoardFormatter.ts
 * Formats and enhances Socratic document chunks into clean, high-contrast,
 * master-educator chalkboard layouts.
 *
 * Adheres strictly to the 100% modular architecture and < 300 LOC cap.
 */

export interface FormatChunkParams {
  title: string;
  rawBlock: string;
  chunkIndex: number;
  totalChunks: number;
  docMode?: string;
  mainChapterTitle?: string;
  subject?: string;
}

export type SubjectArchetype = "stem" | "biology" | "humanities" | "literature" | "general";

/**
 * Detects the pedagogical archetype from text content and keywords.
 */
export function detectChunkSubjectArchetype(text: string, subjectHint?: string): SubjectArchetype {
  const combined = `${subjectHint || ""} ${text}`.toLowerCase();

  if (
    /\\(?:frac|int|sum|sqrt|cdot|partial|vec|alpha|beta|theta|omega|ce)|(?:\$\$|\$[^$]+\$)|(?:f\s*=\s*m|v\s*=\s*u|e\s*=\s*mc|\b(?:ohm|coulomb|ampere|velocity|acceleration|momentum|kinetic|potential|derivative|integral|matrix|vector|polynomial|logarithm)\b)/i.test(
      combined
    )
  ) {
    return "stem";
  }

  if (
    /\b(?:cell|tissue|organ|enzyme|photosynthesis|mitochondria|chloroplast|respiration|circulation|chromosome|dna|rna|gene|protein|bacteria|virus|neuron|synapse|hormone|blood|digestion|ecosystem|species)\b/i.test(
      combined
    )
  ) {
    return "biology";
  }

  if (
    /\b(?:constitution|parliament|democracy|revolt|treaty|revolution|dynasty|empire|colonial|gdp|inflation|fiscal|monetary|market|judiciary|amendment|liberty|sovereignty)\b/i.test(
      combined
    )
  ) {
    return "humanities";
  }

  if (
    /\b(?:poem|poet|stanza|rhyme|alliteration|metaphor|simile|protagonist|antagonist|soliloquy|narrative|sonnet|characterization|irony|symbolism|dialogue)\b/i.test(
      combined
    )
  ) {
    return "literature";
  }

  return "general";
}

/**
 * Normalizes math blocks so KaTeX receives clean standalone blocks.
 */
function normalizeMathSpacing(text: string): string {
  // Ensure $$ on its own line has empty lines around it
  return text.replace(/([^\n])\n\s*(\$\$[\s\S]*?\$\$)\s*\n([^\n])/g, "$1\n\n$2\n\n$3");
}

/**
 * Highlights examiner traps, cautions, and key caveats into structured blackboard quote callouts.
 */
function highlightExaminerTraps(lines: string[]): string[] {
  const result: string[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    // Already a blockquote or header
    if (trimmed.startsWith(">") || trimmed.startsWith("#")) {
      result.push(line);
      continue;
    }

    const trapMatch = trimmed.match(
      /^(?:⚠️\s*)?(?:(?:Important|Caution|Trap|Common\s*Mistake|Examiner\s*Trap|Watch\s*Out|Note|Remember)\s*[:\-–])\s*(.+)$/i
    );

    if (trapMatch && trapMatch[1]) {
      result.push(`> ⚠️ **Examiner Trap / Common Mistake:** ${trapMatch[1].trim()}`);
    } else {
      result.push(line);
    }
  }

  return result;
}

/**
 * Formats a raw Socratic chunk into an elegant, high-contrast chalkboard markdown block.
 */
export function formatSocraticChalkboardChunk(params: FormatChunkParams): string {
  const { title, rawBlock, chunkIndex, totalChunks, docMode, mainChapterTitle, subject } = params;

  if (!rawBlock || !rawBlock.trim()) {
    return "";
  }

  const archetype = detectChunkSubjectArchetype(rawBlock, subject);
  const hasMathInBlock = /\$\$[\s\S]*?\$\$|\$[^$]+\$|\\begin\{|\\ce\{/i.test(rawBlock);

  // Strip LaTeX and formula syntax from titles to prevent KaTeX clashes inside H1 markdown
  let cleanTitle = title
    .replace(/^#+\s*/, "")
    .replace(/[*_]/g, "")
    .replace(/\$\$[\s\S]*?\$\$/g, "")
    .replace(/\$[^$]+\$/g, "")
    .replace(/\\\[[\s\S]*?\\\]/g, "")
    .replace(/\\begin\{[\s\S]*?\\end\{[^}]*\}/g, "")
    .replace(/\\ce\{[\s\S]*?\}/g, "")
    .replace(/[\\{}]/g, "")
    .replace(/:\s*$/, "")
    .trim();

  // Replace empty or generic "Part N" fallbacks with meaningful pedagogical labels
  if (!cleanTitle || /^part\s*\d+$/i.test(cleanTitle)) {
    const defaultLabel = hasMathInBlock
      ? "Key Formula"
      : archetype === "stem"
      ? "Key Concept"
      : archetype === "biology"
      ? "Core Mechanism"
      : "Key Insight";

    cleanTitle = mainChapterTitle
      ? `${mainChapterTitle.replace(/^#+\s*/, "").replace(/[*_$]/g, "").trim()}: ${defaultLabel}`
      : `${defaultLabel} ${chunkIndex + 1}`;
  }

  // Preserve existing SVGs and code blocks intact
  const hasSvg = /<svg[\s\S]*?<\/svg>/i.test(rawBlock);
  const hasCode = /```[\s\S]*?```/i.test(rawBlock);

  // If already rich in custom structured tags or SVG, only apply safe spacing
  if (hasSvg || hasCode) {
    return normalizeMathSpacing(rawBlock.trim());
  }

  const lines = rawBlock.split("\n");
  const processedLines: string[] = [];
  let headerFound = false;

  const icon =
    archetype === "stem"
      ? "📐"
      : archetype === "biology"
      ? "🧬"
      : archetype === "humanities"
      ? "🏛️"
      : archetype === "literature"
      ? "✒️"
      : "📌";

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    if (trimmed.startsWith("#")) {
      if (!headerFound) {
        headerFound = true;
        processedLines.push(`# ${icon} ${cleanTitle}`);
        continue;
      }
    } else if (!headerFound && i === 0) {
      const cleanFirst = trimmed.replace(/[*_]/g, "").replace(/\.+$/, "").trim();
      const isStepLine = /^(?:Step\s*\d+|Given\s*:|To\s*Find\s*:|Calculation\s*:)/i.test(cleanFirst);
      const isListOrLeadIn = /^[-*•]|\d+[\.)]|^\([a-z0-9]+\)|:$/i.test(trimmed) ||
        /(?:given below|formula is|expressed as|defined as|written as)/i.test(trimmed);

      if (isStepLine) {
        headerFound = true;
        processedLines.push(`# ${icon} ${cleanTitle}`);
        continue;
      } else if (!isListOrLeadIn && cleanFirst.toLowerCase() === cleanTitle.toLowerCase()) {
        headerFound = true;
        processedLines.push(`# ${icon} ${cleanTitle}`);
        continue;
      }
    }
    processedLines.push(line);
  }

  let formatted = normalizeMathSpacing(rawBlock.trim());

  // If the raw block already has a title or header (#), keep it exactly as student uploaded
  if (!/^#+\s+/m.test(formatted) && cleanTitle) {
    formatted = `# ${cleanTitle}\n\n${formatted}`;
  }

  return formatted;
}
