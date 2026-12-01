/**
 * projectileFallbackParser.ts
 * Deterministic Fallback Parser for Projectile Motion Numericals.
 * Strict < 110 LOC.
 */
import { ParsedNumericalResult } from "../../../types/numericalParserTypes";
import { PHYSICS_MECHANICS_PRESETS } from "../../../components/virtual-lab/presets/physicsMechanicsPresets";

export function parseProjectileFallback(problemText: string): ParsedNumericalResult {
  // Speed u: e.g. "20 m/s", "velocity 30m/s", "speed of 25"
  const speedMatch = problemText.match(/(\d+(?:\.\d+)?)\s*(?:m\/s|ms-1|mps)/i) ||
    problemText.match(/(?:speed|velocity)\s*(?:of|=|is)?\s*(\d+(?:\.\d+)?)/i);
  const u = speedMatch ? parseFloat(speedMatch[1]) : 30;

  // Angle theta: e.g. "45°", "angle of 30", "30 degrees"
  const angleMatch = problemText.match(/(\d+(?:\.\d+)?)\s*(?:°|deg|degree)/i) ||
    problemText.match(/angle\s*(?:of|=|is)?\s*(\d+(?:\.\d+)?)/i);
  const theta = angleMatch ? parseFloat(angleMatch[1]) : 45;

  const g = 9.8;
  const thetaRad = (theta * Math.PI) / 180;
  const timeOfFlight = (2 * u * Math.sin(thetaRad)) / g;
  const maxRange = (u * u * Math.sin(2 * thetaRad)) / g;
  const maxHeight = (u * u * Math.pow(Math.sin(thetaRad), 2)) / (2 * g);

  const baseSpec = PHYSICS_MECHANICS_PRESETS["projectile motion"];
  const tunedSpec = {
    ...baseSpec,
    id: `sim-projectile-${Date.now()}`,
    parameters: baseSpec.parameters.map((p) => {
      if (p.key === "initialSpeed") return { ...p, defaultValue: u };
      if (p.key === "launchAngle") return { ...p, defaultValue: theta };
      if (p.key === "gravity") return { ...p, defaultValue: g };
      return p;
    }),
  };

  return {
    problemSummary: `Projectile launched at ${u} m/s at an angle of ${theta}° with horizontal under gravity g = 9.8 m/s².`,
    detectedScenario: "Projectile Motion & 2D Kinematics",
    simulationType: "projectile_kinetics",
    matchedSimulationId: "sim-projectile-motion",
    givens: { initialSpeed: u, launchAngle: theta, gravity: g },
    extractedParams: [
      { key: "u", label: "Initial Velocity", value: u, unit: "m/s", symbol: "u", role: "given" },
      { key: "theta", label: "Launch Angle", value: theta, unit: "deg", symbol: "θ", role: "given" },
      { key: "g", label: "Gravity", value: g, unit: "m/s²", symbol: "g", role: "constant" },
      { key: "R", label: "Horizontal Range", value: Math.round(maxRange * 10) / 10, unit: "m", symbol: "R", role: "unknown" },
      { key: "H", label: "Maximum Height", value: Math.round(maxHeight * 10) / 10, unit: "m", symbol: "H", role: "unknown" },
      { key: "T", label: "Time of Flight", value: Math.round(timeOfFlight * 100) / 100, unit: "s", symbol: "T", role: "unknown" },
    ],
    targetUnknowns: ["Horizontal Range (R)", "Maximum Height (H)", "Time of Flight (T)"],
    fbdForces: [
      {
        objectName: "Projectile Body",
        massSymbol: "m",
        forces: [
          { name: "Downward Weight", formula: "W = mg", direction: "Vertically downward (-y)", magnitude: "mg N" },
          { name: "Horizontal Drag", formula: "F_drag ≈ 0", direction: "Opposite to v_x", magnitude: "0 N (Ideal vacuum)" },
        ],
      },
    ],
    stepByStepSolution: [
      {
        stepNumber: 1,
        title: "Velocity Vector Components",
        explanation: "Resolve initial velocity u into horizontal and vertical components.",
        formulaLatex: `u_x = u\\cos\\theta = ${u}\\cos(${theta}^\\circ) = ${(u * Math.cos(thetaRad)).toFixed(1)}\\text{ m/s}, \\quad u_y = u\\sin\\theta = ${(u * Math.sin(thetaRad)).toFixed(1)}\\text{ m/s}`,
        calculatedValue: `u_x = ${(u * Math.cos(thetaRad)).toFixed(1)} m/s, u_y = ${(u * Math.sin(thetaRad)).toFixed(1)} m/s`,
      },
      {
        stepNumber: 2,
        title: "Time of Flight (T) & Maximum Height (H)",
        explanation: "Calculate total flight duration and the apex height.",
        formulaLatex: `T = \\frac{2u\\sin\\theta}{g} = ${timeOfFlight.toFixed(2)}\\text{ s}, \\quad H = \\frac{u^2\\sin^2\\theta}{2g} = ${maxHeight.toFixed(2)}\\text{ m}`,
        calculatedValue: `T = ${timeOfFlight.toFixed(2)} s, H = ${maxHeight.toFixed(2)} m`,
      },
      {
        stepNumber: 3,
        title: "Horizontal Range (R)",
        explanation: "Compute the total horizontal travel distance.",
        formulaLatex: `R = \\frac{u^2\\sin(2\\theta)}{g} = \\frac{(${u})^2\\sin(${2 * theta}^\\circ)}{9.8} = ${maxRange.toFixed(2)}\\text{ m}`,
        calculatedValue: `R = ${maxRange.toFixed(2)} m`,
      },
    ],
    finalAnswer: {
      label: "Range & Apex Height",
      value: `R = ${maxRange.toFixed(1)} m, H = ${maxHeight.toFixed(1)} m`,
      unit: "meters",
      keyTakeaway: `Projectile reaches a maximum height of ${maxHeight.toFixed(1)} m and lands at ${maxRange.toFixed(1)} m after ${timeOfFlight.toFixed(2)} seconds.`,
    },
    autoTunedSimSpec: tunedSpec,
  };
}
