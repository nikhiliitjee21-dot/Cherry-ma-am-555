import {
  compileWhiteboardToHTML,
  sanitizeTitleForPDF,
} from "../../../utils/whiteboardPdfCompiler";
import { ExportSessionPDFOptions } from "./pdfExportTypes";
import { sessionPdfStyles } from "./sessionPdfStyles";

/**
 * Exports a full classroom whiteboard session to a dark-aesthetic digital blackboard book.
 */
export function exportSessionToPDF({
  sess,
  sessionId = "",
  topics = [],
  topicBoardsContent = {},
  customBoardContent = "",
  subject = "Science",
  grade = "10",
  board = "CBSE",
  studentName = "Student",
}: ExportSessionPDFOptions): void {
  try {
    const isCurrentSessionObj = !sess || sess.sessionId === sessionId;
    const sessTopics =
      sess && sess.topics ? sess.topics : isCurrentSessionObj ? topics : [];
    const sessTopicBoards =
      sess && sess.topicBoardsContent
        ? sess.topicBoardsContent
        : isCurrentSessionObj
          ? topicBoardsContent
          : {};
    const sessCustomBoard =
      sess && sess.customBoardContent
        ? sess.customBoardContent
        : isCurrentSessionObj
          ? customBoardContent
          : "";

    const activeSubjectName = sess?.subject || subject || "Hindi";
    const rawTitle =
      sess && sess.activeDocumentName
        ? sess.activeDocumentName
        : isCurrentSessionObj
          ? `${activeSubjectName} - Active Classroom Session`
          : "Classroom Lecture Notes";

    const cleanSessionTitle = sanitizeTitleForPDF(
      rawTitle,
      activeSubjectName,
      sessTopics,
    );

    const sessionDateStr =
      sess && sess.updatedAt?.seconds
        ? new Date(sess.updatedAt.seconds * 1000).toLocaleString()
        : new Date().toLocaleString();

    let compiledHtml = "";

    if (sessTopics && sessTopics.length > 0) {
      sessTopics.forEach((topicText: string, index: number) => {
        const headerLine = topicText.split("\n")[0] || "";
        const rawHeader =
          headerLine.replace(/[#*_]/g, "").trim() ||
          `Topic Part ${index + 1}`;
        const cleanHeader = sanitizeTitleForPDF(rawHeader);

        const boardContentForTopic = sessTopicBoards[index] || "";

        let displayNotes = boardContentForTopic;
        if (index === 0 && !displayNotes && sessCustomBoard) {
          displayNotes = sessCustomBoard;
        }

        const cleanNotes = displayNotes ? displayNotes.trim() : "";
        const hasContent = Boolean(cleanNotes && cleanNotes.length > 0);

        if (hasContent) {
          const notesHTML = compileWhiteboardToHTML(cleanNotes);

          compiledHtml += `
            <div class="pdf-page-wrapper" style="margin-bottom: 24px; padding-bottom: 24px; border-bottom: 1.5px dashed rgba(255, 255, 255, 0.15); page-break-inside: avoid;">
              <div class="slide-header" style="display: flex; justify-content: space-between; font-size: 10px; font-family: 'JetBrains Mono', monospace; color: #67e8f9; font-weight: bold; padding-bottom: 8px; margin-bottom: 12px; border-bottom: 1px solid rgba(255,255,255,0.08);">
                <span>📝 TOPIC SECTION ${index + 1}</span>
                <span>CHERRY LECTURE HANDOUT</span>
              </div>
              <h2 class="slide-title" style="font-family: 'Space Grotesk', sans-serif; font-size: 14px; color: #ffffff; margin-top: 0; margin-bottom: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.5px;">
                📌 ${cleanHeader}
              </h2>
              <div class="parsed-latex-topic-content font-chalk text-left" style="background-color: #0b241e; border: 1.5px solid rgba(103, 232, 249, 0.2); color: #f3f4f6; padding: 20px; border-radius: 12px; font-family: 'Inter', sans-serif; font-size: 12.5px; line-height: 1.7; box-shadow: inset 0 2px 6px rgba(0,0,0,0.3);">
                ${notesHTML}
              </div>
            </div>
          `;
        }
      });
    } else {
      const cleanContent = sessCustomBoard ? sessCustomBoard.trim() : "";
      const notesHTML = compileWhiteboardToHTML(cleanContent);
      compiledHtml += `
        <div class="pdf-page-wrapper" style="margin-bottom: 24px; page-break-inside: avoid;">
          <div class="slide-header" style="display: flex; justify-content: space-between; font-size: 10px; font-family: 'JetBrains Mono', monospace; color: #67e8f9; font-weight: bold; padding-bottom: 8px; margin-bottom: 12px; border-bottom: 1px solid rgba(255,255,255,0.08);">
            <span>📝 BLACKBOARD SHEET</span>
            <span>CHERRY LECTURE HANDOUT</span>
          </div>
          <h2 class="slide-title" style="font-family: 'Space Grotesk', sans-serif; font-size: 14px; color: #ffffff; margin-top: 0; margin-bottom: 12px; font-weight: 800; text-transform: uppercase;">
            📌 Main Chalkboard Calculations
          </h2>
          <div class="parsed-latex-topic-content font-chalk text-left" style="background-color: #0b241e; border: 1.5px solid rgba(103, 232, 249, 0.2); color: #f3f4f6; padding: 20px; border-radius: 12px; font-family: 'Inter', sans-serif; font-size: 12.5px; line-height: 1.7; box-shadow: inset 0 2px 6px rgba(0,0,0,0.3);">
            ${notesHTML}
          </div>
        </div>
      `;
    }

    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      alert(
        "Pop-up blocker is preventing PDF generation. Please allow pop-ups for this site to export study materials!",
      );
      return;
    }

    const bookTitle = `${cleanSessionTitle} - Blackboard Book`;

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>${bookTitle.replace(/[^a-zA-Z0-9]/g, "_")}</title>
        <meta charset="utf-8">
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;505;600;700;850&family=Space+Grotesk:wght@600;750;850&family=JetBrains+Mono&display=swap">
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/katex.min.css">
        <script src="https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/katex.min.js"></script>
        <script src="https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/contrib/auto-render.min.js"></script>
        <style>
          ${sessionPdfStyles}
        </style>
      </head>
      <body>
        <div class="action-panel no-print">
          <div style="text-align: left;">
            <span style="font-size: 13px; font-weight: 850; color: #ffffff;">Board-Book Generation Center</span>
            <p style="font-size: 11px; color: #cbd5e1; margin: 4px 0 0 0;">Review your formatted math calculations & chalkboard slides, then tap below to download as a secure PDF.</p>
          </div>
          <button class="action-btn" onclick="window.print()">🖨️ Save as PDF / Print Book</button>
        </div>

        <div class="book-container">
          <div class="print-header">
            <div style="text-align: left;">
              <h1 class="print-title">${cleanSessionTitle}</h1>
              <p class="print-subtitle">Maestry Whiteboard Session Study Handout</p>
            </div>
            <div class="print-brand">
              Cherry Ma'am
            </div>
          </div>

          <div class="meta-grid">
            <div class="meta-item">
              <span class="meta-label">Prepared For</span>
              <span class="meta-value">${studentName || "Cherry's Student"}</span>
            </div>
            <div class="meta-item">
              <span class="meta-label">Class Year & Subject</span>
              <span class="meta-value">${grade} • ${subject}</span>
            </div>
            <div class="meta-item">
              <span class="meta-label">Class Topic</span>
              <span class="meta-value">${cleanSessionTitle}</span>
            </div>
            <div class="meta-item">
              <span class="meta-label">Saved Time</span>
              <span class="meta-value">${sessionDateStr}</span>
            </div>
          </div>

          <div class="notes-section">
            ${compiledHtml}
          </div>

          <div class="print-footer">
            Study material synchronized via Maestry Cloud Sync • Optimized for PDF Printout 🌸
          </div>
        </div>

        <script>
          window.addEventListener('DOMContentLoaded', () => {
            if (window.renderMathInElement) {
              renderMathInElement(document.body, {
                delimiters: [
                  {left: '$$', right: '$$', display: true},
                  {left: '$', right: '$', display: false}
                ]
              });
            }
            setTimeout(() => {
              window.print();
            }, 800);
          });
        </script>
      </body>
      </html>
    `);
    printWindow.document.close();
  } catch (err) {
    console.error("Single Session PDF download compilation failed:", err);
  }
}
