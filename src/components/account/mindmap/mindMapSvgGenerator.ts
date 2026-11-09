import { getPastelTheme } from "./mindMapTypes";
import { renderParentCapsule } from "./mindMapCapsules";
import { renderSubBranchCards } from "./mindMapSubCards";
import { renderSvgDefs, renderCentralHub } from "./mindMapHubDefs";

export interface MindMapGeneratorParams {
  revisionDeckData: any;
  activeRevisionSession?: any;
  subject?: string;
  grade?: any;
  mindMapStyle?: "slate" | "pastel";
}

/**
 * Generates the full detailed Mind Map SVG vector string.
 */
export function generateFullDetailedMindMapSVG({
  revisionDeckData,
  activeRevisionSession,
  subject,
  grade,
  mindMapStyle = "slate",
}: MindMapGeneratorParams): string {
  const nodes = revisionDeckData?.mindMap?.nodes || [];
  const subjectName = activeRevisionSession?.subject || subject || "Syllabus";
  const chapterTitle =
    activeRevisionSession?.processedTitle ||
    revisionDeckData?.mindMap?.title ||
    "Concept Mind Map";
  const gradeLevel = grade || "10";

  const width = 1600;
  const height = 1200;
  const cx = 800;
  const cy = 600;
  const rx = 380;
  const ry = 280;
  const subDist = 210;
  const N = nodes.length || 1;

  const layoutCtx = {
    cx,
    cy,
    rx,
    ry,
    N,
    mindMapStyle,
  };

  let svgContent = renderSvgDefs(mindMapStyle);

  // Background and organic grid
  svgContent += `<rect width="${width}" height="${height}" fill="url(#dl-bg-grad)" />`;
  svgContent += `<g opacity="${mindMapStyle === "pastel" ? "0.6" : "0.12"}">`;
  for (let x = 0; x < width; x += 32) {
    for (let y = 0; y < height; y += 32) {
      svgContent += `<circle cx="${x}" cy="${y}" r="1" fill="${mindMapStyle === "pastel" ? "#e5dcd0" : "#2dd4bf"}" />`;
    }
  }
  svgContent += `</g>`;

  // Safety Rings
  svgContent += `
    <circle cx="${cx}" cy="${cy}" r="${rx}" fill="none" stroke="${mindMapStyle === "pastel" ? "#e5dcd0" : "#114c47"}" stroke-width="1.5" stroke-dasharray="12 12" opacity="0.4" />
    <circle cx="${cx}" cy="${cy}" r="${rx + subDist}" fill="none" stroke="${mindMapStyle === "pastel" ? "#e5dcd0" : "#2dd4bf"}" stroke-width="1" stroke-dasharray="6 8" opacity="0.3" />
  `;

  // Draw Hub-to-Parent Lines
  nodes.forEach((_: any, index: number) => {
    const angle = (2 * Math.PI * index) / N - Math.PI / 2;
    const targetX = cx + rx * Math.cos(angle);
    const targetY = cy + ry * Math.sin(angle);
    const pTheme = getPastelTheme(index);

    if (mindMapStyle === "pastel") {
      svgContent += `
        <line 
          x1="${cx}" y1="${cy}" x2="${targetX}" y2="${targetY}" 
          stroke="${pTheme.stroke}" stroke-width="2" stroke-linecap="round"
          marker-end="url(#dl-arrow-head)"
        />
      `;
    } else {
      svgContent += `
        <line x1="${cx}" y1="${cy}" x2="${targetX}" y2="${targetY}" stroke="#114c47" stroke-width="3.5" stroke-linecap="round" />
        <line x1="${cx}" y1="${cy}" x2="${targetX}" y2="${targetY}" stroke="#2dd4bf" stroke-width="1.5" stroke-dasharray="8 6" opacity="0.75" />
      `;
    }
  });

  // Draw Sub-branch Cards
  nodes.forEach((node: any, index: number) => {
    svgContent += renderSubBranchCards(node, index, layoutCtx);
  });

  // Draw Parent Capsules
  nodes.forEach((node: any, index: number) => {
    svgContent += renderParentCapsule(node, index, layoutCtx);
  });

  // Draw Central Hub
  svgContent += renderCentralHub(cx, cy, subjectName, chapterTitle, gradeLevel, mindMapStyle);

  return `<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg 
xmlns="http://www.w3.org/2000/svg" 
viewBox="0 0 ${width} ${height}" 
width="${width}" 
height="${height}"
>
<style>
  text {
    font-family: 'Inter', system-ui, -apple-system, sans-serif;
    user-select: none;
  }
</style>
${svgContent}
</svg>`;
}
