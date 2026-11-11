/**
 * triggerToActionTypes.ts
 * Data contracts for Tool 2: Exam Hall Trigger-to-Action Cheat Code Map.
 */

export type TriggerCategory =
  | "Algebra"
  | "Geometry"
  | "Trigonometry"
  | "Mensuration"
  | "Coordinate Geometry"
  | "Number Systems"
  | "Statistics & Probability"
  | "Physics"
  | "Chemistry"
  | "Biology"
  | "General";

export interface TriggerToActionItem {
  id: string;
  chapterName: string;
  category: TriggerCategory;
  triggerPhrase: string; // Exact trigger word or condition in the question
  immediateFirstStep: string; // The exact first line or diagram to draw immediately
  diagramSketchGuide?: string; // Guidance for what diagram/figure to draw
  coreFormulaOrTheorem: string; // Core formula or theorem (LaTeX or concise notation)
  commonExaminerTrap?: string; // Common mistake or twist trap
  marksTypical?: string; // e.g., "1M", "2M", "3M", "4M", "5M"
  frequencyLevel?: "Guaranteed Every Year" | "Very High (8/10 Yrs)" | "High (5-7/10 Yrs)" | "Moderate";
}

export interface TriggerToActionReport {
  subject: string;
  grade: string;
  board: string;
  academicYear?: string;
  yearsSpan?: string;
  executiveMnemonicAdvice: string;
  totalTriggersCount: number;
  chaptersCount: number;
  categories: string[];
  triggers: TriggerToActionItem[];
}
