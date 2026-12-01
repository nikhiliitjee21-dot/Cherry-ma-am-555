import { AISimulationSpec } from "./labTypes";
import {
  renderVectorAdditionSimulation, renderBernoulliFluidSimulation, renderDNAReplicationSimulation,
  renderOpticsRefractionSimulation, renderKeplerOrbitSimulation, renderPendulumSHMSimulation,
  renderDopplerSimulation, renderDoubleSlitSimulation, renderRutherfordSimulation,
  renderNewtonsCradleSimulation, renderCapacitorChargingSimulation, renderPhotosynthesisSimulation,
  renderIdealGasPistonSimulation, renderProjectileSimulation, renderBarMagnetSimulation,
  renderElectromagnetSimulation, renderPrismDispersionSimulation, renderFrictionSimulation,
  renderArchimedesSimulation, renderNumberLineSimulation, renderBohrAtomicSimulation,
  renderChemicalKineticsSimulation, renderHeartCirculationSimulation, renderOsmosisCellsSimulation,
  renderQuadraticParabolaSimulation, renderPythagorasSimulation, renderNormalDistributionSimulation,
  renderFaradayInductionSimulation, renderPhotoelectricSimulation, renderWaterElectrolysisSimulation,
  renderGenericDynamicSimulation, renderElectricDipoleSimulation, renderMagneticLevitationSimulation,
  renderWheatstoneBridgeSimulation, renderSpringOscillationSimulation,
  renderMitosisCellSimulation, renderNeuronActionPotentialSimulation,
  renderNewtonsLawsSimulation, renderPulleySystemSimulation, renderInclinePulleySimulation,
} from "./simulations";
import { resolveSimulationType } from "./simulations/resolveSimulationType";

// Re-export all individual simulations and utilities for 100% modular access
export * from "./simulations";

export function renderCustomAISimulation(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  spec: AISimulationSpec,
  params: Record<string, number>,
  simTime: number
) {
  // Clear canvas
  ctx.clearRect(0, 0, width, height);

  // Background Gradient
  const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
  if (spec.visualTheme?.bgTheme === "slate") {
    bgGrad.addColorStop(0, "#090d16");
    bgGrad.addColorStop(1, "#020617");
  } else if (spec.visualTheme?.bgTheme === "navy") {
    bgGrad.addColorStop(0, "#081226");
    bgGrad.addColorStop(1, "#030712");
  } else if (spec.visualTheme?.bgTheme === "lab") {
    bgGrad.addColorStop(0, "#061814");
    bgGrad.addColorStop(1, "#020b08");
  } else {
    bgGrad.addColorStop(0, "#0a0f1d");
    bgGrad.addColorStop(1, "#02040a");
  }
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Subtle coordinate grid
  ctx.strokeStyle = "rgba(255, 255, 255, 0.04)";
  ctx.lineWidth = 1;
  const gridSize = 40;
  for (let x = 0; x < width; x += gridSize) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 0; y < height; y += gridSize) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Resolve simulation type using domain keyword heuristics
  const simType = resolveSimulationType(spec);
  const topicText = `${spec.topic || ""} ${spec.title || ""} ${spec.id || ""}`.toLowerCase();

  switch (simType) {
    case "incline_pulley":
      renderInclinePulleySimulation(ctx, width, height, params, simTime);
      break;

    case "pulley_system":
      renderPulleySystemSimulation(ctx, width, height, params, simTime);
      break;

    case "newtons_laws_motion":
      renderNewtonsLawsSimulation(ctx, width, height, params, simTime);
      break;

    case "vector_addition":
      renderVectorAdditionSimulation(ctx, width, height, params, simTime);
      break;

    case "bernoulli_fluid":
      renderBernoulliFluidSimulation(ctx, width, height, params, simTime);
      break;

    case "dna_replication":
      renderDNAReplicationSimulation(ctx, width, height, params, simTime);
      break;

    case "optics_refraction":
      renderOpticsRefractionSimulation(ctx, width, height, params, simTime);
      break;

    case "orbital_gravity":
    case "kepler_orbit":
      renderKeplerOrbitSimulation(ctx, width, height, params, simTime);
      break;

    case "pendulum_shm":
      renderPendulumSHMSimulation(ctx, width, height, params, simTime);
      break;

    case "wave_interference":
      if (spec.id.includes("doppler") || topicText.includes("doppler")) {
        renderDopplerSimulation(ctx, width, height, params, simTime);
      } else {
        renderDoubleSlitSimulation(ctx, width, height, params, simTime);
      }
      break;

    case "particle_collision":
      if (spec.id.includes("rutherford") || topicText.includes("rutherford")) {
        renderRutherfordSimulation(ctx, width, height, params, simTime);
      } else {
        renderNewtonsCradleSimulation(ctx, width, height, params, simTime);
      }
      break;

    case "circuits_charging":
      renderCapacitorChargingSimulation(ctx, width, height, params, simTime);
      break;

    case "cellular_flow":
      renderPhotosynthesisSimulation(ctx, width, height, params, simTime);
      break;

    case "thermodynamics_gas":
    case "carnot_cycle":
      renderIdealGasPistonSimulation(ctx, width, height, params, simTime);
      break;

    case "projectile_kinetics":
      renderProjectileSimulation(ctx, width, height, params, simTime);
      break;

    case "magnetism_field":
      renderBarMagnetSimulation(ctx, width, height, params, simTime);
      break;

    case "electromagnet":
      renderElectromagnetSimulation(ctx, width, height, params, simTime);
      break;

    case "optics_prism":
      renderPrismDispersionSimulation(ctx, width, height, params, simTime);
      break;

    case "friction_mechanics":
      renderFrictionSimulation(ctx, width, height, params, simTime);
      break;

    case "buoyancy_archimedes":
      renderArchimedesSimulation(ctx, width, height, params, simTime);
      break;

    case "number_line":
      renderNumberLineSimulation(ctx, width, height, params, simTime);
      break;

    case "bohr_atomic_shells":
      renderBohrAtomicSimulation(ctx, width, height, params, simTime);
      break;

    case "chemical_kinetics":
      renderChemicalKineticsSimulation(ctx, width, height, params, simTime);
      break;

    case "heart_circulation":
      renderHeartCirculationSimulation(ctx, width, height, params, simTime);
      break;

    case "osmosis_cells":
      renderOsmosisCellsSimulation(ctx, width, height, params, simTime);
      break;

    case "quadratic_parabola":
      renderQuadraticParabolaSimulation(ctx, width, height, params, simTime);
      break;

    case "pythagoras_geometry":
      renderPythagorasSimulation(ctx, width, height, params, simTime);
      break;

    case "normal_distribution":
      renderNormalDistributionSimulation(ctx, width, height, params, simTime);
      break;

    case "faraday_induction":
      renderFaradayInductionSimulation(ctx, width, height, params, simTime);
      break;

    case "photoelectric_effect":
      renderPhotoelectricSimulation(ctx, width, height, params, simTime);
      break;

    case "water_electrolysis":
      renderWaterElectrolysisSimulation(ctx, width, height, params, simTime);
      break;

    case "electric_dipole":
      renderElectricDipoleSimulation(ctx, width, height, params, simTime);
      break;

    case "magnetic_levitation":
      renderMagneticLevitationSimulation(ctx, width, height, params, simTime);
      break;

    case "wheatstone_bridge":
      renderWheatstoneBridgeSimulation(ctx, width, height, params, simTime);
      break;

    case "spring_oscillation":
      renderSpringOscillationSimulation(ctx, width, height, params, simTime);
      break;

    case "mitosis_cell":
      renderMitosisCellSimulation(ctx, width, height, params, simTime);
      break;

    case "neuron_action_potential":
      renderNeuronActionPotentialSimulation(ctx, width, height, params, simTime);
      break;

    default:
      renderGenericDynamicSimulation(ctx, width, height, spec, params, simTime);
      break;
  }
}
