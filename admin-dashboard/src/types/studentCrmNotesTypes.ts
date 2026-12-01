/**
 * studentCrmNotesTypes.ts
 * Data contracts for Admin Internal CRM Notes & Academic Intervention (< 50 LOC)
 */

export type CrmNoteTag =
  | "academic_intervention"
  | "payment_followup"
  | "parent_query"
  | "technical_issue"
  | "general";

export type CrmNotePriority = "normal" | "high" | "urgent";

export interface StudentCrmNote {
  id: string;
  studentId: string;
  studentName?: string;
  authorEmail: string;
  authorName: string;
  tag: CrmNoteTag;
  content: string;
  priority: CrmNotePriority;
  followUpDate?: string;
  createdAt: number;
}
