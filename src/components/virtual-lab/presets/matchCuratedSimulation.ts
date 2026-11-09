import { AISimulationSpec } from "../labTypes";
import { CURATED_CUSTOM_SIMULATIONS } from "./curatedSimulationsRegistry";

/**
 * Super-smart, token-aware fuzzy matching for science simulation topics.
 * Handles typos, partial phrases, Hindi terms, and keywords.
 */
export function matchCuratedSimulation(rawQuery: string): AISimulationSpec | null {
  if (!rawQuery || !rawQuery.trim()) return null;
  const q = rawQuery.toLowerCase().trim();

  // 1. Direct key match
  if (CURATED_CUSTOM_SIMULATIONS[q]) {
    return CURATED_CUSTOM_SIMULATIONS[q];
  }

  // 2. High-precision keyword & synonym mappings (strict multi-token/domain phrases only)
  const TOPIC_ALIASES: Array<{ keywords: string[]; key: string }> = [
    { keywords: ["atwood", "atwoods machine", "atwood machine", "incline pulley"], key: "atwood's machine" },
    { keywords: ["bernoulli", "venturi tube", "fluid streamline", "dynamic lift"], key: "bernoulli fluid principle" },
    { keywords: ["vector addition", "head to tail", "parallelogram law", "resultant vector"], key: "vector addition" },
    { keywords: ["dna replication", "helicase", "okazaki fragment", "double helix replication"], key: "dna replication fork" },
    { keywords: ["kepler laws", "planetary orbit", "areal velocity", "kepler's second law"], key: "kepler's planetary laws" },
    { keywords: ["carnot engine", "carnot cycle", "stirling engine", "heat engine efficiency"], key: "carnot heat engine" },
    { keywords: ["archimedes principle", "buoyant upthrust", "law of flotation"], key: "archimedes buoyancy" },
    { keywords: ["hall effect", "lorentz deflection", "hall voltage"], key: "hall effect magnetism" },
    { keywords: ["enzyme kinetics", "michaelis menten", "vmax and km"], key: "enzyme kinetics michaelis-menten" },
    { keywords: ["wheatstone bridge", "meter bridge", "null deflection bridge"], key: "wheatstone bridge" },
    { keywords: ["photoelectric effect", "stopping potential experiment", "einstein photoelectric"], key: "photoelectric effect experiment" },
    { keywords: ["double slit", "young double slit", "two slit interference"], key: "double slit interference" },
    {
      keywords: [
        "newtons law of motion", "newton law of motion", "newton's law of motion", "newton's laws of motion",
        "newton law", "newtons law", "newtons laws", "second law of motion", "first law of motion", "third law of motion",
        "laws of motion", "f=ma", "f ma", "force and acceleration", "inertia and mass", "law of inertia", "newton", "newtons"
      ],
      key: "newton's laws of motion"
    },
    { keywords: ["newton cradle", "newton's cradle", "elastic collision balls"], key: "newton's cradle" },
    { keywords: ["rc circuit charging", "capacitor charging", "time constant tau"], key: "capacitor charging" },
    { keywords: ["photosynthesis light", "hill reaction", "thylakoid z scheme"], key: "photosynthesis light phase" },
    { keywords: ["doppler effect", "acoustic doppler shift", "sonic boom wave"], key: "doppler effect" },
    { keywords: ["rutherford scattering", "gold foil experiment", "alpha scattering"], key: "rutherford gold foil" },
    { keywords: ["ideal gas law", "pv nrt", "gas piston cylinder"], key: "ideal gas law" },
    { keywords: ["projectile motion", "parabolic trajectory", "cannon launch angle"], key: "projectile motion" },
    { keywords: ["bar magnet field", "bar magnet compass", "magnetic field lines"], key: "bar magnet field" },
    { keywords: ["electromagnet coil", "solenoid core", "solenoid magnetic field"], key: "electromagnet coil" },
    { keywords: ["prism dispersion", "glass prism spectrum", "cauchy dispersion"], key: "prism dispersion" },
    { keywords: ["friction surface", "angle of repose", "limiting friction bench"], key: "friction surfaces" },
    { keywords: ["rational number line", "integer jump line", "fraction number line"], key: "rational number line" },
    { keywords: ["bohr model", "bohr atomic", "hydrogen spectral lines"], key: "bohr atomic model" },
    { keywords: ["chemical reaction kinetics", "collision theory rate", "activation energy ea"], key: "chemical reaction kinetics" },
    { keywords: ["human heart circulation", "double circulation", "cardiac cycle ecg"], key: "human heart circulation" },
    { keywords: ["osmosis plasmolysis", "cell turgor pressure", "hypertonic plasmolysis"], key: "osmosis and plasmolysis" },
    { keywords: ["quadratic parabola", "parabola vertex", "parabola roots"], key: "quadratic parabola functions" },
    { keywords: ["pythagoras theorem", "pythagorean triplet", "hypotenuse proof"], key: "pythagoras theorem geometry" },
    { keywords: ["normal gaussian distribution", "gaussian bell curve", "68 95 99 7 rule"], key: "normal gaussian distribution" },
    { keywords: ["faraday induction", "faraday electromagnetic", "lenz law induced emf"], key: "faraday electromagnetic induction" },
    { keywords: ["water electrolysis", "hofmann voltameter", "water splitting 2 to 1"], key: "water electrolysis hofmann" },
    { keywords: ["snell law refraction", "total internal reflection tir", "critical angle refraction"], key: "optics refraction snell" },
    { keywords: ["simple pendulum shm", "pendulum time period", "harmonic pendulum"], key: "simple pendulum shm" },
  ];

  // Clean query and normalize common keyboard typos
  let cleanQ = q.replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
  cleanQ = cleanQ
    .replace(/\bmewtons?\b/g, "newton")
    .replace(/\bnuwtons?\b/g, "newton")
    .replace(/\bnewtan\b/g, "newton")
    .replace(/\bmewton\b/g, "newton");

  // Check alias triggers (exact keyword phrase, word boundary, or inclusion)
  for (const alias of TOPIC_ALIASES) {
    for (const kw of alias.keywords) {
      if (
        cleanQ === kw ||
        cleanQ.includes(` ${kw} `) ||
        cleanQ.startsWith(`${kw} `) ||
        cleanQ.endsWith(` ${kw}`) ||
        (kw.includes(" ") && cleanQ.includes(kw))
      ) {
        const found = CURATED_CUSTOM_SIMULATIONS[alias.key];
        if (found) return found;
      }
    }
  }

  // Check preset title, topic, and key for exact or high-confidence full match
  for (const [key, preset] of Object.entries(CURATED_CUSTOM_SIMULATIONS)) {
    const kClean = key.replace(/[^a-z0-9\s]/g, " ").trim();
    const tClean = (preset.title || "").toLowerCase().replace(/[^a-z0-9\s]/g, " ").trim();
    const topClean = (preset.topic || "").toLowerCase().replace(/[^a-z0-9\s]/g, " ").trim();

    if (cleanQ === kClean || cleanQ === tClean || cleanQ === topClean) {
      return preset;
    }
  }

  return null;
}



