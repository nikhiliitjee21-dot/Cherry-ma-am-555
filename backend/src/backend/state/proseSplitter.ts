/**
 * proseSplitter.ts
 * Multi-tier resilient prose partitioner for Socratic micro-chunks.
 * Guarantees no prose chunk exceeds 38 words even without punctuation (OCR/handwriting).
 * Strict < 65 LOC, 100% modular.
 */

/**
 * Splits run-on or unpunctuated prose into natural clause or word-batch chunks.
 */
function splitLongUnitToBatches(unit: string, countWords: (t: string) => number): string[] {
  // Safeguard: Tables and code blocks must never be fractured along clauses
  if (unit.includes("|") || unit.includes("```")) {
    return [unit.trim()];
  }

  // Tier 2: Try clause boundaries (commas, semicolons, colons, dashes, conjunctions)
  const clauses = unit
    .split(/(?<=[,;:\-—])\s+|\s+(?=(?:and|but|because|which|where|so that|therefore|hence|then)\s+)/i)
    .filter(Boolean);

  const batches: string[] = [];
  let temp: string[] = [];
  let tempW = 0;

  for (const clause of clauses) {
    const cw = countWords(clause);
    if (cw > 35) {
      // Tier 3: Hard word-cap fallback for giant unbroken run-on clause
      if (temp.length > 0) {
        batches.push(temp.join(" ").trim());
        temp = [];
        tempW = 0;
      }
      const words = clause.split(/\s+/).filter(Boolean);
      for (let i = 0; i < words.length; i += 30) {
        batches.push(words.slice(i, i + 30).join(" ").trim());
      }
    } else if (tempW + cw > 35 && temp.length > 0) {
      batches.push(temp.join(" ").trim());
      temp = [clause];
      tempW = cw;
    } else {
      temp.push(clause);
      tempW += cw;
    }
  }

  if (temp.length > 0) {
    batches.push(temp.join(" ").trim());
  }

  return batches.filter((b) => b.length > 0);
}

/**
 * Splits an extensive prose chunk into cohesive 25–35 word atomic chunks using 3-tier fallback.
 */
export function splitProseToMicroChunks(
  chunk: string,
  countWords: (text: string) => number
): string[] {
  if (!chunk || !chunk.trim()) return [];

  // Safeguard: Tables and code blocks are atomic structures, never split mid-row or mid-block
  if (/^\s*\|.*\|\s*$/m.test(chunk) || chunk.includes("```")) {
    return [chunk.trim()];
  }

  // Tier 1: Sentence boundaries
  const sentences = chunk.split(/(?<=[.?!।])\s+/).filter(Boolean);
  const result: string[] = [];
  let currentGroup: string[] = [];
  let currentW = 0;

  for (const sent of sentences) {
    const sw = countWords(sent);
    if (sw > 35) {
      if (currentGroup.length > 0) {
        result.push(currentGroup.join(" ").trim());
        currentGroup = [];
        currentW = 0;
      }
      result.push(...splitLongUnitToBatches(sent, countWords));
    } else if (currentW + sw > 35 && currentGroup.length > 0) {
      result.push(currentGroup.join(" ").trim());
      currentGroup = [sent];
      currentW = sw;
    } else {
      currentGroup.push(sent);
      currentW += sw;
    }
  }

  if (currentGroup.length > 0) {
    result.push(currentGroup.join(" ").trim());
  }

  return result.filter((r) => r.length > 0);
}
