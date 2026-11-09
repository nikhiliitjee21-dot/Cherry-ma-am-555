/**
 * boardDraftHelper.ts
 * Helper to generate and encapsulate chalkboard auto-save PDF drafts.
 * Strict < 300 LOC, 100% modular.
 */
import { exportChalkboardPdf } from "./boardPdfExport";
import { AutoSavedDraft } from "./boardTypes";

export async function createAutoSavedDraft(
  primaryColor: string,
  reason: string
): Promise<AutoSavedDraft | null> {
  const timestampStr = new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  const filename = `Session_Auto_Draft_${Date.now()}.pdf`;

  const pdfBlob = await exportChalkboardPdf(primaryColor, filename);
  if (pdfBlob && pdfBlob instanceof Blob) {
    const blobUrl = URL.createObjectURL(pdfBlob);
    return {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: timestampStr,
      topicTitle: reason,
      blobUrl,
      filename: `Cherry_Classroom_Whiteboard_Draft_${timestampStr.replace(/[:\s]/g, "_")}.pdf`,
    };
  }
  return null;
}
