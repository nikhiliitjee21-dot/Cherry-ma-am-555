import {
  compileWhiteboardToHTML,
  sanitizeTitleForPDF,
} from "../../../utils/whiteboardPdfCompiler";
import { ExportCombinedPDFOptions, formatDate } from "./pdfExportTypes";
import { buildCombinedPdfHtml } from "./combinedPdfTemplate";

/**
 * Compiles all session snapshots or syllabus topics into a multi-page lecture book HTML document and downloads it.
 */
export function exportCombinedPDF({
  allSnapshots = [],
  subject = "Science",
  grade = "10",
  board = "CBSE",
  studentName = "Student",
  pastSessions = [],
  topics = [],
  topicBoardsContent = {},
  customBoardContent = "",
  sessionId = "",
}: ExportCombinedPDFOptions): void {
  try {
    const isSnapshotsEmpty = !allSnapshots || allSnapshots.length === 0;

    const bookTitle = `${subject} Combined Blackboard Lecture-Book`;
    const subTitle = isSnapshotsEmpty
      ? "Syllabus Taught Sequence Handouts"
      : "Whiteboard Snapped Lecture Pages";

    let combinedHtml = "";

    const sortedSnapshots = [...allSnapshots].sort((a, b) => {
      const timeA = a.timestamp?.seconds
        ? a.timestamp.seconds * 1000
        : new Date(a.timestamp).getTime();
      const timeB = b.timestamp?.seconds
        ? b.timestamp.seconds * 1000
        : new Date(b.timestamp).getTime();
      return timeA - timeB;
    });

    if (!isSnapshotsEmpty) {
      sortedSnapshots.forEach((item, index) => {
        const dateStr = formatDate(item.timestamp);
        const cleanSlideTitle = sanitizeTitleForPDF(item.topicTitle);
        combinedHtml += `
          <div class="pdf-page-wrapper">
            <div class="slide-header">
              <span class="slide-number">BOARD SLIDE #${String(index + 1).padStart(2, "0")}</span>
              <span class="slide-time">📅 ${dateStr}</span>
            </div>
            
            <h2 class="slide-title">📌 ${cleanSlideTitle}</h2>
            
            <div class="chalkboard-frame-container">
              ${
                item.imgData
                  ? `
                <img src="${item.imgData}" alt="${cleanSlideTitle}" class="chalkboard-image" referrerpolicy="no-referrer" />
              `
                  : `
                <div class="no-image-placeholder">Visual Board Frame Preview Pending</div>
              `
              }
            </div>

            <div class="slide-notes-card">
              <div class="notes-badge">🎓 TOPIC EXPLANATION & STUDY NOTE</div>
              <p class="notes-text">${item.description || "Interactive whiteboard derivations, drawings, and chalkboard notes."}</p>
            </div>
          </div>
        `;
      });
    } else if (topics && topics.length > 0) {
      topics.forEach((topicContent, index) => {
        const rawHeading =
          topicContent.split("\n")[0].replace(/[#*]/g, "").trim() ||
          `Topic ${index + 1}`;
        const headingText = sanitizeTitleForPDF(rawHeading);
        const contentHTML = compileWhiteboardToHTML(topicContent);

        combinedHtml += `
          <div class="pdf-page-wrapper">
            <div class="slide-header">
              <span class="slide-number">SYLLABUS TOPIC #${String(index + 1).padStart(2, "0")}</span>
              <span class="slide-time">📚 Sequence Taught Material</span>
            </div>
            
            <h2 class="slide-title">📌 ${headingText}</h2>
            
            <div class="parsed-latex-topic-content">
              ${contentHTML}
            </div>
          </div>
        `;
      });
    } else {
      const fallbackHTML = compileWhiteboardToHTML(
        customBoardContent ||
          "No active whiteboard chalkboard notes compiled in active lecture workspace yet.",
      );
      combinedHtml += `
        <div class="pdf-page-wrapper">
          <div class="slide-header">
            <span class="slide-number">ACTIVE SLATE BOARD</span>
            <span class="slide-time">📸 Instant Handout</span>
          </div>
          <h2 class="slide-title">📌 Active Whiteboard Formulas</h2>
          <div class="parsed-latex-topic-content">
            ${fallbackHTML}
          </div>
        </div>
      `;
    }

    const finalHtml = buildCombinedPdfHtml({
      bookTitle,
      subTitle,
      studentName,
      grade,
      subject,
      combinedHtml,
    });

    const blob = new Blob([finalHtml], { type: "text/html;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Maestry_Lecture_Book_${subject.replace(/[^a-zA-Z0-9]/g, "_")}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  } catch (err) {
    console.error("Combined PDF export error:", err);
  }
}
