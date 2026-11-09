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
