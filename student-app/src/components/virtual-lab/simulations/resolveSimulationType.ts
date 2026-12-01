/**
 * resolveSimulationType.ts
 * Intelligent multi-keyword & domain resolver for STEM simulations.
 * Maps arbitrary user topics to specialized physics/chemistry/biology engines.
 * (< 180 LOC)
 */
import { AISimulationSpec, CustomSimulationType } from "../labTypes";

export function resolveSimulationType(spec: AISimulationSpec): CustomSimulationType {
  let simType = spec.simulationType || "custom_interactive";
  const topicText = `${spec.topic || ""} ${spec.title || ""} ${spec.id || ""} ${spec.category || ""}`.toLowerCase();

  // If already recognized as a non-generic engine, return directly
  if (simType && simType !== "custom_interactive") {
    return simType as CustomSimulationType;
  }

  // 1. Mechanics & Motion
  if (
    topicText.includes("atwood") || topicText.includes("incline") ||
    topicText.includes("inclined plane") || (topicText.includes("pulley") && topicText.includes("friction")) ||
    topicText.includes("fbd") || topicText.includes("free body diagram") ||
    topicText.includes("slope friction") || topicText.includes("wedge")
  ) {
    return "incline_pulley";
  }

  if (
    topicText.includes("pulley") || topicText.includes("block and tackle") ||
    topicText.includes("mechanical advantage") || topicText.includes("velocity ratio") ||
    topicText.includes("lifting load") || topicText.includes("tackle") || topicText.includes("pully")
  ) {
    return "pulley_system";
  }

  if (
    topicText.includes("newton") || topicText.includes("mewton") ||
    topicText.includes("f=ma") || topicText.includes("force and mass") ||
    topicText.includes("law of motion") || topicText.includes("laws of motion") ||
    topicText.includes("inertia")
  ) {
    return "newtons_laws_motion";
  }

  if (topicText.includes("projectile") || topicText.includes("trajectory") || topicText.includes("cannon") || topicText.includes("flight path")) {
    return "projectile_kinetics";
  }

  if (topicText.includes("pendulum") || topicText.includes("simple harmonic") || (topicText.includes("shm") && !topicText.includes("spring"))) {
    return "pendulum_shm";
  }

  if (topicText.includes("spring") || topicText.includes("hooke") || topicText.includes("restoring force")) {
    return "spring_oscillation";
  }

  if (topicText.includes("friction") || topicText.includes("roughness") || topicText.includes("coefficient of friction")) {
    return "friction_mechanics";
  }

  if (topicText.includes("kepler") || topicText.includes("orbit") || topicText.includes("gravitation") || topicText.includes("satellite") || topicText.includes("planet")) {
    return "kepler_orbit";
  }

  if (topicText.includes("vector") || topicText.includes("head to tail") || topicText.includes("parallelogram")) {
    return "vector_addition";
  }

  if (topicText.includes("cradle") || topicText.includes("momentum conservation") || topicText.includes("elastic collision")) {
    return "particle_collision";
  }

  // 2. Fluids & Thermodynamics
  if (topicText.includes("bernoulli") || topicText.includes("venturi") || topicText.includes("aerofoil") || topicText.includes("fluid velocity")) {
    return "bernoulli_fluid";
  }

  if (topicText.includes("archimedes") || topicText.includes("buoyan") || topicText.includes("upthrust") || topicText.includes("flotation")) {
    return "buoyancy_archimedes";
  }

  if (topicText.includes("carnot") || topicText.includes("heat engine") || topicText.includes("stirling") || topicText.includes("entropy") || topicText.includes("gas law") || topicText.includes("piston") || topicText.includes("thermodynamics")) {
    return "thermodynamics_gas";
  }

  // 3. Optics & Waves
  if (topicText.includes("refraction") || topicText.includes("snell") || topicText.includes("lens") || topicText.includes("critical angle") || topicText.includes("tir")) {
    return "optics_refraction";
  }

  if (topicText.includes("prism") || topicText.includes("dispersion") || topicText.includes("rainbow") || topicText.includes("vibgyor") || topicText.includes("spectrum")) {
    return "optics_prism";
  }

  if (topicText.includes("double slit") || topicText.includes("interference") || topicText.includes("diffraction") || topicText.includes("young") || topicText.includes("fringe")) {
    return "wave_interference";
  }

  if (topicText.includes("doppler") || topicText.includes("pitch shift") || topicText.includes("sonic boom")) {
    return "wave_interference"; // routes to renderDoppler internally
  }

  // 4. Electromagnetism & Circuits
  if (topicText.includes("capacitor") || topicText.includes("rc circuit") || topicText.includes("charging") || topicText.includes("discharging")) {
    return "circuits_charging";
  }

  if (topicText.includes("faraday") || topicText.includes("induced emf") || topicText.includes("lenz law") || topicText.includes("magnetic flux")) {
    return "faraday_induction";
  }

  if (topicText.includes("wheatstone") || topicText.includes("meter bridge") || topicText.includes("bridge balance")) {
    return "wheatstone_bridge";
  }

  if (topicText.includes("electromagnet") || topicText.includes("solenoid") || topicText.includes("core coil")) {
    return "electromagnet";
  }

  if (topicText.includes("bar magnet") || topicText.includes("magnetic field") || topicText.includes("compass needle")) {
    return "magnetism_field";
  }

  if (topicText.includes("magnetic levitation") || topicText.includes("maglev") || topicText.includes("meissner") || topicText.includes("superconductor")) {
    return "magnetic_levitation";
  }

  if (topicText.includes("dipole") || topicText.includes("electric field lines") || topicText.includes("coulomb law")) {
    return "electric_dipole";
  }

  // 5. Atomic & Modern Physics & Chemistry
  if (topicText.includes("photoelectric") || topicText.includes("einstein photoelectric") || topicText.includes("work function") || topicText.includes("stopping potential")) {
    return "photoelectric_effect";
  }

  if (topicText.includes("bohr") || topicText.includes("atomic shell") || topicText.includes("electron energy") || topicText.includes("hydrogen spectrum")) {
    return "bohr_atomic_shells";
  }

  if (topicText.includes("rutherford") || topicText.includes("alpha scattering") || topicText.includes("gold foil")) {
    return "particle_collision"; // routes to renderRutherford internally
  }

  if (topicText.includes("electrolysis") || topicText.includes("water splitting") || topicText.includes("hofmann voltameter")) {
    return "water_electrolysis";
  }

  if (topicText.includes("kinetics") || topicText.includes("reaction rate") || topicText.includes("catalyst") || topicText.includes("activation energy") || topicText.includes("collision theory")) {
    return "chemical_kinetics";
  }

  // 6. Biology & Living Systems
  if (topicText.includes("dna") || topicText.includes("replication") || topicText.includes("polymerase") || topicText.includes("double helix")) {
    return "dna_replication";
  }

  if (topicText.includes("photosynthesis") || topicText.includes("chloroplast") || topicText.includes("light reaction") || topicText.includes("thylakoid")) {
    return "cellular_flow";
  }

  if (topicText.includes("heart") || topicText.includes("cardiac") || topicText.includes("circulation") || topicText.includes("blood flow")) {
    return "heart_circulation";
  }

  if (topicText.includes("osmosis") || topicText.includes("plasmolysis") || topicText.includes("turgor") || topicText.includes("cell membrane")) {
    return "osmosis_cells";
  }

  if (topicText.includes("mitosis") || topicText.includes("meiosis") || topicText.includes("cell division") || topicText.includes("prophase") || topicText.includes("anaphase")) {
    return "mitosis_cell";
  }

  if (topicText.includes("neuron") || topicText.includes("action potential") || topicText.includes("axon") || topicText.includes("synapse") || topicText.includes("nerve impulse")) {
    return "neuron_action_potential";
  }

  // 7. Mathematics
  if (topicText.includes("parabola") || topicText.includes("quadratic")) {
    return "quadratic_parabola";
  }

  if (topicText.includes("pythagor") || topicText.includes("hypotenuse")) {
    return "pythagoras_geometry";
  }

  if (topicText.includes("gaussian") || topicText.includes("normal distribution") || topicText.includes("bell curve")) {
    return "normal_distribution";
  }

  if (topicText.includes("number line") || topicText.includes("integer")) {
    return "number_line";
  }

  return "custom_interactive";
}
