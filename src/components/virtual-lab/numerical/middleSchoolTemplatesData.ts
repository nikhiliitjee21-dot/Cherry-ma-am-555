/**
 * middleSchoolTemplatesData.ts
 * NCERT Class 6 to 8 Foundational Physics Numerical Simulation Templates.
 * Sourced directly from NCERT Science (Motion, Circuits, Magnetism, Optics, Density).
 * Strict < 150 LOC, 100% modular.
 */
import { PopularNumericalTemplate } from "./popularTemplatesData";

export const MIDDLE_SCHOOL_NUMERICAL_TEMPLATES: PopularNumericalTemplate[] = [
  {
    id: "mid-speed-cyclist",
    title: "Uniform Speed & Travel Distance",
    category: "kinematics",
    categoryLabel: "Motion & Measurement",
    source: "NCERT Class 6 Ch. 10",
    difficulty: "Board / NCERT",
    keyFormula: "s = v × t, v = s / t",
    givenParameters: { "Speed v": "6 m/s", "Time t": "20 s" },
    problemText:
      "A cyclist travels at a constant uniform speed of 6 m/s along a straight level road. Calculate the total distance covered in 20 seconds.",
    targetExperimentId: "pendulum-shm",
    presetParams: { speed: 6, time: 20 },
    grades: ["Class 6", "Class 7", "Class 8"],
  },
  {
    id: "mid-ohms-torch-bulb",
    title: "Torch Bulb Filament Resistance",
    category: "electrodynamics",
    categoryLabel: "Electricity & Circuits",
    source: "NCERT Class 6 Ch. 12",
    difficulty: "Board / NCERT",
    keyFormula: "R = V / I, I = V / R",
    givenParameters: { "Voltage V": "3.0 V", "Current I": "0.5 A" },
    problemText:
      "A small torch bulb connected to a 3.0 V battery cell draws a current of 0.5 A. Calculate the electrical resistance of the filament and simulate the closed electric loop.",
    targetExperimentId: "ohms-law",
    presetParams: { voltage: 3.0, resistance: 6.0 },
    grades: ["Class 6", "Class 7", "Class 8", "Class 9", "Class 10"],
  },
  {
    id: "mid-buoyancy-wood-block",
    title: "Archimedes Buoyancy & Solid Density",
    category: "mechanics",
    categoryLabel: "Density & Floatation",
    source: "NCERT Class 6 Ch. 4",
    difficulty: "Board / NCERT",
    keyFormula: "ρ = m / V, F_buoyant = ρ_water · V_sub · g",
    givenParameters: { "Mass m": "180 g", "Volume V": "300 cm³", "Water Density": "1 g/cm³" },
    problemText:
      "A wooden cube of mass 180 g has a volume of 300 cm³. Find its density, determine whether it floats in water, and calculate the buoyant upthrust.",
    targetExperimentId: "archimedes-buoyancy",
    presetParams: { mass: 180, volume: 300 },
    grades: ["Class 6", "Class 7", "Class 8", "Class 9"],
  },
  {
    id: "mid-pendulum-oscillations",
    title: "Pendulum Oscillations & Time Period",
    category: "shm_waves",
    categoryLabel: "Measurement of Time",
    source: "NCERT Class 6 Ch. 10",
    difficulty: "Board / NCERT",
    keyFormula: "T = Total Time / Oscillations, f = 1 / T",
    givenParameters: { "Total Time t": "36 s", "Oscillations n": "20", "Bob Mass": "50 g" },
    problemText:
      "A simple pendulum completes 20 full oscillations in 36 seconds. Determine the time period T and frequency f of the pendulum.",
    targetExperimentId: "pendulum-shm",
    presetParams: { length: 0.8, gravity: 9.8 },
    grades: ["Class 6", "Class 7", "Class 8"],
  },
  {
    id: "mid-optics-plane-mirror",
    title: "Mirror Distance & Image Position",
    category: "optics",
    categoryLabel: "Light, Shadows & Reflections",
    source: "NCERT Class 6 Ch. 11",
    difficulty: "Board / NCERT",
    keyFormula: "Distance (Object to Image) = 2 × Object Distance",
    givenParameters: { "Object Distance": "25 cm", "Object Height": "8 cm" },
    problemText:
      "An object is placed 25 cm directly in front of a flat plane mirror. Determine the distance between the object and its reflected virtual image.",
    targetExperimentId: "optics-lens",
    presetParams: { objectDistance: -25, focalLength: 20 },
    grades: ["Class 6", "Class 7", "Class 8"],
  },
  {
    id: "mid-friction-tabletop",
    title: "Friction on Smooth vs Rough Surfaces",
    category: "mechanics",
    categoryLabel: "Forces & Motion",
    source: "NCERT Class 6 Ch. 10",
    difficulty: "Board / NCERT",
    keyFormula: "F_friction = μ · N = μ · m · g",
    givenParameters: { "Block Mass m": "2.5 kg", "Roughness μ": 0.20, "Pull Force": "6 N" },
    problemText:
      "A 2.5 kg block is dragged horizontally across a surface with friction coefficient 0.20. Calculate the opposing frictional resistance and net acceleration if pulled by 6 N.",
    targetExperimentId: "friction-bench",
    presetParams: { mass: 2.5, friction: 0.20 },
    grades: ["Class 6", "Class 7", "Class 8", "Class 9"],
  },
  {
    id: "mid-bar-magnet-pole",
    title: "Magnetic Needle Deflection by Bar Magnet",
    category: "electrodynamics",
    categoryLabel: "Fun with Magnets",
    source: "NCERT Class 6 Ch. 13",
    difficulty: "Board / NCERT",
    keyFormula: "Magnetic Force F ∝ 1 / Distance²",
    givenParameters: { "Separation": "10 cm", "Magnetic Field B": "0.15 Tesla" },
    problemText:
      "A small magnetic compass needle is brought near a bar magnet at a distance of 10 cm. Visualize the field lines and determine the orientation of the needle.",
    targetExperimentId: "bar-magnet",
    presetParams: { distance: 10, field: 0.15 },
    grades: ["Class 6", "Class 7", "Class 8"],
  },
  {
    id: "mid-electromagnet-nail-coils",
    title: "Electromagnet Turns & Magnetic Strength",
    category: "electrodynamics",
    categoryLabel: "Electric Current Effects",
    source: "NCERT Class 6 Ch. 12",
    difficulty: "Board / NCERT",
    keyFormula: "Magnetic Strength ∝ Current × Turns",
    givenParameters: { "Coil Turns N": "40 turns", "Current I": "1.0 A" },
    problemText:
      "An iron nail is coiled with 40 turns of copper wire connected to a 1.5 V cell. Calculate the relative magnetic pull compared to a 20-turn coil.",
    targetExperimentId: "electromagnet-nail",
    presetParams: { turns: 40, current: 1.0 },
    grades: ["Class 6", "Class 7", "Class 8"],
  },
];
