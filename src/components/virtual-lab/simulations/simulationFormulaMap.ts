/**
 * simulationFormulaMap.ts
 * Maps Virtual Lab experiments and AI Sim specs to their governing formulas & concept tags.
 * Decouples formula display from raw canvas pixel drawing.
 */

export interface SimulationFormulaBadge {
  formula: string;
  concept: string;
  tag?: string;
}

export const SIMULATION_FORMULA_MAP: Record<string, SimulationFormulaBadge> = {
  "optics-lens": {
    formula: "1/f = 1/v - 1/u",
    concept: "Thin Lens Formula",
    tag: "Optics",
  },
  "pendulum-shm": {
    formula: "T = 2π√(L/g)",
    concept: "Simple Harmonic Motion",
    tag: "SHM",
  },
  "spring-mass": {
    formula: "T = 2π√(m/k)",
    concept: "Hooke's Law Oscillation",
    tag: "Mechanics",
  },
  "newton-second-law": {
    formula: "F_net = m · a",
    concept: "Newton's 2nd Law",
    tag: "Dynamics",
  },
  "incline-pulley": {
    formula: "a = (m₁g - m₂g sinθ - f) / (m₁ + m₂)",
    concept: "Atwood Incline with Friction & FBD",
    tag: "Mechanics",
  },
  "incline_pulley": {
    formula: "a = (m₁g - m₂g sinθ - f) / (m₁ + m₂)",
    concept: "Atwood Incline with Friction & FBD",
    tag: "Mechanics",
  },
  "projectile-motion": {
    formula: "R = (u² sin 2θ) / g",
    concept: "Parabolic Trajectory",
    tag: "Kinematics",
  },
  "double-slit": {
    formula: "β = λD / d",
    concept: "Young's Interference",
    tag: "Wave Optics",
  },
  "photoelectric": {
    formula: "E_k = hν - Φ",
    concept: "Einstein's Photoelectric Equation",
    tag: "Quantum",
  },
  "capacitor-charging": {
    formula: "V(t) = V₀(1 - e^(-t/RC))",
    concept: "RC Time Constant",
    tag: "Electromagnetism",
  },
  "faraday-induction": {
    formula: "ε = -N (dΦ_B / dt)",
    concept: "Faraday-Lenz Law",
    tag: "Induction",
  },
  "bernoulli-fluid": {
    formula: "P + ½ρv² + ρgh = const",
    concept: "Bernoulli Flow Equation",
    tag: "Fluids",
  },
  "kepler-orbit": {
    formula: "T² ∝ r³",
    concept: "Kepler's 3rd Law",
    tag: "Gravitation",
  },
  "bohr-model": {
    formula: "E_n = -13.6 / n² eV",
    concept: "Quantized Energy Levels",
    tag: "Atomic",
  },
  "pythagoras-geometry": {
    formula: "a² + b² = c²",
    concept: "Pythagorean Theorem",
    tag: "Geometry",
  },
  "quadratic-roots": {
    formula: "x = (-b ± √(b² - 4ac)) / 2a",
    concept: "Parabola Roots & Vertex",
    tag: "Algebra",
  },
  "archimedes-buoyancy": {
    formula: "F_b = ρ · V · g",
    concept: "Archimedes' Buoyancy",
    tag: "Fluids",
  },
  "pulley-system": {
    formula: "MA = Load / Effort = η · n",
    concept: "Mechanical Advantage",
    tag: "Machines",
  },
  "wheatstone-bridge": {
    formula: "R₁ / R₂ = R₃ / R₄",
    concept: "Balanced Null Deflection",
    tag: "Circuits",
  },
  "chemical-kinetics": {
    formula: "k = A · e^(-E_a / RT)",
    concept: "Arrhenius Reaction Rate",
    tag: "Kinetics",
  },
  "mitosis-cell": {
    formula: "2n → 2n + 2n",
    concept: "Equational Cell Division",
    tag: "Cytology",
  },
  "dna-replication": {
    formula: "5' → 3' Leading/Lagging",
    concept: "Semi-Conservative Replication",
    tag: "Genetics",
  },
  "vector-addition": {
    formula: "|R| = √(A² + B² + 2AB cos θ)",
    concept: "Vector Parallelogram Law",
    tag: "Vectors",
  },
  "ideal-gas": {
    formula: "P · V = n · R · T",
    concept: "Ideal Gas Law",
    tag: "Thermodynamics",
  },
};

export function getSimulationFormula(
  expId: string,
  customFormula?: string,
  customTitle?: string
): SimulationFormulaBadge | null {
  if (customFormula) {
    return {
      formula: customFormula,
      concept: customTitle || "Governing Formula",
      tag: "AI Sim",
    };
  }
  return SIMULATION_FORMULA_MAP[expId] || null;
}
