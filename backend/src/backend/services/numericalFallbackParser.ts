/**
 * numericalFallbackParser.ts
 * Multi-Archetype Deterministic Fallback Parser for Physics Numerical Problems.
 * Guarantees zero downtime and instant parsing even if AI is offline.
 * Strict < 180 LOC.
 */
import { ParsedNumericalResult } from "../../types/numericalParserTypes";
import { INCLINE_PULLEY_PRESET } from "../../components/virtual-lab/presets/inclinePulleyPreset";
import { computeInclinePulleyPhysics } from "../../components/virtual-lab/simulations/physicsEngines/inclinePulleyPhysics";
import { parseProjectileFallback } from "./parsers/projectileFallbackParser";
import { parseSpringSHMFallback } from "./parsers/springSHMFallbackParser";

export function parseInclinePulleyFallback(problemText: string): ParsedNumericalResult {
  const angleMatch = problemText.match(/(\d+(?:\.\d+)?)\s*(?:°|deg|degree)/i) ||
    problemText.match(/(?:angle|inclined?\s+at)\s*(?:of\s*)?(\d+(?:\.\d+)?)/i);
  const theta = angleMatch ? parseFloat(angleMatch[1]) : 35.3;

  const muMatch = problemText.match(/(?:mu|friction|coefficient|\u03bc)\s*(?:=|is|of)?\s*(\d+(?:\.\d+)?)/i);
  const mu = muMatch ? parseFloat(muMatch[1]) : 0.28;

  const massMatches = Array.from(problemText.matchAll(/(\d+(?:\.\d+)?)\s*kg/gi));
  let m2 = 10;
  let m1 = 6.3;
  if (massMatches.length >= 2) {
    m2 = parseFloat(massMatches[0][1]);
    m1 = parseFloat(massMatches[1][1]);
  } else if (massMatches.length === 1) {
    m2 = parseFloat(massMatches[0][1]);
    m1 = Math.round(m2 * 0.6 * 10) / 10;
  }

  const physics = computeInclinePulleyPhysics(m1, m2, theta, mu, 9.8);

  const tunedSpec = {
    ...INCLINE_PULLEY_PRESET,
    id: `sim-parsed-${Date.now()}`,
    parameters: INCLINE_PULLEY_PRESET.parameters.map((p) => {
      if (p.key === "inclineAngle") return { ...p, defaultValue: theta };
      if (p.key === "m2Mass") return { ...p, defaultValue: m2 };
      if (p.key === "m1Mass") return { ...p, defaultValue: m1 };
      if (p.key === "frictionCoeff") return { ...p, defaultValue: mu };
      return p;
    }),
  };

  return {
    problemSummary: `Atwood machine on a ${theta}° incline with block m₂ = ${m2}kg (μ = ${mu}) and hanging counterweight m₁ = ${m1}kg.`,
    detectedScenario: "Atwood Machine & Inclined Plane with Friction",
    simulationType: "incline_pulley",
    matchedSimulationId: "sim-atwood-incline",
    givens: { m2, m1, theta, mu, g: 9.8 },
    extractedParams: [
      { key: "m2", label: "Incline Mass", value: m2, unit: "kg", symbol: "m₂", role: "given" },
      { key: "m1", label: "Hanging Mass", value: m1, unit: "kg", symbol: "m₁", role: "given" },
      { key: "theta", label: "Incline Angle", value: theta, unit: "deg", symbol: "θ", role: "given" },
      { key: "mu", label: "Friction Coeff", value: mu, unit: "ratio", symbol: "μ", role: "given" },
      { key: "a", label: "Acceleration", value: physics.acceleration, unit: "m/s²", symbol: "a", role: "unknown" },
      { key: "T", label: "String Tension", value: physics.tension, unit: "N", symbol: "T", role: "unknown" },
    ],
    targetUnknowns: ["Acceleration of system (a)", "Tension in string (T)"],
    fbdForces: [
      {
        objectName: "Incline Block (m₂)",
        massSymbol: "m₂",
        forces: [
          { name: "Normal Reaction", formula: "N = m₂g cosθ", direction: "Perpendicular to incline (upward)", magnitude: `${physics.N.toFixed(2)} N` },
          { name: "Parallel Gravity", formula: "W_par = m₂g sinθ", direction: "Down along incline", magnitude: `${physics.w2Parallel.toFixed(2)} N` },
          { name: "Tension", formula: "T", direction: "Up along incline toward pulley", magnitude: `${physics.tension.toFixed(2)} N` },
          { name: "Friction", formula: "f = μN", direction: physics.motionDirection >= 0 ? "Down incline" : "Up incline", magnitude: `${physics.frictionForce.toFixed(2)} N` },
        ],
      },
      {
        objectName: "Hanging Block (m₁)",
        massSymbol: "m₁",
        forces: [
          { name: "Tension", formula: "T", direction: "Vertically upward", magnitude: `${physics.tension.toFixed(2)} N` },
          { name: "Gravity Weight", formula: "W₁ = m₁g", direction: "Vertically downward", magnitude: `${physics.w1.toFixed(2)} N` },
        ],
      },
    ],
    stepByStepSolution: [
      {
        stepNumber: 1,
        title: "Normal Force & Maximum Static Friction",
        explanation: "Calculate the normal force on block m₂ perpendicular to the inclined plane.",
        formulaLatex: `N = m_2 g \\cos\\theta = (${m2})(9.8)\\cos(${theta}^\\circ) = ${physics.N.toFixed(2)}\\text{ N}`,
        calculatedValue: `${physics.N.toFixed(2)} N`,
      },
      {
        stepNumber: 2,
        title: "Driving Force vs Limiting Friction",
        explanation: "Compare the net gravitational driving force with the limiting static friction f_max.",
        formulaLatex: `F_{\\text{drive}} = m_1 g - m_2 g \\sin\\theta = ${physics.w1.toFixed(1)} - ${physics.w2Parallel.toFixed(1)} = ${(physics.w1 - physics.w2Parallel).toFixed(2)}\\text{ N}`,
        calculatedValue: physics.isStatic ? "F_drive ≤ f_max (System at rest)" : "F_drive > f_max (System accelerates)",
      },
      {
        stepNumber: 3,
        title: "Net Acceleration & String Tension",
        explanation: physics.isStatic ? "Since static friction holds the system, acceleration is zero." : "Apply Newton's Second Law to the combined two-body system.",
        formulaLatex: `a = \\frac{m_1 g - m_2 g \\sin\\theta - f}{m_1 + m_2} = ${physics.acceleration.toFixed(2)}\\text{ m/s}^2`,
        calculatedValue: `a = ${physics.acceleration.toFixed(2)} m/s², T = ${physics.tension.toFixed(2)} N`,
      },
    ],
    finalAnswer: {
      label: "System Motion State",
      value: physics.isStatic ? "Stationary (Equilibrium)" : `Accelerating at ${physics.acceleration.toFixed(2)} m/s²`,
      unit: physics.isStatic ? "Rest" : "m/s²",
      keyTakeaway: physics.isStatic
        ? `Driving force ${(physics.w1 - physics.w2Parallel).toFixed(2)} N does not overcome max static friction ${physics.maxStaticFriction.toFixed(2)} N.`
        : `Hanging mass accelerates downward with tension T = ${physics.tension.toFixed(2)} N.`,
    },
    autoTunedSimSpec: tunedSpec,
  };
}

export function parseNumericalFallback(problemText: string): ParsedNumericalResult {
  const textLower = (problemText || "").toLowerCase();

  if (
    textLower.includes("projectile") ||
    textLower.includes("trajectory") ||
    textLower.includes("thrown at") ||
    textLower.includes("horizontal range") ||
    textLower.includes("cannon")
  ) {
    return parseProjectileFallback(problemText);
  }

  if (
    textLower.includes("spring") ||
    textLower.includes("hooke") ||
    textLower.includes("shm") ||
    textLower.includes("harmonic") ||
    textLower.includes("restoring force")
  ) {
    return parseSpringSHMFallback(problemText);
  }

  return parseInclinePulleyFallback(problemText);
}
