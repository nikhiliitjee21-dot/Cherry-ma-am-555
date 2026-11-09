import { detectAtomicMathJump } from "./atomicMathEngine";

export interface AtomicBlockJumpResult {
  jumpIndex: number;
  pauseMs: number;
}

/**
 * Evaluates whether currentIndex is at an atomic block boundary
 * (SVG Diagram, LaTeX Math block, Prediction Poll card, or Markdown Header).
 * If matched, returns the atomic skip index and human pause duration.
 */
export function evaluateAtomicBlockJump(
  currentTarget: string,
  currentIndex: number,
  isCherrySpeaking: boolean,
  lagLength: number
): AtomicBlockJumpResult | null {
  // 1. SVG Tag Atomic Protection
  const svgJumpIndex = checkSvgOrDiagramJump(currentTarget, currentIndex);
  if (svgJumpIndex !== null) {
    const pauseMs = !isCherrySpeaking ? 24 : (lagLength > 30 ? 100 : 250);
    return { jumpIndex: svgJumpIndex, pauseMs };
  }

  const sliceFromCurrent = currentTarget.slice(currentIndex);

  // 2. Atomic LaTeX Math Block Jump
  const mathJump = detectAtomicMathJump(sliceFromCurrent, currentIndex, isCherrySpeaking, lagLength);
  if (mathJump !== null) {
    return mathJump;
  }

  // 3. Prediction Poll Block Atomic Reveal
  const pollJumpIndex = checkPollBlockJump(sliceFromCurrent, currentIndex);
  if (pollJumpIndex !== null) {
    return { jumpIndex: pollJumpIndex, pauseMs: 50 };
  }

  // 4. Markdown Header Instant Reveal
  const headerJumpIndex = checkHeaderInstantReveal(sliceFromCurrent, currentIndex);
  if (headerJumpIndex !== null) {
    const pauseMs = !isCherrySpeaking ? 20 : (lagLength > 30 ? 60 : 120);
    return { jumpIndex: headerJumpIndex, pauseMs };
  }

  return null;
}

/**
 * Checks if current target is inside or starting an SVG/diagram tag and calculates atomic skip index.
 */
export function checkSvgOrDiagramJump(
  currentTarget: string,
  currentIndex: number
): number | null {
  const prefix = currentTarget.slice(0, currentIndex);
  const lastOpenSvg = prefix.toLowerCase().lastIndexOf("<svg");
  const lastCloseSvg = prefix.toLowerCase().lastIndexOf("</svg>");
  const isInsideSvgRange = lastOpenSvg !== -1 && lastOpenSvg > lastCloseSvg;

  if (isInsideSvgRange) {
    const fullRemaining = currentTarget.slice(lastOpenSvg);
    const closeTagIndex = fullRemaining.toLowerCase().indexOf("</svg>");
    if (closeTagIndex !== -1) {
      return lastOpenSvg + closeTagIndex + 6;
    } else {
      const headerMatch = fullRemaining.match(/\n#{1,3}\s+/);
      if (headerMatch && headerMatch.index !== undefined && headerMatch.index > 0) {
        return lastOpenSvg + headerMatch.index;
      } else {
        return currentTarget.length;
      }
    }
  }

  const sliceFromCurrent = currentTarget.slice(currentIndex);
  const lowerSlice = sliceFromCurrent.toLowerCase();
  const trimmedLeading = sliceFromCurrent.replace(/^[\s\r\n]+/, "");
  const leadingWhitespaceLen = sliceFromCurrent.length - trimmedLeading.length;
  const lowerTrimmed = trimmedLeading.toLowerCase();

  // SVG Block start detection (with leading whitespace / code fence tolerance)
  const svgRegexMatch = sliceFromCurrent.match(/^(\s*(?:```(?:xml|svg|html|markdown|text)?\s*)?<svg[\s\S]*?<\/svg>(?:\s*```)?)/i);
  if (svgRegexMatch) {
    return currentIndex + svgRegexMatch[0].length;
  }

  const svgStartMatch = sliceFromCurrent.match(/^(\s*(?:```(?:xml|svg|html|markdown|text)?\s*)?<svg)/i);
  if (svgStartMatch) {
    const fullRemaining = sliceFromCurrent;
    const closeTagIndex = fullRemaining.toLowerCase().indexOf("</svg>");
    if (closeTagIndex !== -1) {
      let jumpTarget = currentIndex + closeTagIndex + 6;
      const afterSvg = currentTarget.slice(jumpTarget);
      if (afterSvg.startsWith("\n```") || afterSvg.startsWith("```")) {
        const fenceClose = afterSvg.indexOf("```");
        jumpTarget += fenceClose + 3;
      }
      return jumpTarget;
    } else {
      const headerMatch = fullRemaining.match(/\n#{1,3}\s+/);
      if (headerMatch && headerMatch.index !== undefined && headerMatch.index > 0) {
        return currentIndex + headerMatch.index;
      } else {
        return currentTarget.length;
      }
    }
  }

  // Parametric Diagram & Primitive Tag Atomic Protection
  if (lowerSlice.startsWith("<diagram") || lowerSlice.startsWith("<primitive") || lowerSlice.startsWith("```xml\n<diagram")) {
    const tagStartOffset = Math.max(0, lowerSlice.indexOf("<"));
    const absoluteOpenTag = currentIndex + tagStartOffset;
    const fullRemaining = currentTarget.slice(absoluteOpenTag);
    const closeBracketIdx = fullRemaining.indexOf(">");

    if (closeBracketIdx !== -1) {
      return absoluteOpenTag + closeBracketIdx + 1;
    } else {
      return currentTarget.length;
    }
  }

  return null;
}

/**
 * Checks if current slice starts with a LaTeX math formula and computes end index for instant atomic rendering.
 */
export function checkLatexMathJump(
  sliceFromCurrent: string,
  currentIndex: number
): number | null {
  const result = detectAtomicMathJump(sliceFromCurrent, currentIndex);
  return result ? result.jumpIndex : null;
}

/**
 * Checks for markdown header instant reveal.
 */
export function checkHeaderInstantReveal(
  sliceFromCurrent: string,
  currentIndex: number
): number | null {
  const lowerSlice = sliceFromCurrent.toLowerCase();
  if (lowerSlice.startsWith("#")) {
    const isPollHeader = lowerSlice.includes("poll") || lowerSlice.includes("prediction") || lowerSlice.includes("❓");
    if (!isPollHeader) {
      const endOfHeaderLine = sliceFromCurrent.indexOf("\n");
      const headerLen = endOfHeaderLine !== -1 ? endOfHeaderLine + 1 : sliceFromCurrent.length;
      return currentIndex + headerLen;
    }
  }
  return null;
}

/**
 * Checks if current slice starts with a Prediction Poll block and computes end index for instant atomic rendering.
 */
export function checkPollBlockJump(
  sliceFromCurrent: string,
  currentIndex: number
): number | null {
  const lowerSlice = sliceFromCurrent.toLowerCase();
  const isPollStart =
    lowerSlice.startsWith("### ❓") ||
    lowerSlice.startsWith("### prediction poll") ||
    lowerSlice.startsWith("### gut-check") ||
    lowerSlice.startsWith("### curiosity poll") ||
    (lowerSlice.startsWith("###") && lowerSlice.includes("prediction poll"));

  if (isPollStart) {
    const nextHeadingMatch = sliceFromCurrent.slice(4).match(/\n#{1,3}\s+[^\?\n]/);
    if (nextHeadingMatch && nextHeadingMatch.index !== undefined) {
      return currentIndex + 4 + nextHeadingMatch.index;
    }
    return currentIndex + sliceFromCurrent.length;
  }
  return null;
}
