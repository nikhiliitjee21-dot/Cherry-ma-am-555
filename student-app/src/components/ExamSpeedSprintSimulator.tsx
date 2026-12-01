/**
 * ExamSpeedSprintSimulator.tsx
 * Backward-compatibility proxy for the refactored Student Practice & Exam Arena feature domain.
 * Points to: /src/features/student/practice-exam/ExamSpeedSprintSimulator.tsx
 */
export { ExamSpeedSprintSimulator, default } from "../features/student/practice-exam/ExamSpeedSprintSimulator";
export type {
  ExamSpeedSprintSimulatorProps,
  SpeedQuestion,
  ExamPacingProfile,
  SevenDayBoosterDay,
} from "../features/student/practice-exam/types";
export { SEVEN_DAY_BOOSTER_PLAN, EXAM_PACING_DATA } from "./sprint/sprintData";
