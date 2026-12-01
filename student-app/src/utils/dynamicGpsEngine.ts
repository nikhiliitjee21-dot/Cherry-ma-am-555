/**
 * Dynamic Personalized GPS Roadmap Engine for EDURACT Class 10 Maths
 * 
 * Pedagogical Logic:
 * 1. Takes user's 'First Board Exam Start Date' (e.g. 15 Feb 2027).
 * 2. Deducts a mandatory 1-Day Pre-Exam Buffer (student studies their 1st exam paper on that day).
 * 3. Dynamically calculates Available Maths Study Days (D).
 * 4. Proportionally partitions 30 Mother Blueprints across 4 strategic mastery clusters.
 * 5. Attaches real formatted calendar dates (e.g. "18 Jan – 24 Jan · 7 Days").
 * 6. Dynamically schedules Full-Length Mock Exams and daily time investments.
 */

import { DynamicGpsPlan, DynamicGpsPhase, DynamicGpsMock } from '../types/bootcampTypes';

const MONTH_NAMES = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
];

/**
 * Returns YYYY-MM-DD formatted string in local time without UTC offset drift
 */
export function toLocalDateStr(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/**
 * Formats a Date object to "D MMM" (e.g. "18 Jan") or "D MMM YYYY"
 */
export function formatCalendarDate(d: Date, includeYear = false): string {
  const day = d.getDate();
  const month = MONTH_NAMES[d.getMonth()];
  if (includeYear) {
    return `${day} ${month} ${d.getFullYear()}`;
  }
  return `${day} ${month}`;
}

/**
 * Adds integer number of days to a Date and returns a new Date
 */
export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

/**
 * Computes difference in calendar days between two dates (ignoring time)
 */
export function calendarDaysBetween(startDate: Date, endDate: Date): number {
  const start = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());
  const end = new Date(endDate.getFullYear(), endDate.getMonth(), endDate.getDate());
  const diffMs = end.getTime() - start.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}

/**
 * Normalizes input date string (YYYY-MM-DD) into a safe Date object at local midnight
 */
export function parseDateInput(dateStr: string): Date {
  if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    const fallback = new Date();
    fallback.setDate(fallback.getDate() + 30);
    return fallback;
  }
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d);
}

/**
 * Core Algorithm: Generates a 100% personalized GPS study plan tailored to the student's exam date.
 */
export function calculateDynamicGpsPlan(
  firstExamDateStr: string,
  baseDate: Date = new Date()
): DynamicGpsPlan {
  const today = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate());
  const examDate = parseDateInput(firstExamDateStr);

  const totalCalendarDays = Math.max(1, calendarDaysBetween(today, examDate));
  
  // 1-Day Pre-Exam Buffer: the day immediately preceding the first exam is reserved for Paper 1 prep
  const bufferDate = addDays(examDate, -1);
  const bufferDateStr = toLocalDateStr(bufferDate);

  // Available maths study days (strictly before the 1-day buffer)
  // Ensure a minimum of 3 days so the roadmap is always pedagogically viable
  const availableStudyDays = Math.max(3, totalCalendarDays - 1);

  // Daily target based on 30 Mother Blueprints
  const questionsPerDay = Math.max(1, Math.ceil(30 / availableStudyDays));

  // Daily time recommendation
  let dailyMinutes = 20;
  if (questionsPerDay === 2) {
    dailyMinutes = 35;
  } else if (questionsPerDay === 3) {
    dailyMinutes = 50;
  } else if (questionsPerDay >= 4) {
    dailyMinutes = Math.min(90, questionsPerDay * 20);
  }

  // Phase duration proportional distribution (Total = availableStudyDays)
  // Cluster ratios: P1 (25%), P2 (25%), P3 (30%), P4 (20%)
  let d1 = Math.max(1, Math.round(availableStudyDays * 0.25));
  let d2 = Math.max(1, Math.round(availableStudyDays * 0.25));
  let d3 = Math.max(1, Math.round(availableStudyDays * 0.30));
  let d4 = availableStudyDays - (d1 + d2 + d3);

  // Adjust if rounding caused d4 to be <= 0
  if (d4 < 1) {
    d4 = 1;
    if (d3 > 1) d3--;
    else if (d2 > 1) d2--;
    else if (d1 > 1) d1--;
  }

  // Calculate day ranges and calendar dates for each phase
  const phase1StartDay = 1;
  const phase1EndDay = d1;
  const phase1StartDate = today;
  const phase1EndDate = addDays(today, d1 - 1);

  const phase2StartDay = phase1EndDay + 1;
  const phase2EndDay = phase1EndDay + d2;
  const phase2StartDate = addDays(today, phase1EndDay);
  const phase2EndDate = addDays(today, phase2EndDay - 1);

  const phase3StartDay = phase2EndDay + 1;
  const phase3EndDay = phase2EndDay + d3;
  const phase3StartDate = addDays(today, phase2EndDay);
  const phase3EndDate = addDays(today, phase3EndDay - 1);

  const phase4StartDay = phase3EndDay + 1;
  const phase4EndDay = availableStudyDays;
  const phase4StartDate = addDays(today, phase3EndDay);
  const phase4EndDate = addDays(today, availableStudyDays - 1);

  const phases: DynamicGpsPhase[] = [
    {
      phaseNumber: 1,
      title: 'Foundation & High-Yield Algebra',
      focusTopics: 'Real Numbers, Polynomials, Linear Eq., Quadratic Eq.',
      targetMarks: '+16 Marks Guaranteed',
      startDay: phase1StartDay,
      endDay: phase1EndDay,
      durationDays: d1,
      startDateFormatted: formatCalendarDate(phase1StartDate),
      endDateFormatted: formatCalendarDate(phase1EndDate),
      archetypesCount: 8,
      dailyQuestions: questionsPerDay,
      badge: 'Step 1: Solid Base',
      description: 'Master guaranteed NCERT blueprints & eliminate early exam-sheet calculation traps.',
    },
    {
      phaseNumber: 2,
      title: 'Geometry & Theorem Proof Architecture',
      focusTopics: 'Triangles (BPT), Circles (Tangents), Coordinate Geometry',
      targetMarks: '+14 Marks Guaranteed',
      startDay: phase2StartDay,
      endDay: phase2EndDay,
      durationDays: d2,
      startDateFormatted: formatCalendarDate(phase2StartDate),
      endDateFormatted: formatCalendarDate(phase2EndDate),
      archetypesCount: 7,
      dailyQuestions: questionsPerDay,
      badge: 'Step 2: Proof Mastery',
      description: 'Step-marking proof templates for BPT, tangent lengths, and coordinate section formulas.',
    },
    {
      phaseNumber: 3,
      title: 'Trigonometry & Mensuration War Room',
      focusTopics: 'Trig Identities, Heights & Distances, Surface Areas & Volumes',
      targetMarks: '+33 Marks High-Yield',
      startDay: phase3StartDay,
      endDay: phase3EndDay,
      durationDays: d3,
      startDateFormatted: formatCalendarDate(phase3StartDate),
      endDateFormatted: formatCalendarDate(phase3EndDate),
      archetypesCount: 9,
      dailyQuestions: questionsPerDay,
      badge: 'Step 3: Score Multiplier',
      description: 'High-scoring 4-mark and 5-mark word problems with step-by-step diagram strategies.',
    },
    {
      phaseNumber: 4,
      title: 'Statistics, Probability & Board Rehearsals',
      focusTopics: 'Mean/Median/Mode, Empirical Probability, Case Studies',
      targetMarks: 'Final 70+ Locked',
      startDay: phase4StartDay,
      endDay: phase4EndDay,
      durationDays: d4,
      startDateFormatted: formatCalendarDate(phase4StartDate),
      endDateFormatted: formatCalendarDate(phase4EndDate),
      archetypesCount: 6,
      dailyQuestions: questionsPerDay,
      badge: 'Step 4: Board Ready',
      description: 'Zero-mistake formula execution for grouped statistics plus 3 full board timing simulations.',
    },
  ];

  // Dynamic Full-Length Mock Exam Scheduling
  // Mocks are strategically placed before the 1-Day Pre-Exam buffer
  const scheduledMocks: DynamicGpsMock[] = [];

  if (availableStudyDays >= 25) {
    // 3 Full-Length Mocks
    const m1Offset = Math.floor(availableStudyDays * 0.50);
    const m2Offset = Math.floor(availableStudyDays * 0.80);
    const m3Offset = Math.max(m2Offset + 1, availableStudyDays - 1); // 2 days before first exam

    const m1Date = addDays(today, m1Offset);
    const m2Date = addDays(today, m2Offset);
    const m3Date = addDays(today, m3Offset);

    scheduledMocks.push(
      {
        number: 1,
        name: 'Halfway Benchmark Mock',
        scheduledDateFormatted: formatCalendarDate(m1Date, true),
        daysBeforeFirstExam: calendarDaysBetween(m1Date, examDate),
        totalMarks: 80,
        duration: '3 Hours',
        description: 'Assesses Phase 1 & 2 retention and board step-marking discipline.',
      },
      {
        number: 2,
        name: 'Full Syllabus Speed Simulation',
        scheduledDateFormatted: formatCalendarDate(m2Date, true),
        daysBeforeFirstExam: calendarDaysBetween(m2Date, examDate),
        totalMarks: 80,
        duration: '3 Hours',
        description: 'Simulates strict 3-hour CBSE/State board conditions with negative-marking review.',
      },
      {
        number: 3,
        name: 'Final Board Dress Rehearsal',
        scheduledDateFormatted: formatCalendarDate(m3Date, true),
        daysBeforeFirstExam: calendarDaysBetween(m3Date, examDate),
        totalMarks: 80,
        duration: '3 Hours',
        description: 'Confidence-booster final rehearsal before you transition to Exam Paper 1 preparation.',
      }
    );
  } else if (availableStudyDays >= 12) {
    // 2 Full-Length Mocks
    const m1Offset = Math.floor(availableStudyDays * 0.55);
    const m2Offset = Math.max(m1Offset + 1, availableStudyDays - 1);

    const m1Date = addDays(today, m1Offset);
    const m2Date = addDays(today, m2Offset);

    scheduledMocks.push(
      {
        number: 1,
        name: 'Mid-Sprint Progress Check',
        scheduledDateFormatted: formatCalendarDate(m1Date, true),
        daysBeforeFirstExam: calendarDaysBetween(m1Date, examDate),
        totalMarks: 80,
        duration: '3 Hours',
        description: 'Pinpoints calculation leakage in high-frequency algebra and geometry proof questions.',
      },
      {
        number: 2,
        name: 'Final Board Dress Rehearsal',
        scheduledDateFormatted: formatCalendarDate(m2Date, true),
        daysBeforeFirstExam: calendarDaysBetween(m2Date, examDate),
        totalMarks: 80,
        duration: '3 Hours',
        description: 'Final full-length paper to lock speed and ensure calm composure under clock pressure.',
      }
    );
  } else {
    // 1 Intensive Mock (Fast-track)
    const m1Offset = Math.max(1, availableStudyDays - 1);
    const m1Date = addDays(today, m1Offset);

    scheduledMocks.push({
      number: 1,
      name: 'High-Yield Board Battle Simulation',
      scheduledDateFormatted: formatCalendarDate(m1Date, true),
      daysBeforeFirstExam: calendarDaysBetween(m1Date, examDate),
      totalMarks: 80,
      duration: '3 Hours',
      description: 'Comprehensive 80-mark drill targeting the 30 most recurring board question archetypes.',
    });
  }

  return {
    firstExamDateStr,
    bufferDateStr,
    totalCalendarDays,
    availableStudyDays,
    dailyMinutes,
    questionsPerDay,
    phases,
    scheduledMocks,
  };
}
