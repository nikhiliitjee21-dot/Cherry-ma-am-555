import { LabExperiment } from "./labTypes";

/**
 * Extracts numeric grade from varying string formats:
 * "Class 6", "Class 6th", "Grade 6", "6", "6th" -> 6
 */
export function extractGradeNumber(gradeStr?: string): number | null {
  if (!gradeStr) return null;
  const match = gradeStr.match(/\b(1[0-2]|[1-9])\b/);
  if (match) {
    return parseInt(match[1], 10);
  }
  return null;
}

/**
 * Returns canonical display string: "Class 6"
 */
export function formatStandardGrade(gradeStr?: string): string {
  const num = extractGradeNumber(gradeStr);
  return num ? `Class ${num}` : (gradeStr || "Class 8");
}

/**
 * Checks whether an item's grade restrictions strictly match the student's class standard.
 */
export function isGradeItemMatching(
  grades?: string[],
  studentGrade?: string
): boolean {
  if (!grades || grades.length === 0) return true;

  const studentGradeNum = extractGradeNumber(studentGrade);
  if (studentGradeNum === null) {
    const normalizedTarget = (studentGrade || "Class 8").toLowerCase().trim();
    return grades.some((g) => g.toLowerCase().trim() === normalizedTarget);
  }

  return grades.some((g) => {
    const itemGradeNum = extractGradeNumber(g);
    return itemGradeNum === studentGradeNum;
  });
}

/**
 * Checks whether an experiment strictly matches the student's class standard.
 * Custom AI sims are always accessible to the student who created them.
 */
export function isExperimentMatchingGrade(
  exp: LabExperiment,
  studentGrade?: string
): boolean {
  // 1. Always retain custom student AI simulations
  if (exp.isCustomAISim) return true;

  // 2. Strict grade check
  return isGradeItemMatching(exp.grades, studentGrade);
}

/**
 * Strictly filters numerical templates according to the student's grade standard.
 */
export function filterTemplatesByGrade<T extends { grades?: string[] }>(
  templates: T[],
  studentGrade?: string
): T[] {
  return templates.filter((tpl) => isGradeItemMatching(tpl.grades, studentGrade));
}

/**
 * Strictly filters experiments to only those corresponding to the student's grade standard.
 * Eliminates cross-class leakage completely.
 */
export function filterExperimentsByGrade(
  experiments: LabExperiment[],
  studentGrade?: string
): LabExperiment[] {
  return experiments.filter((exp) => isExperimentMatchingGrade(exp, studentGrade));
}

/**
 * Resolves the active selected experiment safely for the student's grade standard.
 * If the current selected experiment does not belong to the student's class,
 * automatically falls back to the first valid experiment of their grade.
 */
export function resolveGradeSafeExperiment(
  experiments: LabExperiment[],
  studentGrade?: string,
  preferredExpId?: string
): LabExperiment | null {
  const gradeFiltered = filterExperimentsByGrade(experiments, studentGrade);
  if (gradeFiltered.length === 0) {
    return experiments[0] || null;
  }

  if (preferredExpId) {
    const found = gradeFiltered.find((e) => e.id === preferredExpId);
    if (found) return found;
  }

  return gradeFiltered[0];
}
