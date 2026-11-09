/**
 * Classroom & Blackboard Feature Domain
 * Barrel exports for student live classroom, chalkboard rendering, and math/vector visualizers.
 */
export { ClassroomBoard } from "./ClassroomBoard";
export { ChalkTypewriter } from "./ChalkTypewriter";
export { VectorDisplay } from "./VectorDisplay";
export { AnimatedChalkboardGraph } from "./AnimatedChalkboardGraph";

// Sub-components re-exports
export { ChalkboardTopicBlock } from "../../../components/board/ChalkboardTopicBlock";
export { PreClassClassroomHub } from "../../../components/board/PreClassClassroomHub";
export { TeachingPhaseTracker } from "../../../components/board/TeachingPhaseTracker";
export {
  BoardReadyPreClass,
  BoardConnectingState,
  DocumentSyncState,
} from "../../../components/board/BoardEmptyStates";

// Hooks re-exports
export { useAmbientSynth } from "../../../components/board/useAmbientSynth";
export { useBoardSyncAndScroll } from "../../../components/board/useBoardSyncAndScroll";
export { useChalkCanvas } from "../../../components/board/useChalkCanvas";
export { useChalkTypewriter } from "../../../components/chalkTypewriter/useChalkTypewriter";
export { useVectorScribble } from "../../../components/vectorDisplay/useVectorScribble";
export { useGraphAnimation } from "../../../components/chalkboardGraph/useGraphAnimation";

// Types & Static Data re-exports
export * from "./types";
