import { getPastelTheme } from "./mindMapTypes";
import { wrapParentText } from "./mindMapMathFormatter";

export interface SvgCapsuleLayoutContext {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  N: number;
  mindMapStyle?: "slate" | "pastel";
}

/**
 * Renders parent topic capsule nodes.
 */
export function renderParentCapsule(
  node: any,
  index: number,
  ctx: SvgCapsuleLayoutContext,
): string {
  const { cx, cy, rx, ry, N, mindMapStyle = "slate" } = ctx;
  const angle = (2 * Math.PI * index) / N - Math.PI / 2;
  const targetX = cx + rx * Math.cos(angle);
  const targetY = cy + ry * Math.sin(angle);

  const capW = 210;
  const capH = 56;
  const capX = targetX - capW / 2;
  const capY = targetY - capH / 2;

  const topicName = node.topicName || `Topic ${index + 1}`;
  const wrappedName = wrapParentText(topicName, 22);
  const pTheme = getPastelTheme(index);

  let svg = "";

  if (mindMapStyle === "pastel") {
    svg += `
      <!-- Topic Capsule ${index + 1} -->
      <g filter="url(#dl-shadow)">
        <rect 
          x="${capX}" 
          y="${capY}" 
          width="${capW}" 
          height="${capH}" 
          rx="14" 
          ry="14" 
          fill="${pTheme.fill}" 
          stroke="${pTheme.stroke}" 
          stroke-width="2" 
        />
        <rect 
          x="${capX + 8}" 
          y="${capY + 8}" 
          width="4" 
          height="${capH - 16}" 
          rx="2" 
          fill="${pTheme.stroke}" 
        />
        <circle 
          cx="${capX + 26}" 
          cy="${targetY}" 
          r="10" 
          fill="${pTheme.stroke}" 
          stroke="${pTheme.text}" 
          stroke-width="1.5" 
        />
        <text 
          x="${capX + 26}" 
          y="${targetY + 3.5}" 
          text-anchor="middle" 
          fill="#ffffff" 
          font-size="9" 
          font-weight="900" 
          font-family="'JetBrains Mono', monospace"
        >
          ${index + 1}
        </text>
    `;

    if (wrappedName.length <= 1) {
      const line = wrappedName[0] || topicName;
      svg += `
        <text 
          x="${capX + 46}" 
          y="${targetY + 4}" 
          fill="${pTheme.text}" 
          font-size="11.5" 
          font-weight="800" 
          font-family="'Inter', system-ui, sans-serif"
          letter-spacing="0.3"
        >
          ${line.toUpperCase()}
        </text>
      `;
    } else {
      svg += `
        <text 
          x="${capX + 46}" 
          y="${targetY - 2}" 
          fill="${pTheme.text}" 
          font-size="10.5" 
          font-weight="800" 
          font-family="'Inter', system-ui, sans-serif"
          letter-spacing="0.3"
        >
          ${wrappedName[0].toUpperCase()}
        </text>
        <text 
          x="${capX + 46}" 
          y="${targetY + 10}" 
          fill="${pTheme.stroke}" 
          font-size="9.5" 
          font-weight="800" 
          font-family="'Inter', system-ui, sans-serif"
          letter-spacing="0.3"
        >
          ${wrappedName[1].toUpperCase()}
        </text>
      `;
    }
  } else {
    svg += `
      <!-- Topic Capsule ${index + 1} -->
      <g filter="url(#dl-shadow)">
        <rect 
          x="${capX}" 
          y="${capY}" 
          width="${capW}" 
          height="${capH}" 
          rx="14" 
          ry="14" 
          fill="url(#dl-node-grad)" 
          stroke="#0f766e" 
          stroke-width="2" 
        />
        <rect 
          x="${capX + 8}" 
          y="${capY + 8}" 
          width="4" 
          height="${capH - 16}" 
          rx="2" 
          fill="#2dd4bf" 
        />
        <circle 
          cx="${capX + 26}" 
          cy="${targetY}" 
          r="10" 
          fill="#0c2e2c" 
          stroke="#2dd4bf" 
          stroke-width="1.5" 
        />
        <text 
          x="${capX + 26}" 
          y="${targetY + 3.5}" 
          text-anchor="middle" 
          fill="#2dd4bf" 
          font-size="9" 
          font-weight="900" 
          font-family="'JetBrains Mono', monospace"
        >
          ${index + 1}
        </text>
    `;

    if (wrappedName.length <= 1) {
      const line = wrappedName[0] || topicName;
      svg += `
        <text 
          x="${capX + 46}" 
          y="${targetY + 4}" 
          fill="#ffffff" 
          font-size="11.5" 
          font-weight="800" 
          font-family="'Inter', system-ui, sans-serif"
          letter-spacing="0.3"
        >
          ${line.toUpperCase()}
        </text>
      `;
    } else {
      svg += `
        <text 
          x="${capX + 46}" 
          y="${targetY - 2}" 
          fill="#ffffff" 
          font-size="10.5" 
          font-weight="800" 
          font-family="'Inter', system-ui, sans-serif"
          letter-spacing="0.3"
        >
          ${wrappedName[0].toUpperCase()}
        </text>
        <text 
          x="${capX + 46}" 
          y="${targetY + 10}" 
          fill="#2dd4bf" 
          font-size="9.5" 
          font-weight="800" 
          font-family="'Inter', system-ui, sans-serif"
          letter-spacing="0.3"
        >
          ${wrappedName[1].toUpperCase()}
        </text>
      `;
    }
  }

  svg += `</g>`;
  return svg;
}
