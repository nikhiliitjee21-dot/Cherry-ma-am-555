import {
  compileWhiteboardToHTML,
  sanitizeTitleForPDF,
} from "../../../utils/whiteboardPdfCompiler";
import { ExportSnapshotPDFOptions } from "./pdfExportTypes";

/**
 * Exports a single blackboard snapshot to a clean white-paper formatted study handout.
 */
export function exportSnapshotToPDF({
  sessionTitle,
  latexContent,
  timestampStr = "",
  subject = "Science",
  topics = [],
  grade = "10",
  board = "CBSE",
  studentName = "Student",
}: ExportSnapshotPDFOptions): void {
  try {
    const cleanTitle = sanitizeTitleForPDF(sessionTitle, subject, topics);
    const parsedHTML = compileWhiteboardToHTML(latexContent);

    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      alert(
        "Pop-up blocker is preventing PDF generation. Please allow pop-ups for this site to export study materials!",
      );
      return;
    }

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Session Study Notes - ${sessionTitle.replace(/[^a-zA-Z0-9]/g, "_")}</title>
        <meta charset="utf-8">
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.17.0/dist/katex.min.css">
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Space+Grotesk:wght@600;700&family=JetBrains+Mono&display=swap');
          
          body {
            font-family: 'Inter', system-ui, sans-serif;
            color: #1e293b;
            line-height: 1.6;
            margin: 0;
            padding: 45px;
            background-color: #ffffff;
          }
          .print-header {
            border-bottom: 2px dashed #0f766e;
            padding-bottom: 16px;
            margin-bottom: 28px;
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
          }
          .header-main {
            flex: 1;
          }
          .print-title {
            font-family: 'Space Grotesk', sans-serif;
            color: #0f3c42;
            font-size: 24px;
            font-weight: 800;
            letter-spacing: -0.5px;
            margin: 0;
            text-transform: uppercase;
          }
          .print-subtitle {
            color: #0f766e;
            font-size: 11px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 2px;
            margin: 6px 0 0 0;
          }
          .print-brand {
            text-align: right;
            font-family: 'Space Grotesk', sans-serif;
            font-weight: 700;
            font-size: 11px;
            color: #0f766e;
            border: 1.5px solid #0f766e;
            padding: 4px 10px;
            border-radius: 8px;
            text-transform: uppercase;
            letter-spacing: 1px;
          }
          .meta-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 16px;
            background: #f0fdfa;
            border: 1px solid #ccfbf1;
            border-radius: 12px;
            padding: 16px;
            margin-bottom: 32px;
            font-size: 12.5px;
          }
          .meta-item {
            display: flex;
            flex-direction: column;
          }
          .meta-label {
            color: #0d9488;
            font-weight: 700;
            text-transform: uppercase;
            font-size: 9.5px;
            letter-spacing: 0.8px;
          }
          .meta-value {
            color: #1e293b;
            font-weight: 650;
            margin-top: 3px;
          }
          .notes-section {
            margin-top: 20px;
            min-height: 300px;
          }
          .heading-pdf {
            font-family: 'Space Grotesk', sans-serif;
            color: #0c4f52;
            font-size: 17px;
            font-weight: 750;
            margin-top: 28px;
            margin-bottom: 12px;
            border-left: 4.5px solid #14b8a6;
            padding-left: 12px;
            page-break-after: avoid;
          }
          .paragraph-pdf {
            font-size: 13px;
            margin-bottom: 12px;
            color: #334155;
            text-align: justify;
          }
          .bullet-pdf {
            font-size: 13px;
            margin-bottom: 8px;
            color: #334155;
            margin-left: 24px;
            list-style-type: square;
          }
          .block-math-pdf-container {
            background: #f8fafc;
            border: 1px solid #e2e8f0;
            border-radius: 12px;
            padding: 20px;
            margin: 20px 0;
            text-align: center;
            overflow-x: auto;
            page-break-inside: avoid;
            box-shadow: inset 0 0 10px rgba(0, 0, 0, 0.02);
          }
          .katex-display {
            margin: 0.5em 0 !important;
            overflow-x: auto;
            overflow-y: hidden;
          }
          .def-pdf-card {
            background: #fffbeb;
            border-left: 4.5px solid #f59e0b;
            border-radius: 4px 10px 10px 4px;
            padding: 14px 18px;
            margin: 18px 0;
            page-break-inside: avoid;
          }
          .def-pdf-label {
            display: block;
            font-size: 10px;
            text-transform: uppercase;
            font-weight: 800;
            color: #b45309;
            letter-spacing: 0.8px;
          }
          .def-pdf-detail {
            display: block;
            font-size: 12.5px;
            color: #78350f;
            margin-top: 5px;
            font-weight: 500;
          }
          code {
            font-family: 'JetBrains Mono', monospace;
            background-color: #f1f5f9;
            padding: 2px 6px;
            border-radius: 4px;
            font-size: 12px;
            color: #0f172a;
            border: 1px solid #e2e8f0;
          }
          strong {
            color: #0f172a;
            font-weight: 700;
          }
          .error-math-pdf {
            color: #ef4444;
            font-family: 'JetBrains Mono', monospace;
            background: #fef2f2;
            border: 1px solid #fee2e2;
            padding: 12px;
            border-radius: 10px;
            margin: 12px 0;
            font-size: 11px;
          }
          .print-footer {
            margin-top: 60px;
            border-top: 1.5px solid #e2e8f0;
            padding-top: 20px;
            text-align: center;
            font-size: 10.5px;
            color: #64748b;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 1px;
            page-break-inside: avoid;
          }
          @media print {
            body {
              padding: 0;
            }
            .no-print {
              display: none;
            }
            @page {
              size: A4;
              margin: 2cm;
            }
          }
        </style>
      </head>
      <body>
        <div class="print-header">
          <div class="header-main">
            <h1 class="print-title">${cleanTitle}</h1>
            <p class="print-subtitle">Maestry Interactive Classroom Handout</p>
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
            <span class="meta-value">${cleanTitle}</span>
          </div>
          <div class="meta-item">
            <span class="meta-label">Saved Time</span>
            <span class="meta-value">${timestampStr}</span>
          </div>
        </div>

        <div class="notes-section">
          ${parsedHTML}
        </div>

        <div class="print-footer">
          Study material synchronized via Maestry Cloud Sync • Optimized for PDF Printout 🌸
        </div>

        <script>
          window.addEventListener('DOMContentLoaded', () => {
            setTimeout(() => {
              window.print();
            }, 600);
          });
        </script>
      </body>
      </html>
    `);
    printWindow.document.close();
  } catch (err) {
    console.error("PDF generator crash details:", err);
  }
}
