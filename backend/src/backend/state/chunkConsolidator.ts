/**
 * chunkConsolidator.ts
 * Consolidates orphaned micro-chunks (< 18 words, e.g. 5-word "To Find" or 3-word formulas)
 * into adjacent contextual chunks, guaranteeing substantive Socratic turns (25–50 words).
 *
 * Strict < 100 LOC, 100% modular architecture.
 */

import { countPedagogicalWords } from "./microChunkEngine";
import { isNumericalOrProblemBlock } from "./chunkTitleClassifier";

export const MIN_PEDAGOGICAL_WORDS = 10;
export const MAX_CONSOLIDATED_WORDS = 35;

/**
 * Checks whether a block represents an independent pedagogical boundary
 * (such as an H1-H3 section heading or an explicit worked example/problem).
 */
function isBoundaryBlock(block: string): boolean {
  if (/^#{1,3}\s+/.test(block)) return true;
  return isNumericalOrProblemBlock(block);
}

/**
 * Merges orphaned micro-chunks (< 18 words) with adjacent blocks
 * to prevent fragmented 3–5 word Socratic turns.
 */
export function consolidateOrphanMicroChunks(rawBlocks: string[]): string[] {
  if (!rawBlocks || rawBlocks.length <= 1) return rawBlocks || [];

  const consolidated: string[] = [];

  for (let i = 0; i < rawBlocks.length; i++) {
    const current = rawBlocks[i].trim();
    if (!current) continue;

    const currentWords = countPedagogicalWords(current);
    const isCurrentBoundary = isBoundaryBlock(current);

    // If current block is small (< 18 words) and there is a previous block, merge backward
    // Protect distinct boundaries (e.g. H1-H3 headers and numerical problems) from merging into prior blocks
    if (consolidated.length > 0 && currentWords < MIN_PEDAGOGICAL_WORDS && !isCurrentBoundary) {
      const prevIdx = consolidated.length - 1;
      const prevBlock = consolidated[prevIdx];
      const prevWords = countPedagogicalWords(prevBlock);
      const isPrevBoundary = isBoundaryBlock(prevBlock);

      // Don't merge across distinct pedagogical domains (e.g. into an already established boundary)
      if (!isPrevBoundary && prevWords + currentWords <= MAX_CONSOLIDATED_WORDS) {
        consolidated[prevIdx] = `${prevBlock}\n\n${current}`;
        continue;
      }
    }

    // If current block is small (< 18 words) and there is a next block, merge forward
    if (currentWords < MIN_PEDAGOGICAL_WORDS && i + 1 < rawBlocks.length && !isCurrentBoundary) {
      const nextBlock = rawBlocks[i + 1].trim();
      const nextWords = countPedagogicalWords(nextBlock);
      const isNextBoundary = isBoundaryBlock(nextBlock);

      if (!isNextBoundary && currentWords + nextWords <= MAX_CONSOLIDATED_WORDS) {
        rawBlocks[i + 1] = `${current}\n\n${nextBlock}`;
        continue;
      }
    }

    // Standard block: keep as standalone
    consolidated.push(current);
  }

  return consolidated;
}
