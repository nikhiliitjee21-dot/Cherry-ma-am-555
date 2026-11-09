/**
 * seniorTemplatesData.ts
 * Curated repository of Senior Secondary (Class 11 & 12) Physics Numerical Templates.
 * Sourced from HC Verma, Irodov, NCERT, JEE Main/Advanced, and NEET.
 * Strict < 200 LOC, 100% modular.
 */
import { PopularNumericalTemplate } from "./popularTemplatesData";

export const SENIOR_NUMERICAL_TEMPLATES: PopularNumericalTemplate[] = [
  // 1. Mechanics
  {
    id: "mech-incline-atwood",
    title: "Atwood Machine on Rough Incline",
    category: "mechanics",
    categoryLabel: "Newton's Laws",
    source: "HC Verma Ch. 5",
    difficulty: "JEE Main / NEET",
    keyFormula: "a = [m₂g - m₁g(sinθ + μcosθ)] / (m₁ + m₂)",
    givenParameters: { "m₁": "10 kg", "m₂": "6.3 kg", "θ": "35.3°", "μ": 0.28 },
    problemText:
      "A 10 kg block is placed on a 35.3° rough inclined plane with μ = 0.28. It is tied via a massless string over a smooth pulley to a 6.3 kg hanging mass. Determine whether the system accelerates and find string tension T.",
    targetExperimentId: "physics-incline-plane",
    presetParams: { angle: 35.3, friction: 0.28, mass: 10 },
    grades: ["Class 11", "Class 12"],
  },
  {
    id: "mech-block-on-block",
    title: "Two-Block Friction Threshold",
    category: "mechanics",
    categoryLabel: "Friction & Dynamics",
    source: "JEE Advanced",
    difficulty: "JEE Advanced",
    keyFormula: "a_max = μ_s · g, F_max = (m₁ + m₂)μ_s g",
    givenParameters: { "m₁": "4 kg", "m₂": "6 kg", "μ_s": 0.4, "μ_k": 0.35 },
    problemText:
      "Block A of mass 4 kg rests on Block B of mass 6 kg on a frictionless floor. The coefficient of static friction between A and B is 0.4. Calculate the maximum horizontal force F on B so that both move together without slipping.",
    targetExperimentId: "physics-friction-block",
    presetParams: { friction: 0.4, mass: 10 },
    grades: ["Class 11", "Class 12"],
  },
  {
    id: "mech-banked-curve",
    title: "Optimum Road Banking Speed",
    category: "mechanics",
    categoryLabel: "Circular Dynamics",
    source: "NCERT / NEET",
    difficulty: "Board / NCERT",
    keyFormula: "v = √(R · g · tanθ)",
    givenParameters: { "Radius R": "50 m", "Angle θ": "20°", "g": "9.8 m/s²" },
    problemText:
      "A curved road of radius 50 m is banked for vehicles moving without lateral friction at angle 20°. Find the optimum speed in km/h at which a car should negotiate the turn safely.",
    targetExperimentId: "physics-circular-motion",
    presetParams: { radius: 50, speed: 13.4 },
    grades: ["Class 11", "Class 12"],
  },

  // 2. Kinematics
  {
    id: "kin-cliff-projectile",
    title: "Cliff Projectile & Max Range",
    category: "kinematics",
    categoryLabel: "2D Kinematics",
    source: "HC Verma Ch. 3",
    difficulty: "JEE Main / NEET",
    keyFormula: "R = (u² sin2θ) / g, H_max = (u² sin²θ) / 2g",
    givenParameters: { "v₀": "25 m/s", "θ": "45°", "g": "9.8 m/s²" },
    problemText:
      "A projectile is launched from ground with speed 25 m/s at 45° to horizontal. Find total time of flight, maximum vertical height, and horizontal distance covered.",
    targetExperimentId: "physics-projectile-motion",
    presetParams: { angle: 45, velocity: 25, gravity: 9.8 },
    grades: ["Class 11", "Class 12"],
  },
  {
    id: "kin-elastic-collision-1d",
    title: "1D Elastic Momentum Transfer",
    category: "kinematics",
    categoryLabel: "Collisions & Impulse",
    source: "JEE Main 2023",
    difficulty: "JEE Main / NEET",
    keyFormula: "v₁' = [(m₁ - m₂)u₁ + 2m₂u₂] / (m₁ + m₂)",
    givenParameters: { "m₁": "2 kg", "u₁": "6 m/s", "m₂": "3 kg", "u₂": "0 m/s" },
    problemText:
      "A 2 kg sphere moving at 6 m/s makes a head-on elastic collision with a stationary 3 kg sphere. Calculate post-collision velocities of both spheres and fractional kinetic energy transferred.",
    targetExperimentId: "physics-momentum-collision",
    presetParams: { mass1: 2, mass2: 3, velocity1: 6, velocity2: 0 },
    grades: ["Class 11", "Class 12"],
  },
  {
    id: "kin-river-boat-crossing",
    title: "Shortest Path River Crossing",
    category: "kinematics",
    categoryLabel: "Relative Velocity",
    source: "Irodov Problem 1.13",
    difficulty: "JEE Advanced",
    keyFormula: "sinθ = v_r / v_b, t = d / (v_b cosθ)",
    givenParameters: { "v_boat": "5 km/h", "v_river": "3 km/h", "Width d": "1 km" },
    problemText:
      "A boat can travel at 5 km/h in still water. A river 1 km wide flows at 3 km/h. At what steering angle upstream must the boat head to reach the exactly opposite bank, and how long will the crossing take?",
    targetExperimentId: "physics-relative-motion",
    presetParams: { boatSpeed: 5, riverSpeed: 3 },
    grades: ["Class 11", "Class 12"],
  },

  // 3. Electrodynamics
  {
    id: "elec-field-deflection",
    title: "Electron Beam in Electric Deflector",
    category: "electrodynamics",
    categoryLabel: "Electrostatic Fields",
    source: "NCERT / JEE Main",
    difficulty: "JEE Main / NEET",
    keyFormula: "y = (q E L²) / (2 m v_x²)",
    givenParameters: { "E": "1000 V/m", "Plate L": "0.1 m", "v_x": "2×10⁷ m/s" },
    problemText:
      "An electron enters horizontally into a uniform vertical electric field E = 1000 N/C with velocity 2×10⁷ m/s. The plate length is 10 cm. Find vertical deflection y of the electron as it exits the plates.",
    targetExperimentId: "physics-charged-particle",
    presetParams: { electricField: 1000, plateLength: 0.1 },
    grades: ["Class 11", "Class 12"],
  },
  {
    id: "elec-coulomb-neutral-point",
    title: "Null Point of Two Unequal Charges",
    category: "electrodynamics",
    categoryLabel: "Coulomb's Law",
    source: "CBSE / NEET",
    difficulty: "Board / NCERT",
    keyFormula: "x = d / [√(q₂/q₁) + 1]",
    givenParameters: { "q₁": "+4 μC", "q₂": "+16 μC", "Distance d": "30 cm" },
    problemText:
      "Two point charges +4 μC and +16 μC are placed 30 cm apart in vacuum. Find the exact position between them where the net electrostatic field is zero.",
    targetExperimentId: "physics-electric-field-lines",
    presetParams: { charge1: 4, charge2: 16, distance: 30 },
    grades: ["Class 11", "Class 12"],
  },

  // 4. SHM & Waves
  {
    id: "shm-spring-mass-damper",
    title: "Spring-Mass Restoring Frequency",
    category: "shm_waves",
    categoryLabel: "Harmonic Motion",
    source: "HC Verma Ch. 12",
    difficulty: "JEE Main / NEET",
    keyFormula: "T = 2π √(m/k), E_total = ½ k A²",
    givenParameters: { "Mass m": "1.5 kg", "k": "150 N/m", "Amp A": "0.08 m" },
    problemText:
      "A 1.5 kg block is attached to a horizontal spring of stiffness 150 N/m. It is displaced by 8 cm and released from rest. Find the natural frequency, maximum velocity, and total mechanical energy of the oscillator.",
    targetExperimentId: "physics-spring-mass",
    presetParams: { mass: 1.5, springK: 150, amplitude: 0.08 },
    grades: ["Class 11", "Class 12"],
  },
  {
    id: "shm-pendulum-in-lift",
    title: "Pendulum in Accelerating Elevator",
    category: "shm_waves",
    categoryLabel: "Oscillation & Inertia",
    source: "JEE Main",
    difficulty: "JEE Main / NEET",
    keyFormula: "T = 2π √[L / (g + a)]",
    givenParameters: { "Length L": "1.0 m", "g": "9.8 m/s²", "Elevator a": "2.2 m/s² ↑" },
    problemText:
      "A simple pendulum of length 1.0 m is suspended from the ceiling of an elevator accelerating upwards at 2.2 m/s². Calculate the new time period of oscillation and percentage change compared to stationary state.",
    targetExperimentId: "physics-simple-pendulum",
    presetParams: { length: 1.0, gravity: 12.0 },
    grades: ["Class 11", "Class 12"],
  },

  // 5. Optics
  {
    id: "opt-prism-min-deviation",
    title: "Minimum Deviation in Glass Prism",
    category: "optics",
    categoryLabel: "Ray Optics",
    source: "NCERT / JEE Main",
    difficulty: "Board / NCERT",
    keyFormula: "μ = sin[(A + δ_m)/2] / sin(A/2)",
    givenParameters: { "Prism A": "60°", "Glass μ": "1.50", "Medium": "Air" },
    problemText:
      "A monochromatic ray of light is incident on an equilateral glass prism of refractive index 1.50. Calculate the angle of minimum deviation δ_m and the corresponding angle of incidence i.",
    targetExperimentId: "physics-prism-refraction",
    presetParams: { prismAngle: 60, refractiveIndex: 1.5 },
    grades: ["Class 11", "Class 12"],
  },
];
