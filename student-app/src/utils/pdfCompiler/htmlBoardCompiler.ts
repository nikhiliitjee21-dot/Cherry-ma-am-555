import katex from "katex";
import { escapeHTML } from "./pdfSanitizer";
import { formatSvgForPDF } from "./pdfSvgFormatter";
import { parseMarkdownLineForPDF } from "./pdfLineParser";

/**
 * Compiles blackboard markdown, math, and diagrams into high-fidelity printable HTML.
 */
export const compileWhiteboardToHTML = (markdown: string): string => {
  if (!markdown || !markdown.trim()) {
    return `<div style="text-align: center; color: #94a3b8; font-family: sans-serif; padding: 20px; font-size: 12px; font-style: italic; background: rgba(255,255,255,0.03); border-radius: 8px; border: 1px dashed rgba(255,255,255,0.12);">No blackboard notes written on this topic yet.</div>`;
  }

  // 1. Strip <board> and </board> tags & markdown code block fences wrapping SVG/diagrams
  let cleaned = markdown
    .replace(/<\/?board>/gi, "")
    .replace(/```(?:xml|html|svg|markdown|text|latex|math)?/gi, "")
    .replace(/```/g, "")
    .trim();

  // Convert geometric LaTeX macros to high-fidelity Unicode symbols
  cleaned = cleaned
    .replace(/\\{1,4}hexagon\b/g, "⬡")
    .replace(/\\{1,4}pentagon\b/g, "⬠")
    .replace(/\\{1,4}octagon\b/g, "⯃")
    .replace(/\\{1,4}heptagon\b/g, "⬡")
    .replace(/\\{1,4}triangle\b/g, "△")
    .replace(/\\{1,4}square\b/g, "☐")
    .replace(/\\{1,4}circle\b/g, "◯")
    .replace(/\\{1,4}bigcirc\b/g, "◯")
    .replace(/\\{1,4}rectangle\b/g, "▭")
    .replace(/\\{1,4}parallelogram\b/g, "▱")
    .replace(/\\{1,4}trapezoid\b/g, "⏢")
    .replace(/\\{1,4}kite\b/g, "⬨")
    .replace(/\\{1,4}rhombus\b/g, "◊");

  // Pre-normalize LaTeX markdown delimiters to standard $ and $$ for easier matching
  const normalized = cleaned
    .replace(/\\\[/g, "$$")
    .replace(/\\\]/g, "$$")
    .replace(/\\\(/g, "$")
    .replace(/\\\)/g, "$");

  // 2. Extract SVG and Diagram blocks first and replace with unique atomic placeholders
  const svgBlocks: string[] = [];
  let tokenized = "";
  let remaining = normalized;

  while (remaining.length > 0) {
    const lower = remaining.toLowerCase();
    const svgIdx = lower.indexOf("<svg");
    const diagIdx = lower.indexOf("<diagram");
    const primIdx = lower.indexOf("<primitive");

    const validIndices = [svgIdx, diagIdx, primIdx].filter((i) => i !== -1);
    if (validIndices.length === 0) {
      tokenized += remaining;
      break;
    }

    const matchIdx = Math.min(...validIndices);
    if (matchIdx > 0) {
      tokenized += remaining.slice(0, matchIdx);
    }

    const rest = remaining.slice(matchIdx);
    const restLower = rest.toLowerCase();

    if (restLower.startsWith("<svg")) {
      const closeIdx = restLower.indexOf("</svg>");
      if (closeIdx !== -1) {
        const svgContent = rest.slice(0, closeIdx + 6);
        const blockPlaceholder = `\n\n@@SVG_BLOCK_${svgBlocks.length}@@\n\n`;
        svgBlocks.push(formatSvgForPDF(svgContent));
        tokenized += blockPlaceholder;
        remaining = rest.slice(closeIdx + 6);
      } else {
        // Unclosed <svg>
        const blockPlaceholder = `\n\n@@SVG_BLOCK_${svgBlocks.length}@@\n\n`;
        svgBlocks.push(formatSvgForPDF(rest));
        tokenized += blockPlaceholder;
        break;
      }
    } else {
      // <diagram> or <primitive>
      const closeTagIdx = rest.indexOf(">");
      if (closeTagIdx !== -1) {
        const tagContent = rest.slice(0, closeTagIdx + 1);
        const blockPlaceholder = `\n\n@@SVG_BLOCK_${svgBlocks.length}@@\n\n`;
        svgBlocks.push(formatSvgForPDF(tagContent));
        tokenized += blockPlaceholder;
        remaining = rest.slice(closeTagIdx + 1);
      } else {
        const blockPlaceholder = `\n\n@@SVG_BLOCK_${svgBlocks.length}@@\n\n`;
        svgBlocks.push(formatSvgForPDF(rest));
        tokenized += blockPlaceholder;
        break;
      }
    }
  }

  // 3. Split content by display math blocks and SVG placeholders
  const blockRegex =
    /(@@SVG_BLOCK_\d+@@|\$\$[\s\S]*?\$\$|\\begin\s*\{\s*[a-zA-Z*]+\s*\}[\s\S]*?\\end\s*\{\s*[a-zA-Z*]+\s*\})/gi;
  const parts = tokenized.split(blockRegex);

  let htmlResult = "";

  parts.forEach((part) => {
    const trimmed = part.trim();
    if (!trimmed) return;

    // Check if SVG block placeholder
    const svgMatch = trimmed.match(/^@@SVG_BLOCK_(\d+)@@$/);
    if (svgMatch) {
      const blockIndex = parseInt(svgMatch[1], 10);
      if (svgBlocks[blockIndex]) {
        htmlResult += svgBlocks[blockIndex];
      }
      return;
    }

    const isBlockMath =
      (trimmed.startsWith("$$") && trimmed.endsWith("$$")) ||
      /^\\begin\s*\{\s*[a-zA-Z*]+\s*\}/i.test(trimmed);

    if (isBlockMath) {
      const isEnv = /^\\begin\s*\{\s*[a-zA-Z*]+\s*\}/i.test(trimmed);
      let formula = isEnv ? trimmed : trimmed.slice(2, -2).trim();

      // Clean up double-backslashes inside formulas (preventing duplicate escaping)
      formula = formula.replace(/\\\\([a-zA-Z]+)/g, "\\$1");
      formula = formula.replace(/\\\\([{}_^#&%|()[\]])/g, "\\$1");
      // Normalize spaces inside \begin / \end{
      formula = formula.replace(
        /\\begin\s*\{\s*([a-zA-Z*]+)\s*\}/gi,
        "\\begin{$1}",
      );
      formula = formula.replace(
        /\\end\s*\{\s*([a-zA-Z*]+)\s*\}/gi,
        "\\end{$1}",
      );

      try {
        const formulaHtml = katex.renderToString(formula, {
          displayMode: true,
          throwOnError: false,
        });
        htmlResult += `
          <div class="block-math-pdf-container">
            ${formulaHtml}
          </div>
        `;
      } catch (err) {
        htmlResult += `<div class="error-math-pdf">${escapeHTML(formula)}</div>`;
      }
    } else {
      // Process lines for regular text, headings, lists, and inline math
      const lines = part.split(/\n+/);
      lines.forEach((line) => {
        const trimmedLine = line.trim();
        if (!trimmedLine) return;

        // Check if standalone SVG placeholder in line
        const inlineSvgMatch = trimmedLine.match(/^@@SVG_BLOCK_(\d+)@@$/);
        if (inlineSvgMatch) {
          const blockIndex = parseInt(inlineSvgMatch[1], 10);
          if (svgBlocks[blockIndex]) {
            htmlResult += svgBlocks[blockIndex];
          }
          return;
        }

        htmlResult += parseMarkdownLineForPDF(trimmedLine);
      });
    }
  });

  return htmlResult;
};
