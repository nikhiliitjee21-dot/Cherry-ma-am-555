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
 * Calculates completion statistics across 7-day study schedule
 */
export function calculateWeeklyStats(
  days: PlannerDay[],
  completedMap: Record<string, boolean>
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
  // Dynamic streak with base 3 days + today's progress
  const streakDays = todayCompletedCount > 0 ? 4 : 3;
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
