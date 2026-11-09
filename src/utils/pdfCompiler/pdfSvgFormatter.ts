import { parseAndRenderDiagramTag } from "../parametricPrimitives";
import { sanitizeSvg } from "../sanitizeSvg";

/**
 * Formats an SVG or parametric diagram cleanly into a printable PDF container.
 */
export const formatSvgForPDF = (rawSvgOrDiagram: string): string => {
  try {
    let processed = rawSvgOrDiagram.trim();
    if (!processed) return "";

    // 1. Resolve parametric <diagram> or <primitive> tags instantly
    if (
      processed.toLowerCase().includes("<diagram") ||
      processed.toLowerCase().includes("<primitive")
    ) {
      const primitiveSvg = parseAndRenderDiagramTag(processed);
      if (primitiveSvg) {
        processed = primitiveSvg;
      }
    }

    // 2. Auto-close unclosed <svg> tag if cut off
    if (
      processed.toLowerCase().includes("<svg") &&
      !processed.toLowerCase().includes("</svg>")
    ) {
      processed = processed + "\n</svg>";
    }

    // 3. Ensure viewBox exists if missing
    if (!processed.includes("viewBox") && !processed.includes("viewbox")) {
      processed = processed.replace(/<svg/i, "<svg viewBox='0 0 400 250'");
    }

    // 4. Ensure SVG is responsive and max-width constrained for PDF print
    processed = processed.replace(
      /\b(width|height)\s*=\s*(['"])[^'"]*\2/gi,
      "",
    );
    processed = processed.replace(
      /<svg([^>]*)>/i,
      `<svg$1 width="100%" height="auto" style="max-height: 280px; max-width: 520px; margin: 0 auto; display: block;">`,
    );

    // 5. Clean LaTeX formulas inside <text> / <tspan> if present
    processed = processed.replace(
      /<tspan\b([^>]*)>([\s\S]*?)<\/tspan>/gi,
      (match, attrs, content) => {
        return `<tspan${attrs}>${content
          .replace(/\\vec\{([a-zA-Z0-9]+)\}/g, "$1→")
          .replace(/\\([a-zA-Z]+)/g, "$1")
          .replace(/[{}]/g, "")}</tspan>`;
      },
    );
    processed = processed.replace(
      /<text\b([^>]*)>([\s\S]*?)<\/text>/gi,
      (match, attrs, content) => {
        return `<text${attrs}>${content
          .replace(/\\vec\{([a-zA-Z0-9]+)\}/g, "$1→")
          .replace(/\\([a-zA-Z]+)/g, "$1")
          .replace(/[{}]/g, "")}</text>`;
      },
    );

    const safeSvg = sanitizeSvg(processed);

    return `
      <div class="vector-diagram-pdf-card" style="margin: 16px auto; padding: 14px; background: #061c18; border: 1.5px solid rgba(103, 232, 249, 0.4); border-radius: 12px; text-align: center; page-break-inside: avoid; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.25); -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important;">
        <div style="font-size: 9.5px; font-family: 'JetBrains Mono', monospace; font-weight: 700; color: #67e8f9; text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 8px; text-align: left; display: flex; align-items: center; gap: 6px;">
          <span>📐 Blackboard Vector Diagram</span>
        </div>
        <div class="vector-svg-stage" style="display: flex; justify-content: center; align-items: center; width: 100%;">
          ${safeSvg}
        </div>
      </div>
    `;
  } catch (err) {
    console.error("formatSvgForPDF error:", err);
    return "";
  }
};
