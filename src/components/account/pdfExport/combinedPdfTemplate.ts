import { escapeHTML } from "../../../utils/whiteboardPdfCompiler";
import { combinedPdfStyles } from "./combinedPdfStyles";

export interface CombinedPdfTemplateParams {
  bookTitle: string;
  subTitle: string;
  studentName?: string;
  grade?: any;
  subject?: string;
  combinedHtml: string;
}

/**
 * Builds the complete HTML page template for the combined blackboard lecture-book.
 */
export function buildCombinedPdfHtml({
  bookTitle,
  subTitle,
  studentName = "Student",
  grade = "10",
  subject = "Science",
  combinedHtml,
}: CombinedPdfTemplateParams): string {
  const formattedDate = new Date().toLocaleDateString([], {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <title>${bookTitle} - ${studentName || "Cherry's Student"}</title>
      <meta charset="utf-8">
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Space+Grotesk:wght@600;700&family=JetBrains+Mono&display=swap">
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/katex.min.css">
      <script src="https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/katex.min.js"></script>
      <script src="https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/contrib/auto-render.min.js"></script>
      <style>
        ${combinedPdfStyles}
      </style>
    </head>
    <body>
      <div class="book-container">
        <div class="action-blocks">
          <button class="action-btn" onclick="window.print()">🖨️ Save as PDF / Print Book</button>
          <button class="action-btn action-btn-alt" onclick="window.close()">❌ Close Book</button>
        </div>

        <div class="instructions-box">
          <strong>📘 Direct PDF Save Option:</strong> Click the <strong>"Save as PDF / Print Book"</strong> button above, or press <strong>Ctrl + P</strong> (Cmd + P on Mac). Choose <strong>"Save as PDF"</strong> as your destination, and hit save!
        </div>

        <div class="print-header">
          <div class="header-main">
            <h1 class="print-title">${bookTitle}</h1>
            <p class="print-subtitle">${subTitle}</p>
          </div>
          <div class="print-brand">
            Maestry Learning Sync
          </div>
        </div>

        <div class="meta-grid">
          <div class="meta-item">
            <span class="meta-label">Student Name</span>
            <span class="meta-value">${escapeHTML(studentName || "Cherry's Student")}</span>
          </div>
          <div class="meta-item">
            <span class="meta-label">Class Year</span>
            <span class="meta-value">${escapeHTML(grade)}</span>
          </div>
          <div class="meta-item">
            <span class="meta-label">Subject Standard</span>
            <span class="meta-value">${escapeHTML(subject)}</span>
          </div>
          <div class="meta-item">
            <span class="meta-label">Taught Chronology</span>
            <span class="meta-value">${formattedDate}</span>
          </div>
        </div>

        <div class="board-pages-container">
          ${combinedHtml}
        </div>

        <div class="print-footer">
          Digital Lecture Copy Synchronized via Maestry Cloud • Secure Verification PDF
        </div>
      </div>

      <script>
        document.addEventListener("DOMContentLoaded", function() {
          renderMathInElement(document.body, {
            delimiters: [
              {left: '$$', right: '$$', display: true},
              {left: '$', right: '$', display: false},
              {left: '\\\\(', right: '\\\\)', display: false},
              {left: '\\\\[', right: '\\\\]', display: true}
            ],
            throwOnError: false
          });
          setTimeout(() => {
            window.print();
          }, 600);
        });
      </script>
    </body>
    </html>
  `;
}
