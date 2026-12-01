/**
 * simulationCanvasDispatcher.ts
 * Central dispatch router for all 30 Preset Virtual Lab Simulations
 * Guarantees zero blank screens and clean 100% modular architecture.
 */
import { OpticsInteractiveState, drawOpticsLens } from "../renderOptics";
import { drawOhmsLawCircuit } from "../renderOhmsLaw";
import { drawAcidBaseTitration } from "../renderTitration";
import { drawCellMicroscope } from "../renderMicroscope";
import { drawTrigUnitCircle } from "../renderTrigCircle";
import { drawPendulumMotion } from "../renderPendulum";
import {
  renderDoubleSlitSimulation,
  renderNewtonsCradleSimulation,
  renderCapacitorChargingSimulation,
  renderPhotosynthesisSimulation,
  renderDopplerSimulation,
  renderRutherfordSimulation,
  renderIdealGasPistonSimulation,
  renderProjectileSimulation,
  renderBarMagnetSimulation,
  renderElectromagnetSimulation,
  renderPrismDispersionSimulation,
  renderFrictionSimulation,
  renderArchimedesSimulation,
  renderNumberLineSimulation,
  renderBohrAtomicSimulation,
  renderChemicalKineticsSimulation,
  renderHeartCirculationSimulation,
  renderOsmosisCellsSimulation,
  renderQuadraticParabolaSimulation,
  renderPythagorasSimulation,
  renderNormalDistributionSimulation,
  renderFaradayInductionSimulation,
  renderPhotoelectricSimulation,
  renderWaterElectrolysisSimulation,
  renderVectorAdditionSimulation,
  renderBernoulliFluidSimulation,
  renderDNAReplicationSimulation,
  renderOpticsRefractionSimulation,
  renderKeplerOrbitSimulation,
  renderInclinePulleySimulation,
} from "./index";

export function dispatchSimulationDrawing(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  expId: string,
  params: Record<string, number>,
  simTime: number,
  opticsState: OpticsInteractiveState
): boolean {
  switch (expId) {
    // 1. Optics & Waves
    case "optics-lens":
      drawOpticsLens(ctx, width, height, params, opticsState);
      return true;
    case "double-slit":
      renderDoubleSlitSimulation(ctx, width, height, params, simTime);
      return true;
    case "doppler-effect":
      renderDopplerSimulation(ctx, width, height, params, simTime);
      return true;
    case "rutherford-scattering":
      renderRutherfordSimulation(ctx, width, height, params, simTime);
      return true;
    case "prism-dispersion":
      renderPrismDispersionSimulation(ctx, width, height, params, simTime);
      return true;

    // 2. Mechanics
    case "pendulum-motion":
    case "pendulum-shm":
      drawPendulumMotion(ctx, width, height, params, simTime);
      return true;
    case "newtons-cradle":
      renderNewtonsCradleSimulation(ctx, width, height, params, simTime);
      return true;
    case "ideal-gas-piston":
      renderIdealGasPistonSimulation(ctx, width, height, params, simTime);
      return true;
    case "projectile-motion":
      renderProjectileSimulation(ctx, width, height, params, simTime);
      return true;
    case "friction-surfaces":
      renderFrictionSimulation(ctx, width, height, params, simTime);
      return true;
    case "incline-pulley":
    case "atwood-incline":
      renderInclinePulleySimulation(ctx, width, height, params, simTime);
      return true;
    case "archimedes-buoyancy":
      renderArchimedesSimulation(ctx, width, height, params, simTime);
      return true;

    // 3. Electromagnetism & Circuits
    case "ohms-law":
      drawOhmsLawCircuit(ctx, width, height, params, simTime);
      return true;
    case "capacitor-rc":
      renderCapacitorChargingSimulation(ctx, width, height, params, simTime);
      return true;
    case "bar-magnet-field":
      renderBarMagnetSimulation(ctx, width, height, params, simTime);
      return true;
    case "electromagnet-coil":
      renderElectromagnetSimulation(ctx, width, height, params, simTime);
      return true;
    case "faraday-induction":
      renderFaradayInductionSimulation(ctx, width, height, params, simTime);
      return true;
    case "photoelectric-effect":
      renderPhotoelectricSimulation(ctx, width, height, params, simTime);
      return true;

    // 4. Chemistry
    case "acid-base-ph":
    case "acid-base-titration":
      drawAcidBaseTitration(ctx, width, height, params, simTime);
      return true;
    case "bohr-atomic-model":
      renderBohrAtomicSimulation(ctx, width, height, params, simTime);
      return true;
    case "reaction-kinetics":
      renderChemicalKineticsSimulation(ctx, width, height, params, simTime);
      return true;
    case "water-electrolysis":
      renderWaterElectrolysisSimulation(ctx, width, height, params, simTime);
      return true;

    // 5. Biology
    case "cell-microscope":
      drawCellMicroscope(ctx, width, height, params, simTime);
      return true;
    case "photosynthesis-light":
      renderPhotosynthesisSimulation(ctx, width, height, params, simTime);
      return true;
    case "human-heart-circulation":
      renderHeartCirculationSimulation(ctx, width, height, params, simTime);
      return true;
    case "osmosis-plasmolysis":
      renderOsmosisCellsSimulation(ctx, width, height, params, simTime);
      return true;

    // 6. Mathematics
    case "trig-unit-circle":
    case "trig-circle":
      drawTrigUnitCircle(ctx, width, height, params, simTime);
      return true;
    case "rational-number-line":
      renderNumberLineSimulation(ctx, width, height, params, simTime);
      return true;
    case "quadratic-parabola":
      renderQuadraticParabolaSimulation(ctx, width, height, params, simTime);
      return true;
    case "pythagoras-theorem":
      renderPythagorasSimulation(ctx, width, height, params, simTime);
      return true;
    case "normal-distribution":
      renderNormalDistributionSimulation(ctx, width, height, params, simTime);
      return true;

    // 7. Advanced Fallbacks
    case "vector-addition":
      renderVectorAdditionSimulation(ctx, width, height, params, simTime);
      return true;
    case "bernoulli-fluid":
      renderBernoulliFluidSimulation(ctx, width, height, params, simTime);
      return true;
    case "dna-replication":
      renderDNAReplicationSimulation(ctx, width, height, params, simTime);
      return true;
    case "optics-refraction":
      renderOpticsRefractionSimulation(ctx, width, height, params, simTime);
      return true;
    case "kepler-orbits":
      renderKeplerOrbitSimulation(ctx, width, height, params, simTime);
      return true;

    default:
      return false;
  }
}
