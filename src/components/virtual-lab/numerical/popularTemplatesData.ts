/**
 * popularTemplatesData.ts
 * Curated repository of Physics Numerical Simulation Templates.
 * Aggregates Middle School (Class 6-8) and Senior (Class 11-12) presets cleanly.
 * Strict < 70 LOC, 100% modular.
 */
import { MIDDLE_SCHOOL_NUMERICAL_TEMPLATES } from "./middleSchoolTemplatesData";
import { SENIOR_NUMERICAL_TEMPLATES } from "./seniorTemplatesData";

export type PhysicsTemplateCategory =
  | "all"
  | "mechanics"
  | "kinematics"
  | "electrodynamics"
  | "shm_waves"
  | "optics";

export interface TemplateCategoryMeta {
  id: PhysicsTemplateCategory;
  label: string;
  icon: string;
}

export interface PopularNumericalTemplate {
  id: string;
  title: string;
  category: Exclude<PhysicsTemplateCategory, "all">;
  categoryLabel: string;
  source: string;
  difficulty: "Board / NCERT" | "JEE Main / NEET" | "JEE Advanced";
  keyFormula: string;
  givenParameters: Record<string, string | number>;
  problemText: string;
  targetExperimentId?: string;
  presetParams?: Record<string, number>;
  grades?: string[];
}

export const POPULAR_TEMPLATE_CATEGORIES: TemplateCategoryMeta[] = [
  { id: "all", label: "All Topics", icon: "🌐" },
  { id: "mechanics", label: "Mechanics", icon: "⚙️" },
  { id: "kinematics", label: "Kinematics", icon: "🎯" },
  { id: "electrodynamics", label: "Electro", icon: "⚡" },
  { id: "shm_waves", label: "SHM & Waves", icon: "🌊" },
  { id: "optics", label: "Optics", icon: "🔭" },
];

export const POPULAR_NUMERICAL_TEMPLATES: PopularNumericalTemplate[] = [
  ...MIDDLE_SCHOOL_NUMERICAL_TEMPLATES,
  ...SENIOR_NUMERICAL_TEMPLATES,
];
