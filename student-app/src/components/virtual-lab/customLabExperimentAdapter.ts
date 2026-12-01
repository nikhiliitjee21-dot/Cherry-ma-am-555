/**
 * customLabExperimentAdapter.ts
 * Converts student-generated AISimulationSpec instances into standard LabExperiment objects
 * so they can be saved, filtered, and seamlessly explored in the "Ready" section.
 * Strict < 100 LOC, 100% modular.
 */
import { AISimulationSpec, LabExperiment } from "./labTypes";
import { synthesizeAISimManual } from "./synthesizeAISimManual";

export function convertAISimSpecToExperiment(spec: AISimulationSpec): LabExperiment {
  const manual = synthesizeAISimManual(spec);
  const defaultParams: Record<string, number> = {};

  if (spec.parameters && Array.isArray(spec.parameters)) {
    spec.parameters.forEach((p) => {
      defaultParams[p.key] = p.defaultValue ?? p.min;
    });
  }

  const paramConfigs = (spec.parameters || []).map((p) => ({
    key: p.key,
    label: p.label || p.key,
    min: p.min ?? 0,
    max: p.max ?? 100,
    step: p.step ?? 1,
    unit: p.unit || "",
    description: p.description,
  }));

  return {
    id: spec.id,
    title: spec.title || "Custom AI Simulation",
    hindiTitle: spec.hindiTitle || spec.title || "कस्टम एआई लैब",
    subject: spec.subject || "physics",
    grades: spec.grade ? [spec.grade] : ["Class 8", "Class 9", "Class 10", "Class 11", "Class 12"],
    category: spec.category || "My AI Lab",
    icon: "✨",
    description: spec.description || "Student-generated interactive AI STEM simulation.",
    conceptFormula: spec.conceptFormula || "",
    color: "from-indigo-500/20 to-purple-600/10",
    accentColor: spec.visualTheme?.primaryColor || "#796AEF",
    defaultParams,
    paramConfigs,
    explanation: spec.description || "Student interactive simulation.",
    aim: manual.aim,
    apparatus: manual.apparatus,
    procedure: manual.procedure,
    precautions: manual.precautions,
    vivaQuestions: manual.vivaQuestions,
    isCustomAISim: true,
    aiSimSpec: spec,
  };
}
