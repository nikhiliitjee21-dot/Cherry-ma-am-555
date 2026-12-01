import { LabExperiment } from "../labTypes";
import { PHYSICS_OPTICS_WAVE_EXPERIMENTS } from "./physicsOpticsWaveCatalog";
import { PHYSICS_MECHANICS_EXPERIMENTS } from "./physicsMechanicsCatalog";
import { PHYSICS_ELECTROMAGNETISM_EXPERIMENTS } from "./physicsElectroMagnetismCatalog";
import { CHEMISTRY_EXPERIMENTS } from "./chemistryCatalog";
import { BIOLOGY_EXPERIMENTS } from "./biologyCatalog";
import { MATH_EXPERIMENTS } from "./mathCatalog";

// Fast lookup map by ID
const experimentMap = new Map<string, LabExperiment>();
[
  ...PHYSICS_OPTICS_WAVE_EXPERIMENTS,
  ...PHYSICS_MECHANICS_EXPERIMENTS,
  ...PHYSICS_ELECTROMAGNETISM_EXPERIMENTS,
  ...CHEMISTRY_EXPERIMENTS,
  ...BIOLOGY_EXPERIMENTS,
  ...MATH_EXPERIMENTS,
].forEach(exp => experimentMap.set(exp.id, exp));

const ORDERED_EXPERIMENT_IDS: string[] = [
  "optics-lens",
  "ohms-law",
  "acid-base-ph",
  "cell-microscope",
  "trig-unit-circle",
  "pendulum-motion",
  "double-slit",
  "newtons-cradle",
  "capacitor-rc",
  "photosynthesis-light",
  "doppler-effect",
  "rutherford-scattering",
  "ideal-gas-piston",
  "projectile-motion",
  "bar-magnet-field",
  "electromagnet-coil",
  "prism-dispersion",
  "friction-surfaces",
  "archimedes-buoyancy",
  "rational-number-line",
  "bohr-atomic-model",
  "reaction-kinetics",
  "human-heart-circulation",
  "osmosis-plasmolysis",
  "quadratic-parabola",
  "pythagoras-theorem",
  "normal-distribution",
  "faraday-induction",
  "photoelectric-effect",
  "water-electrolysis"
];

export const PRESET_EXPERIMENTS: LabExperiment[] = ORDERED_EXPERIMENT_IDS
  .map(id => experimentMap.get(id))
  .filter((exp): exp is LabExperiment => Boolean(exp));
