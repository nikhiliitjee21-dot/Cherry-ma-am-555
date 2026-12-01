import { AISimulationSpec } from "../labTypes";
import { NEWTONS_LAWS_PRESET } from "./newtonsLawsPreset";
import { INCLINE_PULLEY_PRESET } from "./inclinePulleyPreset";
import { PHYSICS_MECHANICS_PRESETS } from "./physicsMechanicsPresets";
import { PHYSICS_OPTICS_WAVE_PRESETS } from "./physicsOpticsWavePresets";
import { PHYSICS_ELECTROMAGNETISM_PRESETS } from "./physicsElectroMagnetismPresets";
import { PHYSICS_THERMODYNAMICS_FLUIDS_PRESETS } from "./physicsThermodynamicsFluidsPresets";
import { CHEMISTRY_PRESETS } from "./chemistryPresets";
import { BIOLOGY_PRESETS } from "./biologyPresets";
import { MATH_PRESETS } from "./mathPresets";

export const CURATED_CUSTOM_SIMULATIONS: Record<string, AISimulationSpec> = {
  "newton's laws of motion": NEWTONS_LAWS_PRESET,
  "newtons law of motion": NEWTONS_LAWS_PRESET,
  "laws of motion": NEWTONS_LAWS_PRESET,
  "atwood's machine": INCLINE_PULLEY_PRESET,
  "atwood machine": INCLINE_PULLEY_PRESET,
  "inclined plane with friction": INCLINE_PULLEY_PRESET,
  "incline plane": INCLINE_PULLEY_PRESET,
  "incline pulley": INCLINE_PULLEY_PRESET,
  "free body diagram": INCLINE_PULLEY_PRESET,
  ...PHYSICS_MECHANICS_PRESETS,
  ...PHYSICS_OPTICS_WAVE_PRESETS,
  ...PHYSICS_ELECTROMAGNETISM_PRESETS,
  ...PHYSICS_THERMODYNAMICS_FLUIDS_PRESETS,
  ...CHEMISTRY_PRESETS,
  ...BIOLOGY_PRESETS,
  ...MATH_PRESETS,
};
