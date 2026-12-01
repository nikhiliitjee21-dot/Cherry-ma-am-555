/**
 * chalkAnnotationTypes.ts
 * Type definitions for dynamic teacher blackboard annotations (circles, boxes, underlines).
 *
 * Strict < 40 LOC, 100% modular.
 */

export type ChalkAnnotationColor = "amber" | "emerald" | "rose" | "sky";
export type ChalkAnnotationShape = "circle" | "box" | "underline";

export interface ChalkAnnotationItem {
  id: string;
  term: string;
  color: ChalkAnnotationColor;
  shape: ChalkAnnotationShape;
  label?: string;
  createdAt: number;
  expiresAt: number;
}
