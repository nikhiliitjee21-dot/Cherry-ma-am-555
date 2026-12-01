/**
 * Blackboard Snapshot Engine (Modular Orchestrator)
 * Re-exports core snapshot capture, canvas generation, validation, and storage functions.
 */

export * from "./snapshot/snapshotTypes";
export { isBoardContentComplete } from "./snapshot/boardContentValidator";
export { detectSubjectForSnapshot } from "./snapshot/subjectDetector";
export { generateFallbackChalkboardImage } from "./snapshot/canvasChalkboardGenerator";
export { saveSnapshotToLocalStorage, syncSnapshotToFirestore } from "./snapshot/snapshotStorage";
export { captureClassroomSnapshot } from "./snapshot/captureClassroomSnapshot";
