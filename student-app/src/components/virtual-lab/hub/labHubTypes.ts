/**
 * labHubTypes.ts
 * Types and interfaces for the Stem Lab Hub Command Center.
 * Mobile-First native design system, strict < 100 LOC.
 */

export type LabMode = "hub" | "ready" | "custom_ai" | "visualiser";

export interface LabHubLandingViewProps {
  onSelectMode: (mode: "ready" | "custom_ai" | "visualiser") => void;
  studentGrade?: string;
  studentSubject?: string;
  readyCount?: number;
  customSimCount?: number;
}
