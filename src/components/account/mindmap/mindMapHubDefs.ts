/**
 * SVG Definitions (Gradients/Filters) and Central Hub Renderer
 */

export function renderSvgDefs(mindMapStyle: "slate" | "pastel"): string {
  if (mindMapStyle === "pastel") {
    return `
      <defs>
        <linearGradient id="dl-bg-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FAF6F0" />
          <stop offset="100%" stop-color="#FAF6F0" />
        </linearGradient>
        <linearGradient id="dl-hub-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#b4a4eb" />
          <stop offset="100%" stop-color="#9f86f0" />
        </linearGradient>
        <linearGradient id="dl-card-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ffffff" />
          <stop offset="100%" stop-color="#fcfbf9" />
        </linearGradient>
        <filter id="dl-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="5" flood-color="#000000" flood-opacity="0.08" />
        </filter>
        <marker id="dl-arrow-head" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#4b5563" />
        </marker>
      </defs>
    `;
  }
  return `
    <defs>
      <linearGradient id="dl-bg-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#021417" />
        <stop offset="50%" stop-color="#051e22" />
        <stop offset="100%" stop-color="#0c2e2c" />
      </linearGradient>
      <linearGradient id="dl-hub-grad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#0d9488" />
        <stop offset="100%" stop-color="#0f766e" />
      </linearGradient>
      <linearGradient id="dl-node-grad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#114c47" />
        <stop offset="100%" stop-color="#0d3c38" />
      </linearGradient>
      <linearGradient id="dl-card-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#071b1e" />
        <stop offset="100%" stop-color="#031113" />
      </linearGradient>
      <filter id="dl-shadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="10" stdDeviation="8" flood-color="#000000" flood-opacity="0.6" />
      </filter>
    </defs>
  `;
}

export function renderCentralHub(
  cx: number,
  cy: number,
  subjectName: string,
  chapterTitle: string,
  gradeLevel: string,
  mindMapStyle: "slate" | "pastel",
): string {
  const hubW = 290;
  const hubH = 92;
  const hubX = cx - hubW / 2;
  const hubY = cy - hubH / 2;

  if (mindMapStyle === "pastel") {
    return `
      <!-- Central Hub -->
      <g filter="url(#dl-shadow)">
        <rect 
          x="${hubX}" 
          y="${hubY}" 
          width="${hubW}" 
          height="${hubH}" 
          rx="24" 
          ry="24" 
          fill="url(#dl-hub-grad)" 
          stroke="#7c3aed" 
          stroke-width="3" 
        />
        <rect 
          x="${cx - 65}" 
          y="${hubY - 6}" 
          width="130" 
          height="18" 
          rx="6" 
          ry="6" 
          fill="#ffca28" 
        />
        <text 
          x="${cx}" 
          y="${hubY + 6}" 
          text-anchor="middle" 
          fill="#3e2723" 
          font-size="8.5" 
          font-weight="900" 
          font-family="'JetBrains Mono', monospace" 
          letter-spacing="1.5"
        >
          REVISION CENTER
        </text>
        <text 
          x="${cx}" 
          y="${cy + 8}" 
          text-anchor="middle" 
          fill="#ffffff" 
          font-size="14" 
          font-weight="900" 
          font-family="'Inter', system-ui, sans-serif" 
          letter-spacing="0.5"
        >
          ${subjectName.toUpperCase()}
        </text>
        <text 
          x="${cx}" 
          y="${cy + 27}" 
          text-anchor="middle" 
          fill="#fdfaf6" 
          font-size="9.5" 
          font-weight="800" 
          font-family="'Inter', system-ui, sans-serif" 
          letter-spacing="0.5"
          opacity="0.9"
        >
          CLASS ${gradeLevel} • ${chapterTitle.toUpperCase().slice(0, 36)}
        </text>
      </g>
    `;
  }

  return `
    <!-- Central Hub -->
    <g filter="url(#dl-shadow)">
      <rect 
        x="${hubX}" 
        y="${hubY}" 
        width="${hubW}" 
        height="${hubH}" 
        rx="24" 
        ry="24" 
        fill="url(#dl-hub-grad)" 
        stroke="#2dd4bf" 
        stroke-width="3" 
      />
      <rect 
        x="${cx - 65}" 
        y="${hubY - 6}" 
        width="130" 
        height="18" 
        rx="6" 
        ry="6" 
        fill="#f59e0b" 
      />
      <text 
        x="${cx}" 
        y="${hubY + 6}" 
        text-anchor="middle" 
        fill="#0f172a" 
        font-size="8.5" 
        font-weight="900" 
        font-family="'JetBrains Mono', monospace" 
        letter-spacing="1.5"
      >
        REVISION CENTER
      </text>
      <text 
        x="${cx}" 
        y="${cy + 8}" 
        text-anchor="middle" 
        fill="#ffffff" 
        font-size="14" 
        font-weight="900" 
        font-family="'Inter', system-ui, sans-serif" 
        letter-spacing="0.5"
      >
        ${subjectName.toUpperCase()}
      </text>
      <text 
        x="${cx}" 
        y="${cy + 27}" 
        text-anchor="middle" 
        fill="#e2e8f0" 
        font-size="9.5" 
        font-weight="800" 
        font-family="'Inter', system-ui, sans-serif" 
        letter-spacing="0.5"
        opacity="0.9"
      >
        CLASS ${gradeLevel} • ${chapterTitle.toUpperCase().slice(0, 36)}
      </text>
    </g>
  `;
}
