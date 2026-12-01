import { UkelActionStyleKey } from '../types/ukelBoard';

export interface StreamDiffResult {
  type: 'none' | 'append' | 'new_block' | 'reset';
  deltaText: string;
  style?: UkelActionStyleKey;
  isParagraphEnd: boolean;
}

/**
 * Computes the incremental delta between previous streaming text and incoming text.
 * Prevents full board restarts and re-enqueuing of previously written content.
 */
export function computeStreamDelta(
  prevText: string = '',
  nextText: string = ''
): StreamDiffResult {
  const prev = prevText.trim();
  const next = nextText.trim();

  // 1. Identical content -> No work needed
  if (prev === next) {
    return {
      type: 'none',
      deltaText: '',
      isParagraphEnd: false,
    };
  }

  // 2. Clear / Reset condition: If new text is empty, or substantially completely different
  if (next === '' && prev !== '') {
    return {
      type: 'reset',
      deltaText: '',
      isParagraphEnd: true,
    };
  }

  // 3. Monotonic extension (Next text starts with previous text)
  if (next.startsWith(prev)) {
    const rawDelta = nextText.slice(prevText.length);
    if (!rawDelta) {
      return { type: 'none', deltaText: '', isParagraphEnd: false };
    }

    // Check if delta started a new section, list item, or paragraph
    const hasDoubleNewline = rawDelta.includes('\n\n') || rawDelta.startsWith('\n');
    const isNewHeader =
      rawDelta.includes('\n#') ||
      rawDelta.includes('\n##') ||
      rawDelta.includes('\n###') ||
      rawDelta.toLowerCase().includes('\nstep ') ||
      /^\s*(\d+\.|\*|-|•)\s+/.test(rawDelta.trim());

    // Check if previous text ended with a diagram closing tag
    const prevTrimmed = prevText.trim();
    const isPostDiagram =
      prevTrimmed.endsWith('</svg>') ||
      prevTrimmed.endsWith('</diagram>') ||
      prevTrimmed.endsWith('</primitive>') ||
      prevTrimmed.endsWith('```');

    let style: UkelActionStyleKey = 'written_explanation';
    const trimmedDelta = rawDelta.trim();

    if (
      trimmedDelta.startsWith('# ') ||
      trimmedDelta.startsWith('## ') ||
      trimmedDelta.toLowerCase().startsWith('title:')
    ) {
      style = 'explanation_title';
    } else if (
      trimmedDelta.startsWith('### ') ||
      trimmedDelta.toLowerCase().startsWith('step ') ||
      trimmedDelta.startsWith('**Step')
    ) {
      style = 'explanation_subtitle';
    } else if (
      trimmedDelta.toLowerCase().startsWith('q:') ||
      trimmedDelta.toLowerCase().startsWith('question:') ||
      trimmedDelta.toLowerCase().startsWith('practice:')
    ) {
      style = 'practice_question';
    }

    if (hasDoubleNewline || isNewHeader || isPostDiagram) {
      return {
        type: 'new_block',
        deltaText: rawDelta.replace(/^\n+/, ''),
        style,
        isParagraphEnd: true,
      };
    }

    // Inline continuation
    return {
      type: 'append',
      deltaText: rawDelta,
      style,
      isParagraphEnd: false,
    };
  }

  // 4. Minor correction or prefix mismatch: Check common prefix
  let commonPrefixLen = 0;
  const minLen = Math.min(prev.length, next.length);
  while (commonPrefixLen < minLen && prev[commonPrefixLen] === next[commonPrefixLen]) {
    commonPrefixLen++;
  }

  // If more than 70% of previous text matches, append the rest
  if (commonPrefixLen > prev.length * 0.7) {
    const delta = next.slice(commonPrefixLen);
    const prevTrimmed = prevText.trim();
    const isPostDiagram =
      prevTrimmed.endsWith('</svg>') ||
      prevTrimmed.endsWith('</diagram>') ||
      prevTrimmed.endsWith('</primitive>') ||
      prevTrimmed.endsWith('```');

    if (isPostDiagram || /^\s*(\d+\.|\*|-|•)\s+/.test(delta.trim())) {
      return {
        type: 'new_block',
        deltaText: delta.replace(/^\n+/, ''),
        style: 'written_explanation',
        isParagraphEnd: true,
      };
    }

    return {
      type: 'append',
      deltaText: delta,
      style: 'written_explanation',
      isParagraphEnd: false,
    };
  }

  // Otherwise, treat as new content stream reset
  return {
    type: 'reset',
    deltaText: next,
    style: 'written_explanation',
    isParagraphEnd: true,
  };
}
