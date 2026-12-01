/**
 * atomicTagDetector.ts
 * Detects atomic SVG, LaTeX KaTeX math blocks, and Markdown headers
 * to prevent broken render states during chalk typing.
 */

export interface AtomicSkipResult {
  hasAtomicJump: boolean;
  nextIndex: number;
  delay: number;
}

export function detectAtomicSkip(
  currentTarget: string,
  currentIndex: number
): AtomicSkipResult | null {
  if (currentIndex >= currentTarget.length) return null;

  // 1. SVG Tag Atomic Protection (Layer 1 Instant Vector Graphics)
  const prefix = currentTarget.slice(0, currentIndex);
  const lastOpenSvg = prefix.toLowerCase().lastIndexOf("<svg");
  const lastCloseSvg = prefix.toLowerCase().lastIndexOf("</svg>");
  const isInsideSvgRange = lastOpenSvg !== -1 && lastOpenSvg > lastCloseSvg;

  if (isInsideSvgRange) {
    const fullRemaining = currentTarget.slice(lastOpenSvg);
    const closeTagIndex = fullRemaining.toLowerCase().indexOf("</svg>");
    if (closeTagIndex !== -1) {
      const nextIndex = lastOpenSvg + closeTagIndex + 6;
      return { hasAtomicJump: true, nextIndex, delay: 30 };
    } else {
      const headerMatch = fullRemaining.match(/\n#{1,3}\s+/);
      if (headerMatch && headerMatch.index !== undefined && headerMatch.index > 0) {
        const nextIndex = lastOpenSvg + headerMatch.index;
        return { hasAtomicJump: true, nextIndex, delay: 30 };
      } else {
        return { hasAtomicJump: true, nextIndex: currentTarget.length, delay: 60 };
      }
    }
  }

  const sliceFromCurrent = currentTarget.slice(currentIndex);
  const lowerSlice = sliceFromCurrent.toLowerCase();

  // 1a. SVG Block start detection
  if (
    lowerSlice.startsWith("<svg") ||
    lowerSlice.startsWith("```xml\n<svg") ||
    lowerSlice.startsWith("```svg\n<svg")
  ) {
    const svgStartOffset = lowerSlice.indexOf("<svg");
    const absoluteOpenSvg = currentIndex + svgStartOffset;
    const fullRemaining = currentTarget.slice(absoluteOpenSvg);
    const closeTagIndex = fullRemaining.toLowerCase().indexOf("</svg>");

    if (closeTagIndex !== -1) {
      const nextIndex = absoluteOpenSvg + closeTagIndex + 6;
      return { hasAtomicJump: true, nextIndex, delay: 30 };
    } else {
      const headerMatch = fullRemaining.match(/\n#{1,3}\s+/);
      if (headerMatch && headerMatch.index !== undefined && headerMatch.index > 0) {
        const nextIndex = absoluteOpenSvg + headerMatch.index;
        return { hasAtomicJump: true, nextIndex, delay: 30 };
      } else {
        return { hasAtomicJump: true, nextIndex: currentTarget.length, delay: 60 };
      }
    }
  }

  // 1b. Parametric Diagram & Primitive Tag Atomic Protection
  if (
    lowerSlice.startsWith("<diagram") ||
    lowerSlice.startsWith("<primitive") ||
    lowerSlice.startsWith("```xml\n<diagram")
  ) {
    const tagStartOffset = Math.max(0, lowerSlice.indexOf("<"));
    const absoluteOpenTag = currentIndex + tagStartOffset;
    const fullRemaining = currentTarget.slice(absoluteOpenTag);
    const closeBracketIdx = fullRemaining.indexOf(">");

    if (closeBracketIdx !== -1) {
      const nextIndex = absoluteOpenTag + closeBracketIdx + 1;
      return { hasAtomicJump: true, nextIndex, delay: 30 };
    } else {
      return { hasAtomicJump: true, nextIndex: currentTarget.length, delay: 60 };
    }
  }

  // 2. Atomic LaTeX Math Block Jump for Crisp Instant Formula Rendering
  if (
    lowerSlice.startsWith("$$") ||
    lowerSlice.startsWith("\\[") ||
    lowerSlice.startsWith("\\begin{")
  ) {
    let mathEnd = -1;
    if (lowerSlice.startsWith("$$")) {
      const endIdx = sliceFromCurrent.slice(2).indexOf("$$");
      if (endIdx !== -1) mathEnd = endIdx + 4;
    } else if (lowerSlice.startsWith("\\[")) {
      const endIdx = sliceFromCurrent.slice(2).indexOf("\\]");
      if (endIdx !== -1) mathEnd = endIdx + 4;
    } else if (lowerSlice.startsWith("\\begin{")) {
      const envNameMatch = sliceFromCurrent.match(/^\\begin\{([^}]+)\}/);
      if (envNameMatch) {
        const envName = envNameMatch[1];
        const closeTag = `\\end{${envName}}`;
        const endIdx = sliceFromCurrent.indexOf(closeTag);
        if (endIdx !== -1) mathEnd = endIdx + closeTag.length;
      }
    }
    if (mathEnd > 0) {
      const nextIndex = currentIndex + mathEnd;
      return { hasAtomicJump: true, nextIndex, delay: 18 };
    }
  }

  // 2b. Markdown Header Instant Reveal
  if (lowerSlice.startsWith("#")) {
    const isPollHeader =
      lowerSlice.includes("poll") ||
      lowerSlice.includes("prediction") ||
      lowerSlice.includes("❓");
    if (!isPollHeader) {
      const endOfHeaderLine = sliceFromCurrent.indexOf("\n");
      const headerLen = endOfHeaderLine !== -1 ? endOfHeaderLine + 1 : sliceFromCurrent.length;
      const nextIndex = currentIndex + headerLen;
      return { hasAtomicJump: true, nextIndex, delay: 12 };
    }
  }

  return null;
}
