/**
 * types.ts
 * Unified Type Definitions for Admin Overview, Analytics & System Specs Domain
 */
import type React from "react";
import type { AdminTabType, StudentCRMRecord } from "../core/types";

export type { AdminTabType, StudentCRMRecord };

export interface AdminAnalyticsSummary {
  avgAccuracy: number;
  totalSessions: number;
  totalQuizzes: number;
}

export interface AdminOverviewTabProps {
  adminEmail: string;
  currentUser: any;
  studentsCount: number;
  analyticsSummary: AdminAnalyticsSummary;
  setActiveTab: (tab: AdminTabType) => void;
}

export interface AdminAnalyticsTabProps {
  students: StudentCRMRecord[];
}

export interface AdminAccessTabProps {
  adminList: string[];
  newAdminEmail: string;
  setNewAdminEmail: (val: string) => void;
  onAddAdmin: (e: React.FormEvent) => void;
  onRemoveAdmin: (email: string) => void;
}
