/**
 * studentNotificationTypes.ts
 * Type definitions for Direct 1:1 Student Notifications sent by Admin (< 50 LOC)
 */

export type StudentNotificationType =
  | "utr_issue"
  | "general"
  | "academic_praise"
  | "subscription"
  | "inactivity_warning"
  | "support_reply";

export interface StudentPrivateNotification {
  id: string;
  studentId: string;
  studentName?: string;
  studentEmail?: string;
  title: string;
  message: string;
  type: StudentNotificationType;
  actionText?: string;
  actionLink?: string;
  isRead: boolean;
  senderName: string;
  senderEmail: string;
  createdAt: number;
  readAt?: number;
}
