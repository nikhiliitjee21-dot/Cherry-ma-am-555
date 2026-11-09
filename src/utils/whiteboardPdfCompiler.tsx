/**
 * Whiteboard PDF Compiler (Modular Orchestrator)
 * Re-exports PDF sanitization, KaTeX rendering, SVG diagram formatting, and board-to-HTML compilation.
 */

export {
  escapeHTML,
  sanitizeTitleForPDF,
  renderTextWithKaTeX,
  renderKaTeXHtmlSafe,
  formatSvgForPDF,
  parseMarkdownLineForPDF,
  compileWhiteboardToHTML,
} from "./pdfCompiler";
