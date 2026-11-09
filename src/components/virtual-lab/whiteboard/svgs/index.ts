/**
 * svgs/index.ts
 * Central registry and dispatcher for all Virtual Lab chalkboard SVG diagrams.
 */
import { opticsLensChalkSvg, doubleSlitChalkSvg } from "./opticsWaveSvg";
import { ohmsLawChalkSvg, photoelectricChalkSvg, faradayInductionChalkSvg } from "./electroMagnetismSvg";
import { pendulumMotionChalkSvg, trigUnitCircleChalkSvg } from "./mechanicsMathSvg";
import { acidBasePhChalkSvg, waterElectrolysisChalkSvg, defaultLabChalkSvg } from "./chemistryLabSvg";

export {
  opticsLensChalkSvg,
  doubleSlitChalkSvg,
  ohmsLawChalkSvg,
  photoelectricChalkSvg,
  faradayInductionChalkSvg,
  pendulumMotionChalkSvg,
  trigUnitCircleChalkSvg,
  acidBasePhChalkSvg,
  waterElectrolysisChalkSvg,
  defaultLabChalkSvg,
};

/**
 * Returns an authentic chalk-style SVG diagram for an experiment
 */
export function getExperimentChalkboardSvg(expId: string, params: Record<string, number> = {}): string {
  switch (expId) {
    case "optics-lens":
      return opticsLensChalkSvg(params);
    case "ohms-law":
      return ohmsLawChalkSvg(params);
    case "acid-base-ph":
      return acidBasePhChalkSvg();
    case "pendulum-motion":
      return pendulumMotionChalkSvg();
    case "trig-unit-circle":
      return trigUnitCircleChalkSvg();
    case "double-slit":
      return doubleSlitChalkSvg();
    case "photoelectric-effect":
      return photoelectricChalkSvg();
    case "faraday-induction":
      return faradayInductionChalkSvg();
    case "water-electrolysis":
      return waterElectrolysisChalkSvg();
    default:
      return defaultLabChalkSvg();
  }
}
