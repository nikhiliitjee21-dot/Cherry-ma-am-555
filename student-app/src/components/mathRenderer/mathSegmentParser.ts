import { Segment } from "./types";

export const parseSegments = (rawText: string): Segment[] => {
  const segments: Segment[] = [];
  let remaining = rawText;
  
  while (remaining.length > 0) {
    const lower = remaining.toLowerCase();
    const svgIndex = lower.indexOf("<svg");
    const diagIndex = lower.indexOf("<diagram");
    const primIndex = lower.indexOf("<primitive");

    const validIndices = [svgIndex, diagIndex, primIndex].filter((idx) => idx !== -1);
    if (validIndices.length === 0) {
      segments.push({ type: "text", content: remaining });
      break;
    }

    const matchIndex = Math.min(...validIndices);
    if (matchIndex > 0) {
      segments.push({ type: "text", content: remaining.slice(0, matchIndex) });
    }

    const rest = remaining.slice(matchIndex);
    const restLower = rest.toLowerCase();

    if (restLower.startsWith("<svg")) {
      const closeIndex = restLower.indexOf("</svg>");
      if (closeIndex !== -1) {
        const svgContent = rest.slice(0, closeIndex + 6);
        segments.push({ type: "svg", content: svgContent, isComplete: true });
        remaining = rest.slice(closeIndex + 6);
      } else {
        const headerMatch = rest.match(/\n#{1,3}\s+/);
        if (headerMatch && headerMatch.index !== undefined && headerMatch.index > 0) {
          const cutoffIndex = headerMatch.index;
          let incompleteSvg = rest.slice(0, cutoffIndex).trim();
          if (!incompleteSvg.toLowerCase().endsWith("</svg>")) {
            incompleteSvg += "\n</svg>";
          }
          segments.push({ type: "svg", content: incompleteSvg, isComplete: true });
          remaining = rest.slice(cutoffIndex);
        } else {
          let incompleteSvg = rest;
          if (!incompleteSvg.toLowerCase().trim().endsWith("</svg>")) {
            incompleteSvg = incompleteSvg + "\n</svg>";
          }
          segments.push({ type: "svg", content: incompleteSvg, isComplete: false });
          break;
        }
      }
    } else {
      const closeTagIdx = rest.indexOf(">");
      if (closeTagIdx !== -1) {
        const tagContent = rest.slice(0, closeTagIdx + 1);
        segments.push({ type: "svg", content: tagContent, isComplete: true });
        remaining = rest.slice(closeTagIdx + 1);
      } else {
        segments.push({ type: "svg", content: rest, isComplete: false });
        break;
      }
    }
  }
  
  return segments;
};
