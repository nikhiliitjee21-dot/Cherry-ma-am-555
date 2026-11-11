/**
 * plannerUtils.ts
 * Helper utilities for Study Planner calculations, completion rates, and streak tracking.
 */
import { PlannerDay } from "../macro/plannerData";

export interface PlannerWeeklyStats {
  totalTasks: number;
  completedCount: number;
  percent: number;
  todayCompletedCount: number;
  todayTotalCount: number;
  streakDays: number;
  earnedXp: number;
}

/**
 * Returns 0 for Monday, 1 for Tuesday, ..., 6 for Sunday
 */
export function getTodayDayIndex(): number {
  const day = new Date().getDay(); // 0 is Sunday, 1 is Monday ...
  return day === 0 ? 6 : day - 1;
}

/**
 * Records activity timestamp for authentic streak tracking
 */
export function recordPlannerActivityDate(): void {
  if (typeof window === "undefined") return;
  try {
    const today = new Date().toISOString().split("T")[0];
    const key = "cherry_study_activity_dates";
    const saved = localStorage.getItem(key);
    const dates: string[] = saved ? JSON.parse(saved) : [];
    if (!dates.includes(today)) {
      dates.push(today);
      if (dates.length > 90) dates.shift();
      localStorage.setItem(key, JSON.stringify(dates));
    }
  } catch (_) {}
}

/**
 * Calculates genuine consecutive active study streak based on actual session dates and planner activity
 */
export function calculateRealStreak(
  pastSessions?: any[],
  isTodayActive: boolean = false
): number {
  if (typeof window === "undefined") return isTodayActive ? 1 : 0;
  try {
    const dateSet = new Set<string>();

    // 1. Stored planner activity dates
    const saved = localStorage.getItem("cherry_study_activity_dates");
    if (saved) {
      const dates: string[] = JSON.parse(saved);
      dates.forEach((d) => dateSet.add(d));
    }

    // 2. Dates from past student classroom sessions
    if (Array.isArray(pastSessions)) {
      pastSessions.forEach((s) => {
        const raw = s.timestamp || s.date || s.createdAt;
        if (raw) {
          const dStr = new Date(raw).toISOString().split("T")[0];
          dateSet.add(dStr);
        }
      });
    }

    const todayStr = new Date().toISOString().split("T")[0];
    if (isTodayActive) {
      dateSet.add(todayStr);
    }

    if (dateSet.size === 0) return 0;

    // Check consecutive days starting from today or yesterday
    const currentCheck = new Date();
    // If today hasn't had activity, check if yesterday was active
    if (!dateSet.has(todayStr)) {
      currentCheck.setDate(currentCheck.getDate() - 1);
      const yesterdayStr = currentCheck.toISOString().split("T")[0];
      if (!dateSet.has(yesterdayStr)) {
        return 0; // Streak broken
      }
    }

    let streak = 0;
    while (true) {
      const dStr = currentCheck.toISOString().split("T")[0];
      if (dateSet.has(dStr)) {
        streak += 1;
        currentCheck.setDate(currentCheck.getDate() - 1);
      } else {
        break;
      }
    }

    return streak;
  } catch (_) {
    return isTodayActive ? 1 : 0;
  }
}

/**
 * Calculates completion statistics across 7-day study schedule with authentic streak and XP
 */
export function calculateWeeklyStats(
  days: PlannerDay[],
  completedMap: Record<string, boolean>,
  pastSessions?: any[]
): PlannerWeeklyStats {
  let totalTasks = 0;
  let completedCount = 0;

  days.forEach((d) => {
    d.tasks.forEach((t) => {
      totalTasks += 1;
      if (completedMap[t.id]) {
        completedCount += 1;
      }
    });
  });

  const todayIndex = getTodayDayIndex();
  const todayPlan = days[todayIndex] || days[0];
  let todayCompletedCount = 0;
  const todayTotalCount = todayPlan?.tasks?.length || 0;

  todayPlan?.tasks?.forEach((t) => {
    if (completedMap[t.id]) {
      todayCompletedCount += 1;
    }
  });

  const percent = totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;
  const isTodayActive = todayCompletedCount > 0;
  const streakDays = calculateRealStreak(pastSessions, isTodayActive);
  const earnedXp = completedCount * 35;

  return {
    totalTasks,
    completedCount,
    percent,
    todayCompletedCount,
    todayTotalCount,
    streakDays,
    earnedXp,
  };
}

/**
 * Returns subject-scoped localStorage key to prevent cross-subject progress bleed
 */
export function getPlannerStorageKey(subject?: string): string {
  const normalized = (subject || "Mathematics")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "_");
  return `cherry_study_planner_tasks_${normalized}`;
}

/**
 * Safely loads planner tasks for a specific subject with legacy fallback
 */
export function loadPlannerTasks(subject?: string): Record<string, boolean> {
  if (typeof window === "undefined") return {};
  try {
    const key = getPlannerStorageKey(subject);
    const saved = localStorage.getItem(key);
    if (saved) return JSON.parse(saved);

    // Backward compatibility: If no subject-specific key exists yet, check legacy un-scoped key
    const legacy = localStorage.getItem("cherry_study_planner_tasks");
    if (legacy && (!subject || subject.toLowerCase().includes("math"))) {
      return JSON.parse(legacy);
    }
    return {};
  } catch (_) {
    return {};
  }
}

/**
 * Safely saves planner tasks for a specific subject
 */
export function savePlannerTasks(
  subject: string | undefined,
  tasks: Record<string, boolean>
): void {
  if (typeof window === "undefined") return;
  try {
    const key = getPlannerStorageKey(subject);
    localStorage.setItem(key, JSON.stringify(tasks));
  } catch (_) {}
}

/**
 * Returns current ISO week identifier (e.g. "2026-W46")
 */
export function getCurrentIsoWeek(): string {
  const now = new Date();
  const d = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, "0")}`;
}

/**
 * Returns formatted Monday to Sunday date range for current week
 */
export function getCurrentWeekDateRange(isEnglish = false): string {
  const now = new Date();
  const day = now.getDay(); // 0 is Sun, 1 is Mon...
  const diffToMonday = day === 0 ? -6 : 1 - day;
  const monday = new Date(now);
  monday.setDate(now.getDate() + diffToMonday);
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);

  const options: Intl.DateTimeFormatOptions = { month: "short", day: "numeric" };
  const monStr = monday.toLocaleDateString(isEnglish ? "en-US" : "hi-IN", options);
  const sunStr = sunday.toLocaleDateString(isEnglish ? "en-US" : "hi-IN", options);
  return `${monStr} – ${sunStr}`;
}

/**
 * Retrieves the saved week ID for a subject
 */
export function getSavedPlannerWeek(subject?: string): string | null {
  if (typeof window === "undefined") return null;
  try {
    const key = `cherry_study_planner_week_${(subject || "Mathematics").trim().toLowerCase().replace(/[^a-z0-9]/g, "_")}`;
    return localStorage.getItem(key);
  } catch (_) {
    return null;
  }
}

/**
 * Saves the active week ID for a subject
 */
export function savePlannerWeek(subject: string | undefined, weekIso: string): void {
  if (typeof window === "undefined") return;
  try {
    const key = `cherry_study_planner_week_${(subject || "Mathematics").trim().toLowerCase().replace(/[^a-z0-9]/g, "_")}`;
    localStorage.setItem(key, weekIso);
  } catch (_) {}
}

/**
 * Clears checklist tasks and sets active week to current ISO week
 */
export function resetPlannerWeek(subject: string | undefined): void {
  if (typeof window === "undefined") return;
  try {
    savePlannerTasks(subject, {});
    savePlannerWeek(subject, getCurrentIsoWeek());
  } catch (_) {}
}
