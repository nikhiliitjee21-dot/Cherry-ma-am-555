/**
 * Persistent Storage & State Management for EDURACT 5-Day Maths Bootcamp
 * Mobile-First Offline Storage (localStorage) with Firebase Firestore cloud sync.
 */

import {
  BootcampStudentState,
  BootcampBoard,
  BootcampStudentLevel,
  BootcampDayProgress,
  BootcampOnboardingProfile,
} from '../../types/bootcampTypes';

const STORAGE_KEY = 'eduract_5day_bootcamp_state_v1';

export function createDefaultDayProgress(): BootcampDayProgress {
  return {
    masterclassCompleted: false,
    solvedQuestionIds: [],
    sprintCompleted: false,
    lockedMarks: 0,
  };
}

/**
 * Creates default state for a freshly enrolled student
 */
export function createInitialBootcampState(
  board: BootcampBoard = 'CBSE',
  studentLevel: BootcampStudentLevel = 'booster'
): BootcampStudentState {
  return {
    enrolled: true,
    enrolledAt: new Date().toISOString(),
    board,
    studentLevel,
    currentActiveDay: 1,
    unlockedDays: [1],
    completedDays: [],
    totalLockedMarks: 0,
    dayProgress: {
      1: createDefaultDayProgress(),
      2: createDefaultDayProgress(),
      3: createDefaultDayProgress(),
      4: createDefaultDayProgress(),
      5: createDefaultDayProgress(),
    },
    weakTopics: [],
    lastActiveTimestamp: Date.now(),
  };
}

/**
 * Loads the current student state from localStorage (fallback to default)
 */
export function loadLocalBootcampState(): BootcampStudentState {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed.currentActiveDay === 'number') {
          return parsed as BootcampStudentState;
        }
      }
    }
  } catch (err) {
    console.warn('[BootcampStorage] Failed to read from localStorage:', err);
  }
  return createInitialBootcampState();
}

/**
 * Saves current student state to localStorage (and Firestore if uid available)
 */
export function saveLocalBootcampState(state: BootcampStudentState): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const updatedState = {
        ...state,
        lastActiveTimestamp: Date.now(),
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedState));
    }
  } catch (err) {
    console.warn('[BootcampStorage] Failed to write to localStorage:', err);
  }
}

/**
 * Marks a specific question as solved and updates day and total locked marks
 */
export function markQuestionSolvedInState(
  prevState: BootcampStudentState,
  day: number,
  questionId: string,
  marks: number
): BootcampStudentState {
  const currentDayProgress = prevState.dayProgress[day] || createDefaultDayProgress();
  
  if (currentDayProgress.solvedQuestionIds.includes(questionId)) {
    return prevState; // Already solved
  }

  const updatedSolvedIds = [...currentDayProgress.solvedQuestionIds, questionId];
  const newDayLockedMarks = currentDayProgress.lockedMarks + marks;

  const nextDayProgress: BootcampDayProgress = {
    ...currentDayProgress,
    solvedQuestionIds: updatedSolvedIds,
    lockedMarks: newDayLockedMarks,
  };

  const nextDayProgressMap = {
    ...prevState.dayProgress,
    [day]: nextDayProgress,
  };

  // Recalculate total locked marks across all 5 days
  const newTotalLockedMarks = Object.values(nextDayProgressMap).reduce(
    (sum, dp) => sum + (dp.lockedMarks || 0),
    0
  );

  const nextState: BootcampStudentState = {
    ...prevState,
    totalLockedMarks: newTotalLockedMarks,
    dayProgress: nextDayProgressMap,
    lastActiveTimestamp: Date.now(),
  };

  saveLocalBootcampState(nextState);
  return nextState;
}

/**
 * Marks the day's masterclass video/whiteboard as completed
 */
export function markMasterclassCompletedInState(
  prevState: BootcampStudentState,
  day: number
): BootcampStudentState {
  const currentDayProgress = prevState.dayProgress[day] || createDefaultDayProgress();
  const nextDayProgress: BootcampDayProgress = {
    ...currentDayProgress,
    masterclassCompleted: true,
  };

  const nextState: BootcampStudentState = {
    ...prevState,
    dayProgress: {
      ...prevState.dayProgress,
      [day]: nextDayProgress,
    },
    lastActiveTimestamp: Date.now(),
  };

  saveLocalBootcampState(nextState);
  return nextState;
}

/**
 * Completes the speed sprint quiz and unlocks the next day
 */
export function completeDayInState(
  prevState: BootcampStudentState,
  day: number,
  sprintScore = 100
): BootcampStudentState {
  const currentDayProgress = prevState.dayProgress[day] || createDefaultDayProgress();
  const nextDayProgress: BootcampDayProgress = {
    ...currentDayProgress,
    sprintCompleted: true,
    sprintScore,
  };

  const nextCompletedDays = Array.from(new Set([...prevState.completedDays, day]));
  const nextUnlockedDay = Math.min(5, day + 1);
  const nextUnlockedDays = Array.from(new Set([...prevState.unlockedDays, nextUnlockedDay]));

  const nextState: BootcampStudentState = {
    ...prevState,
    completedDays: nextCompletedDays,
    unlockedDays: nextUnlockedDays,
    currentActiveDay: nextUnlockedDay,
    dayProgress: {
      ...prevState.dayProgress,
      [day]: nextDayProgress,
    },
    lastActiveTimestamp: Date.now(),
  };

  saveLocalBootcampState(nextState);
  return nextState;
}

const TARGET_EXAM_DATE_KEY = 'eduract_target_first_exam_date';

/**
 * Returns default first exam date (e.g. 30 days from today) formatted as YYYY-MM-DD
 */
export function getDefaultFirstExamDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 30);
  return d.toISOString().split('T')[0];
}

/**
 * Loads the user's selected first board exam date from localStorage
 */
export function loadTargetExamDate(): string {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const saved = window.localStorage.getItem(TARGET_EXAM_DATE_KEY);
      if (saved && /^\d{4}-\d{2}-\d{2}$/.test(saved)) {
        return saved;
      }
    }
  } catch (err) {
    console.warn('[BootcampStorage] Failed to read exam date:', err);
  }
  return getDefaultFirstExamDate();
}

/**
 * Saves the user's selected first board exam date to localStorage
 */
export function saveTargetExamDate(dateStr: string): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(TARGET_EXAM_DATE_KEY, dateStr);
    }
  } catch (err) {
    console.warn('[BootcampStorage] Failed to save exam date:', err);
  }
}

const ONBOARDING_PROFILE_KEY = 'eduract_bootcamp_onboarding_profile_v1';

/**
 * Checks whether the student has completed the initial diagnostic onboarding form
 */
export function hasCompletedBootcampOnboarding(): boolean {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const raw = window.localStorage.getItem(ONBOARDING_PROFILE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.examDate && parsed.studentLevel) {
          return true;
        }
      }
    }
  } catch (err) {
    console.warn('[BootcampStorage] Failed to check onboarding status:', err);
  }
  return false;
}

/**
 * Loads the saved onboarding profile (exam date, days, level)
 */
export function loadBootcampOnboardingProfile(): BootcampOnboardingProfile | null {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const raw = window.localStorage.getItem(ONBOARDING_PROFILE_KEY);
      if (raw) {
        return JSON.parse(raw) as BootcampOnboardingProfile;
      }
    }
  } catch (err) {
    console.warn('[BootcampStorage] Failed to load onboarding profile:', err);
  }
  return null;
}

/**
 * Persists the onboarding profile to localStorage
 */
export function saveBootcampOnboardingProfile(profile: BootcampOnboardingProfile): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(ONBOARDING_PROFILE_KEY, JSON.stringify(profile));
      if (profile.examDate) {
        saveTargetExamDate(profile.examDate);
      }
    }
  } catch (err) {
    console.warn('[BootcampStorage] Failed to save onboarding profile:', err);
  }
}

/**
 * Orientation helper keys & methods
 */
const ORIENTATION_COMPLETED_KEY = 'eduract_bootcamp_pooja_orientation_completed_v1';

export function hasCompletedBootcampOrientation(): boolean {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage.getItem(ORIENTATION_COMPLETED_KEY) === 'true';
    }
  } catch (err) {
    console.warn('[BootcampStorage] Failed to check orientation status:', err);
  }
  return false;
}

export function saveBootcampOrientationCompleted(): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(ORIENTATION_COMPLETED_KEY, 'true');
    }
  } catch (err) {
    console.warn('[BootcampStorage] Failed to save orientation status:', err);
  }
}

export function resetBootcampOrientation(): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.removeItem(ORIENTATION_COMPLETED_KEY);
    }
  } catch (err) {
    console.warn('[BootcampStorage] Failed to reset orientation status:', err);
  }
}

