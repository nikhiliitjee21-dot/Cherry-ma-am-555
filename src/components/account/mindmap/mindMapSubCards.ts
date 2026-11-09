import {
  getPastelTheme,
  getSubNodePastelTheme,
  getSubItems,
} from "./mindMapTypes";
import {
  formatLatexToReadable,
  wrapText,
} from "./mindMapMathFormatter";

export interface SvgSubCardLayoutContext {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  N: number;
  mindMapStyle?: "slate" | "pastel";
}

/**
 * Renders sub-branch connector lines and detailed concept/formula/tip cards.
 */
export function renderSubBranchCards(
  node: any,
  index: number,
  ctx: SvgSubCardLayoutContext,
): string {
  const { cx, cy, rx, ry, N, mindMapStyle = "slate" } = ctx;
  const angle = (2 * Math.PI * index) / N - Math.PI / 2;
  const targetX = cx + rx * Math.cos(angle);
  const targetY = cy + ry * Math.sin(angle);

  const subItems = getSubItems(node);
  const K = subItems.length;
  if (K === 0) return "";

  let sector: "top" | "bottom" | "left" | "right" = "top";
  if (targetX < cx - 80) {
    sector = "left";
  } else if (targetX > cx + 80) {
    sector = "right";
  } else if (targetY < cy) {
    sector = "top";
  } else {
    sector = "bottom";
  }

  let svg = "";

  subItems.forEach((subItem, i) => {
    let subX = targetX;
    let subY = targetY;
    let parentConnectorX = targetX;
    let parentConnectorY = targetY;
    let childConnectorX = targetX;
    let childConnectorY = targetY;

    const cardW = 195;
    const cardH = 95;

    if (sector === "left") {
      const vSpacing = 112;
      const startY = targetY - ((K - 1) * vSpacing) / 2;
      subX = targetX - 225;
      subY = startY + i * vSpacing;
      parentConnectorX = targetX - 105;
      parentConnectorY = targetY;
      childConnectorX = subX + cardW / 2;
      childConnectorY = subY;
    } else if (sector === "right") {
      const vSpacing = 112;
      const startY = targetY - ((K - 1) * vSpacing) / 2;
      subX = targetX + 225;
      subY = startY + i * vSpacing;
      parentConnectorX = targetX + 105;
      parentConnectorY = targetY;
      childConnectorX = subX - cardW / 2;
      childConnectorY = subY;
    } else if (sector === "top") {
      if (K <= 3) {
        const hSpacing = 215;
        const startX = targetX - ((K - 1) * hSpacing) / 2;
        subX = startX + i * hSpacing;
        subY = targetY - 145;
      } else {
        const row1Count = Math.min(3, Math.ceil(K / 2));
        const row2Count = K - row1Count;
        if (i < row1Count) {
          const startX = targetX - ((row1Count - 1) * 215) / 2;
          subX = startX + i * 215;
          subY = targetY - 105;
        } else {
          const row2Idx = i - row1Count;
          const startX = targetX - ((row2Count - 1) * 215) / 2;
          subX = startX + row2Idx * 215;
          subY = targetY - 220;
        }
      }
      parentConnectorX = targetX;
      parentConnectorY = targetY - 28;
      childConnectorX = subX;
      childConnectorY = subY + cardH / 2;
    } else {
      if (K <= 3) {
        const hSpacing = 215;
        const startX = targetX - ((K - 1) * hSpacing) / 2;
        subX = startX + i * hSpacing;
        subY = targetY + 145;
      } else {
        const row1Count = Math.min(3, Math.ceil(K / 2));
        const row2Count = K - row1Count;
        if (i < row1Count) {
          const startX = targetX - ((row1Count - 1) * 215) / 2;
          subX = startX + i * 215;
          subY = targetY + 105;
        } else {
          const row2Idx = i - row1Count;
          const startX = targetX - ((row2Count - 1) * 215) / 2;
          subX = startX + row2Idx * 215;
          subY = targetY + 220;
        }
      }
      parentConnectorX = targetX;
      parentConnectorY = targetY + 28;
      childConnectorX = subX;
      childConnectorY = subY - cardH / 2;
    }

    const cardX = subX - cardW / 2;
    const cardY = subY - cardH / 2;

    const pTheme = getPastelTheme(index);
    const subTheme = getSubNodePastelTheme(index);

    let typeLabel = "🧠 KEY CONCEPT";
    let accentColor = mindMapStyle === "pastel" ? subTheme.stroke : "#38bdf8";
    if (subItem.type === "formula") {
      typeLabel = "📐 RULE / FORMULA";
      accentColor = mindMapStyle === "pastel" ? subTheme.stroke : "#f59e0b";
    } else if (subItem.type === "tip") {
      typeLabel = "💡 EXAM PRO-TIP";
      accentColor = mindMapStyle === "pastel" ? subTheme.stroke : "#10b981";
    }

    if (mindMapStyle === "pastel") {
      svg += `
        <line 
          x1="${parentConnectorX}" 
          y1="${parentConnectorY}" 
          x2="${childConnectorX}" 
          y2="${childConnectorY}" 
          stroke="${pTheme.stroke}" 
          stroke-width="1.5" 
          marker-end="url(#dl-arrow-head)"
        />
      `;
    } else {
      svg += `
        <line 
          x1="${parentConnectorX}" 
          y1="${parentConnectorY}" 
          x2="${childConnectorX}" 
          y2="${childConnectorY}" 
          stroke="${accentColor}" 
          stroke-width="1.8" 
          stroke-dasharray="4 3.5" 
          opacity="0.85"
        />
        <circle cx="${childConnectorX}" cy="${childConnectorY}" r="3.5" fill="${accentColor}" />
      `;
    }

    const cardFill = mindMapStyle === "pastel" ? subTheme.fill : "url(#dl-card-grad)";
    const cardStroke = mindMapStyle === "pastel" ? subTheme.stroke : accentColor;
    const labelFill = mindMapStyle === "pastel" ? subTheme.text : accentColor;
    const textFill = mindMapStyle === "pastel" ? subTheme.text : "#e2e8f0";

    svg += `
      <g filter="url(#dl-shadow)">
        <rect 
          x="${cardX}" 
          y="${cardY}" 
          width="${cardW}" 
          height="${cardH}" 
          rx="12" 
          ry="12" 
          fill="${cardFill}" 
          stroke="${cardStroke}" 
          stroke-width="1.5" 
        />
        <path 
          d="M ${cardX + 12} ${cardY} L ${cardX + cardW - 12} ${cardY} A 12 12 0 0 1 ${cardX + cardW} ${cardY + 12} L ${cardX + cardW} ${cardY + 22} L ${cardX} ${cardY + 22} L ${cardX} ${cardY + 12} A 12 12 0 0 1 ${cardX + 12} ${cardY} Z" 
          fill="${cardStroke}" 
          opacity="0.08"
        />
        <text 
          x="${subX}" 
          y="${cardY + 14}" 
          text-anchor="middle" 
          fill="${labelFill}" 
          font-size="8.5" 
          font-weight="900" 
          font-family="'JetBrains Mono', monospace" 
          letter-spacing="1"
        >
          ${typeLabel}
        </text>
    `;

    const readableText = formatLatexToReadable(subItem.text);
    const wrappedLines = wrapText(readableText, 28);
    const displayLines = wrappedLines.slice(0, 4);
    const lineCount = displayLines.length;

    const textBlockHeight = lineCount * 12;
    const startY = subY + 11 - textBlockHeight / 2;

    displayLines.forEach((lineText: string, lineIdx: number) => {
      const escapedText = lineText
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&apos;");

      const isLastLineTruncated = lineIdx === 3 && wrappedLines.length > 4;
      const lineToRender = isLastLineTruncated
        ? escapedText.slice(0, 24) + "..."
        : escapedText;

      svg += `
        <text 
          x="${subX}" 
          y="${startY + lineIdx * 12}" 
          text-anchor="middle" 
          fill="${textFill}" 
          font-size="8.5" 
          font-weight="600" 
          font-family="'Inter', system-ui, sans-serif"
        >
          ${lineToRender}
        </text>
      `;
    });

    svg += `</g>`;
  });

  return svg;
}
