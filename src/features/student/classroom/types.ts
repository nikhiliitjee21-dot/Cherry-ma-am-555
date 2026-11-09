/**
 * types.ts
 * Unified Type Definitions for Classroom & Blackboard Domain
 */
export type {
  ClassroomBoardProps,
  ChalkboardTopicBlockProps,
  AutoSavedDraft,
  MotivationalThought,
} from "../../../components/board/boardTypes";

export {
  DAILY_MOTIVATIONAL_THOUGHTS,
  getDetectedSubject,
} from "../../../components/board/boardTypes";

export type { ChalkTypewriterProps } from "../../../components/chalkTypewriter/types";
export type { VectorDisplayProps, RenderMode } from "../../../components/vectorDisplay/types";
export type { PlotPoint, CurrentMetrics, EquationsHtml } from "../../../components/chalkboardGraph/types";
