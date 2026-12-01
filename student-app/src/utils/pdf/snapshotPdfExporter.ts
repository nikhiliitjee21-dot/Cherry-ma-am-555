/**
 * snapshotPdfExporter.ts
 * High-fidelity PDF & Image export utility for Classroom Blackboard lecture screenshots.
 * Ensures 100% exact visual reproduction of the classroom chalkboard in print-ready A4 PDF format.
 */
// @ts-ignore
import html2pdf from "html2pdf.js";
import { BoardSnapshot } from "../../components/account/accountTypes";

export interface SnapshotPdfExportOptions {
  filename?: string;
  studentName?: string;
}

/**
 * Downloads the exact, untouched high-resolution image of the blackboard screenshot
 */
export function downloadSnapshotImage(snapshot: BoardSnapshot, customFilename?: string): boolean {
  if (!snapshot.imgData) {
    console.warn("No imgData available on snapshot to download");
    return false;
  }

  try {
    const link = document.createElement("a");
    const sanitizedTitle = (snapshot.topicTitle || "Blackboard_Lecture")
      .replace(/[^a-zA-Z0-9_-]/g, "_")
      .slice(0, 40);
    const dateStr = new Date().toISOString().slice(0, 10);
    const filename = customFilename || `${sanitizedTitle}_Chalkboard_${dateStr}.jpg`;

    link.href = snapshot.imgData;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return true;
  } catch (error) {
    console.error("Failed to download snapshot image:", error);
    return false;
  }
}

/**
 * Exports the exact blackboard lecture screenshot into a crisp, print-ready A4 PDF
 */
export async function exportSnapshotToPdf(
  snapshot: BoardSnapshot,
  options?: SnapshotPdfExportOptions
): Promise<boolean> {
  if (!snapshot.imgData) {
    console.warn("No imgData found on snapshot for PDF export");
    return false;
  }

  const sanitizedTitle = (snapshot.topicTitle || "Classroom_Lecture")
    .replace(/[^a-zA-Z0-9_-]/g, "_")
    .slice(0, 40);
  const dateStr = new Date().toISOString().slice(0, 10);
  const defaultFilename = `${sanitizedTitle}_Blackboard_Notes_${dateStr}.pdf`;
  const filename = options?.filename || defaultFilename;

  // Format date display
  const formattedDate = snapshot.timestamp?.toDate
    ? snapshot.timestamp.toDate().toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : snapshot.timestamp
    ? new Date(snapshot.timestamp).toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : new Date().toLocaleDateString();

  // Create offscreen container formatted for A4
  const container = document.createElement("div");
  container.style.position = "fixed";
  container.style.top = "-9999px";
  container.style.left = "-9999px";
  container.style.width = "794px"; // Standard A4 width at 96 DPI
  container.style.backgroundColor = "#091412"; // Chalkboard dark theme
  container.style.color = "#f8fafc";
  container.style.fontFamily = "system-ui, -apple-system, sans-serif";
  container.style.padding = "28px 32px";
  container.style.boxSizing = "border-box";

  container.innerHTML = `
    <div style="display: flex; flex-direction: column; gap: 18px; width: 100%;">
      <!-- Academic Header -->
      <div style="display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #1e3a34; padding-bottom: 14px;">
        <div>
          <div style="display: flex; align-items: center; gap: 8px;">
            <span style="font-size: 11px; font-weight: 800; font-family: monospace; text-transform: uppercase; background-color: #044337; color: #a7f3d0; padding: 2px 8px; border-radius: 4px; border: 1px solid #065f46;">
              ${snapshot.subject || "Classroom Lecture"}
            </span>
            <span style="font-size: 11px; color: #94a3b8; font-weight: 600;">
              CBSE Class 10
            </span>
          </div>
          <h1 style="margin: 6px 0 2px 0; font-size: 18px; font-weight: 900; color: #f1f5f9; letter-spacing: -0.3px;">
            ${snapshot.topicTitle || "Classroom Blackboard Notes"}
          </h1>
        </div>
        <div style="text-align: right; font-size: 11px; color: #64748b; font-family: monospace;">
          <div>Session Date: <span style="color: #cbd5e1; font-weight: bold;">${formattedDate}</span></div>
          <div style="margin-top: 2px;">Classroom Archive</div>
        </div>
      </div>

      <!-- Exact Blackboard Screenshot -->
      <div style="border-radius: 12px; overflow: hidden; border: 2px solid #1e3a34; background-color: #030a08; box-shadow: 0 4px 14px rgba(0,0,0,0.5);">
        <img
          src="${snapshot.imgData}"
          alt="Blackboard Lecture Screenshot"
          style="width: 100%; height: auto; display: block; object-fit: contain;"
        />
      </div>

      <!-- Description / Blackboard Formulations -->
      ${
        snapshot.description
          ? `
        <div style="background-color: #0c1a17; border: 1px solid #193831; border-radius: 8px; padding: 10px 14px; font-size: 11px; color: #94a3b8; line-height: 1.5;">
          <span style="font-weight: bold; color: #34d399; margin-right: 6px;">Lecture Formulation:</span>
          <span>${snapshot.description}</span>
        </div>
      `
          : ""
      }

      <!-- Document Footer -->
      <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #142a25; padding-top: 10px; font-size: 10px; color: #475569; font-family: monospace;">
        <span>Cherry AI Classroom • Verified Blackboard Slide</span>
        <span>Page 1 of 1</span>
      </div>
    </div>
  `;

  document.body.appendChild(container);

  try {
    const opt = {
      margin: [8, 8, 8, 8] as [number, number, number, number],
      filename,
      image: { type: "jpeg" as const, quality: 1.0 },
      html2canvas: {
        scale: 2,
        useCORS: true,
        backgroundColor: "#091412",
        logging: false,
      },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" as const },
    };

    await html2pdf().from(container).set(opt).save();
    return true;
  } catch (error) {
    console.error("PDF export failed:", error);
    // Fallback: direct download of the image
    downloadSnapshotImage(snapshot, filename.replace(/\.pdf$/i, ".jpg"));
    return false;
  } finally {
    if (document.body.contains(container)) {
      document.body.removeChild(container);
    }
  }
}
