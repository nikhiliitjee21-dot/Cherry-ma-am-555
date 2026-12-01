/**
 * springSHMFallbackParser.ts
 * Deterministic Fallback Parser for Spring-Mass & Simple Harmonic Motion Numericals.
 * Strict < 110 LOC.
 */
import { ParsedNumericalResult } from "../../../types/numericalParserTypes";
import { SPRING_MASS_SHM_PRESET } from "../../../components/virtual-lab/presets/springMassPreset";

export function parseSpringSHMFallback(problemText: string): ParsedNumericalResult {
  // Spring constant k: e.g. "k = 200 N/m", "spring constant 150", "200N/m"
  const kMatch = problemText.match(/(\d+(?:\.\d+)?)\s*(?:N\/m|N\/meter)/i) ||
    problemText.match(/(?:k|spring\s+constant)\s*(?:=|\s+is)?\s*(\d+(?:\.\d+)?)/i);
  const k = kMatch ? parseFloat(kMatch[1]) : 150;

  // Mass m: e.g. "2 kg", "mass 3kg"
  const mMatch = problemText.match(/(\d+(?:\.\d+)?)\s*kg/i) ||
    problemText.match(/mass\s*(?:=|\s+of)?\s*(\d+(?:\.\d+)?)/i);
  const m = mMatch ? parseFloat(mMatch[1]) : 2;

  // Amplitude or displacement: e.g. "5 cm", "amplitude 10cm", "pulled by 4 cm"
  const ampMatch = problemText.match(/(\d+(?:\.\d+)?)\s*cm/i) ||
    problemText.match(/(?:amplitude|pulled\s+by|stretched\s+by)\s*(\d+(?:\.\d+)?)/i);
  const ampCm = ampMatch ? parseFloat(ampMatch[1]) : 5;
  const ampM = ampCm / 100;

  const omega = Math.sqrt(k / m);
  const period = (2 * Math.PI) / omega;
  const frequency = 1 / period;
  const maxForce = k * ampM;

  const baseSpec = SPRING_MASS_SHM_PRESET;
  const tunedSpec = {
    ...baseSpec,
    id: `sim-spring-${Date.now()}`,
    parameters: baseSpec.parameters.map((p) => {
      if (p.key === "springConstant" || p.key === "k") return { ...p, defaultValue: k };
      if (p.key === "bobMass" || p.key === "mass") return { ...p, defaultValue: m };
      if (p.key === "amplitude" || p.key === "displacement") return { ...p, defaultValue: ampCm * 8 };
      return p;
    }),
  };

  return {
    problemSummary: `Spring-mass oscillator with spring constant k = ${k} N/m and mass m = ${m} kg displaced by ${ampCm} cm.`,
    detectedScenario: "Spring-Mass Harmonic Oscillation & Hooke's Law",
    simulationType: "spring_oscillation",
    matchedSimulationId: "sim-spring-mass",
    givens: { springConstant: k, mass: m, amplitudeCm: ampCm },
    extractedParams: [
      { key: "k", label: "Spring Constant", value: k, unit: "N/m", symbol: "k", role: "given" },
      { key: "m", label: "Oscillator Mass", value: m, unit: "kg", symbol: "m", role: "given" },
      { key: "A", label: "Amplitude", value: ampCm, unit: "cm", symbol: "A", role: "given" },
      { key: "T", label: "Time Period", value: Math.round(period * 100) / 100, unit: "s", symbol: "T", role: "unknown" },
      { key: "f", label: "Frequency", value: Math.round(frequency * 100) / 100, unit: "Hz", symbol: "f", role: "unknown" },
      { key: "F_max", label: "Max Restoring Force", value: Math.round(maxForce * 100) / 100, unit: "N", symbol: "F_max", role: "unknown" },
    ],
    targetUnknowns: ["Time Period (T)", "Natural Frequency (f)", "Maximum Restoring Force (F_max)"],
    fbdForces: [
      {
        objectName: "Oscillator Mass (m)",
        massSymbol: "m",
        forces: [
          { name: "Restoring Elastic Force", formula: "F = -kx", direction: "Towards equilibrium position", magnitude: `${maxForce.toFixed(2)} N (Max)` },
          { name: "Downward Weight", formula: "W = mg", direction: "Vertically downward", magnitude: `${(m * 9.8).toFixed(1)} N` },
        ],
      },
    ],
    stepByStepSolution: [
      {
        stepNumber: 1,
        title: "Angular Frequency (ω)",
        explanation: "Determine the natural angular frequency from spring stiffness and mass.",
        formulaLatex: `\\omega = \\sqrt{\\frac{k}{m}} = \\sqrt{\\frac{${k}}{${m}}} = ${omega.toFixed(2)}\\text{ rad/s}`,
        calculatedValue: `\\omega = ${omega.toFixed(2)} rad/s`,
      },
      {
        stepNumber: 2,
        title: "Time Period (T) & Frequency (f)",
        explanation: "Calculate the duration of one complete oscillation cycle.",
        formulaLatex: `T = 2\\pi\\sqrt{\\frac{m}{k}} = 2\\pi\\sqrt{\\frac{${m}}{${k}}} = ${period.toFixed(2)}\\text{ s}, \\quad f = \\frac{1}{T} = ${frequency.toFixed(2)}\\text{ Hz}`,
        calculatedValue: `T = ${period.toFixed(2)} s, f = ${frequency.toFixed(2)} Hz`,
      },
      {
        stepNumber: 3,
        title: "Maximum Restoring Force (Hooke's Law)",
        explanation: "Compute the peak elastic force at maximum displacement A.",
        formulaLatex: `F_{\\text{max}} = k \\times A = (${k}\\text{ N/m}) \\times (${ampM}\\text{ m}) = ${maxForce.toFixed(2)}\\text{ N}`,
        calculatedValue: `F_{\\text{max}} = ${maxForce.toFixed(2)} N`,
      },
    ],
    finalAnswer: {
      label: "Time Period & Max Force",
      value: `T = ${period.toFixed(2)} s, F_max = ${maxForce.toFixed(2)} N`,
      unit: "SI",
      keyTakeaway: `The system oscillates harmonically with period ${period.toFixed(2)} s, experiencing peak restoring force ${maxForce.toFixed(2)} N at the turning points.`,
    },
    autoTunedSimSpec: tunedSpec,
  };
}
