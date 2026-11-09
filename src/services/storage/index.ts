/**
 * index.ts
 * Barrel re-export for modular offline storage services.
 * Strict < 300 LOC Modular Architecture Policy compliant.
 */

export * from "./indexedDbCore";
export * from "./profileStorageService";
export * from "./classroomStorageService";
export * from "./offlineSyncQueue";
export * from "./backgroundSyncManager";
