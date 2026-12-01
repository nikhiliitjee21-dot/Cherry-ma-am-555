/**
 * Types and formatting utilities for PDF and HTML study material export.
 */

export const formatDate = (ts: any): string => {
  if (!ts) return "Just now";
  try {
    const date = ts.toDate ? ts.toDate() : new Date(ts);
    return date.toLocaleDateString([], {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "Saved Topic";
  }
};

export interface ExportSessionPDFOptions {
  sess?: any;
  sessionId?: string;
  topics?: string[];
  topicBoardsContent?: Record<string, string>;
  customBoardContent?: string;
  subject?: string;
  grade?: any;
  board?: string;
  studentName?: string;
}

export interface ExportSnapshotPDFOptions {
  sessionTitle: string;
  latexContent: string;
  timestampStr?: string;
  subject?: string;
  topics?: string[];
  grade?: any;
  board?: string;
  studentName?: string;
}

export interface ExportCombinedPDFOptions {
  allSnapshots?: any[];
  subject?: string;
  grade?: any;
  board?: string;
  studentName?: string;
  pastSessions?: any[];
  topics?: string[];
  topicBoardsContent?: Record<string, string>;
  customBoardContent?: string;
  sessionId?: string;
}
