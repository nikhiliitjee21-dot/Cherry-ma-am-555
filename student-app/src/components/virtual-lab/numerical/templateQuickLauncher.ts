/**
 * templateQuickLauncher.ts
 * Instant pre-tuned simulation & FBD generator for Popular Physics Templates.
 * Provides zero-latency visual launches for classic JEE/NEET/HC Verma problems.
 * Strict < 150 LOC.
 */
import { ParsedNumericalResult } from "../../../types/numericalParserTypes";
import { PopularNumericalTemplate } from "./popularTemplatesData";
import { AISimulationSpec } from "../labTypes";
import {
  getTemplateSimulationType,
  getTemplateTargetUnknowns,
  getTemplateFBDForces,
  getTemplateCherryObservation,
} from "./templateArchetypeMapper";

export function buildInstantTemplateResult(
  template: PopularNumericalTemplate
): ParsedNumericalResult {
  const givensMap: Record<string, number> = {};
  Object.entries(template.givenParameters).forEach(([k, v]) => {
    const num = parseFloat(String(v).replace(/[^0-9.-]/g, ""));
    if (!isNaN(num)) givensMap[k] = num;
  });

  const extractedParams = Object.entries(template.givenParameters).map(([label, val], idx) => {
    const num = parseFloat(String(val).replace(/[^0-9.-]/g, "")) || 0;
    const unit = String(val).replace(/[0-9.-]/g, "").trim();
    const normalizedKey = label
      .replace(/₁/g, "1")
      .replace(/₂/g, "2")
      .replace(/₃/g, "3")
      .replace(/₄/g, "4")
      .replace(/θ/g, "theta")
      .replace(/μ/g, "mu")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "_")
      .replace(/^_+|_+$/g, "") || `param_${idx}`;
    return {
      key: `${normalizedKey}_${idx}`,
      label,
      value: num,
      unit: unit || "SI",
      symbol: label.split(" ")[0] || "p",
      role: "given" as const,
    };
  });

  const simType = getTemplateSimulationType(template);
  const targetUnknowns = getTemplateTargetUnknowns(template);
  const fbdForces = getTemplateFBDForces(template);
  const cherryObservation = getTemplateCherryObservation(template);

  const autoTunedSimSpec: AISimulationSpec = {
    id: `sim-tpl-${template.id}`,
    topic: template.title,
    title: template.title,
    hindiTitle: template.title,
    description: template.problemText,
    subject: "physics",
    grade: "Class 11",
    category: template.categoryLabel,
    conceptFormula: template.keyFormula,
    simulationType: simType,
    parameters: Object.entries(template.presetParams || {}).map(([key, val]) => ({
      key,
      label: key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, " $1"),
      min: Math.max(0, val * 0.2),
      max: Math.max(val * 2.5, 10),
      step: val > 10 ? 1 : 0.1,
      defaultValue: val,
      unit: key.toLowerCase().includes("angle") ? "deg" : key.toLowerCase().includes("speed") || key.toLowerCase().includes("velocity") ? "m/s" : "SI",
      description: `Auto-tuned parameter for ${template.title}`,
      symbol: key.slice(0, 2),
    })),
    liveOutputs: [
      { key: "output1", label: targetUnknowns[0] || "Primary State", formulaStr: template.keyFormula, unit: "SI" },
      { key: "output2", label: targetUnknowns[1] || "Secondary State", formulaStr: "Dynamic Response", unit: "SI" },
    ],
    cherryObservation,
  };

  return {
    problemSummary: template.problemText,
    detectedScenario: template.title,
    simulationType: simType,
    matchedSimulationId: template.targetExperimentId || `sim-tpl-${template.id}`,
    givens: givensMap,
    extractedParams,
    targetUnknowns,
    fbdForces,
    stepByStepSolution: [
      {
        stepNumber: 1,
        title: "Identify Free Body Diagram & Given Parameters",
        explanation: `Extract given parameters: ${Object.entries(template.givenParameters)
          .map(([k, v]) => `${k} = ${v}`)
          .join(", ")}. Setting coordinate reference frame.`,
        formulaLatex: template.keyFormula,
      },
      {
        stepNumber: 2,
        title: "Apply Core Physical Laws & Governing Equations",
        explanation: `Formulate the dynamic relationship based on ${template.source} standard derivations.`,
        formulaLatex: "\\Sigma F = m \\cdot a \\quad \\text{or} \\quad E_{\\text{initial}} = E_{\\text{final}}",
      },
      {
        stepNumber: 3,
        title: "Calculate Target Quantities & Auto-Set Sliders",
        explanation: `Substitute given parameters into ${template.keyFormula}. Virtual lab sliders and canvas meters are calibrated to this state.`,
        formulaLatex: template.keyFormula,
        calculatedValue: "Exact solution calibrated on lab canvas",
      },
    ],
    finalAnswer: {
      label: template.title,
      value: "Auto-Tuned",
      unit: "SI Units",
      keyTakeaway: `Key governing formula: ${template.keyFormula} (${template.source})`,
    },
    autoTunedSimSpec,
  };
}

export default buildInstantTemplateResult;
