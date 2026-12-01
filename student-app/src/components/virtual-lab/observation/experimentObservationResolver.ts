/**
 * experimentObservationResolver.ts
 * Intelligently resolves rich Socratic Cherry Observations for all Virtual Lab experiments.
 * Completely eliminates raw LaTeX strings, hardcoded lens traps on non-optics labs, and placeholder data.
 * Strict < 200 LOC, 100% modular.
 */
import { LabExperiment, AISimulationSpec, CherrySimObservation } from "../labTypes";
import { matchCuratedSimulation } from "../presets/matchCuratedSimulation";
import { CURATED_CUSTOM_SIMULATIONS } from "../presets/curatedSimulationsRegistry";

const PRESET_OBSERVATION_REGISTRY: Record<string, CherrySimObservation> = {
  "ohms-law": {
    hinglishGuide: "Dekho beta! Agar temperature constant rahe, toh voltage badhane par current linearly badhta hai (V-I straight line graph). Is line ka slope wire ka Resistance (R = ΔV/ΔI) deta hai!",
    keyRuleLaw: "Ohm's Law of Conduction: V = I · R",
    examTrap: "Board Exam Trap: Resistance temperature badhne par badh jata hai! Jyada der switch ON rakhne se Joule heating (I²Rt) ki wajah se V-I graph non-linear ho jata hai!",
    whatToObserve: [
      "Voltage slider badhane par bulb filament ka glow aur electron drift velocity tez hoti hai.",
      "Resistance badhane par current drop ho jata hai (Inversely proportional: I = V/R).",
    ],
    proTip: "Slope of V-I graph = Resistance R. But slope of I-V graph = Conductance G = 1/R!",
  },
  "optics-lens": {
    hinglishGuide: "Dhyan se dekho beta! Jab object 2F1 ke peeche hota hai, toh image real, inverted aur choti banti hai. Jaise-jaise object lens ke paas aata hai, image door aur badi hoti chali jaati hai!",
    keyRuleLaw: "Gaussian Lens Formula: 1/f = 1/v - 1/u",
    examTrap: "Sign convention (Cartesian rules) bhoolna board exam me sabse badi galti hoti hai! Convex lens ke liye f hamesha positive (+) hota hai aur real image ke liye v positive hota hai.",
    whatToObserve: [
      "Object ko F1 aur Optical Centre ke beech laane par image virtual, erect aur magnified banti hai.",
      "Object 2F1 par hone par image exactly 2F2 par same size ki banti hai.",
    ],
    proTip: "Magnification m = v/u. Agar m negative hai toh image real aur inverted hai!",
  },
  "acid-base-ph": {
    hinglishGuide: "Notice karo beta! Equivalence point ke paas pH me achanak rapid jump (sharp S-curve) aata hai. Phenolphthalein indicator neutral solution me colorless rehta hai aur basic medium me pink ban jaata hai!",
    keyRuleLaw: "Neutralization & Sorenson's pH Scale: pH = -log₁₀[H⁺]",
    examTrap: "Exam Trap: Pure water ka pH sirf 25°C par 7 hota hai! Temperature badhane par Kw badhta hai, isliye hot neutral water ka pH 7 se kam ho sakta hai!",
    whatToObserve: [
      "Equivalence point (V = 25 mL) par solution ka color achanak faint pink me convert hota hai.",
      "Dropwise burette addition se pH meter par logarithmic jump observe karein.",
    ],
    proTip: "M₁V₁ = M₂V₂ neutralization equation use karke unknown acid concentration calculate karein.",
  },
  "cell-microscope": {
    hinglishGuide: "Dekho beta! Plant cell me rigid cellulose cell wall aur large central vacuole clearly visible hote hain, jo animal cells me absent hote hain!",
    keyRuleLaw: "Cell Theory & Optical Magnification: M = M_objective × M_eyepiece",
    examTrap: "Exam Trap: Onion peel slide banate waqt air bubbles trap hona sabse common practical mistake hai. Cover slip ko 45° angle par needle ki madad se gently place karein!",
    whatToObserve: [
      "Fine focus knob adjust karne par cell nucleus aur cytoplasm ki boundary sharp hoti hai.",
      "Higher magnification (40x objective) par cell organelles detail me dikhte hain.",
    ],
    proTip: "Staining ke liye safranin ya methylene blue use karte hain taaki nucleus clearly contrast kare.",
  },
  "trig-unit-circle": {
    hinglishGuide: "Dekho beta! Unit circle par kisi bhi angle θ par x-coordinate cos(θ) hota hai aur y-coordinate sin(θ) hota hai. Radius hamesha 1 rehta hai!",
    keyRuleLaw: "Euler's Unit Circle Identity: cos²θ + sin²θ = 1",
    examTrap: "ASTC Rule bhoolna: First quadrant me All positive, Second me Sin positive, Third me Tan positive, aur Fourth me Cos positive!",
    whatToObserve: [
      "Angle 90° par cos(90°) = 0 aur sin(90°) = 1 hota hai.",
      "Tangent line 90° aur 270° par asymptote (infinity) ban jaati hai.",
    ],
    proTip: "Unit circle coordinates: Point P(θ) = (cos θ, sin θ).",
  },
};

export function resolveExperimentObservation(
  activeExp: LabExperiment,
  activeAISim: AISimulationSpec | null,
  isAISimMode: boolean
): CherrySimObservation {
  // 1. AI Simulation Mode
  if (isAISimMode) {
    if (activeAISim?.cherryObservation) {
      return activeAISim.cherryObservation;
    }
    return {
      hinglishGuide: "Select or generate an AI experiment above to view Cherry Ma'am's live Socratic observations and key rules!",
      keyRuleLaw: "Interactive STEM Inquiry & Empirical Verification",
      examTrap: "Always check physical boundary conditions and units before recording observations.",
      whatToObserve: [
        "Tweak the dynamic parameter sliders to observe vector and state changes in real-time.",
        "Compare experimental observations with theoretical governing formulas.",
      ],
      proTip: "Formula intuition helps solve complex competitive problems in seconds.",
    };
  }

  // 2. Direct lookup in dedicated preset observation registry
  const expId = activeExp?.id || "";
  if (PRESET_OBSERVATION_REGISTRY[expId]) {
    return PRESET_OBSERVATION_REGISTRY[expId];
  }

  // 3. Lookup in curated simulation presets by Title or ID
  const curatedMatch =
    matchCuratedSimulation(activeExp?.title || "") ||
    CURATED_CUSTOM_SIMULATIONS[expId] ||
    CURATED_CUSTOM_SIMULATIONS[activeExp?.title?.toLowerCase() || ""];

  if (curatedMatch?.cherryObservation) {
    return curatedMatch.cherryObservation;
  }

  // 4. Domain-Aware Socratic Fallbacks (Physics, Chemistry, Biology, Math)
  const subject = activeExp?.subject || "physics";
  const cleanTitle = activeExp?.title || "Virtual Lab Experiment";
  const cleanCategory = activeExp?.category || "STEM Fundamentals";

  if (subject === "chemistry") {
    return {
      hinglishGuide: `Dekho beta! ${cleanTitle} me chemical reaction kinetics aur molecular collision rates temperature aur concentration ke directly proportional hote hain.`,
      keyRuleLaw: `${cleanTitle} Principles (${cleanCategory})`,
      examTrap: "Exam Trap: Reversible reactions me Le Chatelier's principle dhyan me rakhein; catalyst equilibrium position shift nahi karta, sirf equilibrium jaldi achieve karta hai!",
      whatToObserve: [
        "Concentration aur temperature sliders change karne par reaction rate ka trend observe karein.",
        "Equilibrium state achieve hone par reactant aur product ratio constant ho jata hai.",
      ],
      proTip: `Arrhenius equation k = A·e^(-Ea/RT) ke anusaar temperature badhane par reaction tez hoti hai.`,
    };
  }

  if (subject === "biology") {
    return {
      hinglishGuide: `Notice karo beta! ${cleanTitle} me biological cell structures aur transport processes physiological balance (homeostasis) maintain karne ke liye design kiye gaye hain.`,
      keyRuleLaw: `Biological Homeostasis & Cellular Dynamics (${cleanCategory})`,
      examTrap: "Exam Trap: Osmosis sirf semi-permeable membrane ke through solvent (water) ka high potential se low potential movement hota hai, solutes ka nahi!",
      whatToObserve: [
        "Osmotic tonicity (hypertonic vs hypotonic) badalne par cell turgidity aur volume change observe karein.",
        "Enzymatic reactions optimal pH aur temperature par maximum velocity achieve karti hain.",
      ],
      proTip: "Label diagrams carefully: cell wall plant cells me outer boundary hoti hai, cell membrane inner boundary.",
    };
  }

  if (subject === "mathematics") {
    return {
      hinglishGuide: `Dekho beta! ${cleanTitle} me geometric coordinates aur algebraic equations ka direct 1-to-1 visual correspondence hota hai.`,
      keyRuleLaw: `Mathematical Theorems & Geometric Coordinates (${cleanCategory})`,
      examTrap: "Exam Trap: Graph transformations me f(x - c) function ko RIGHT shift karta hai aur f(x + c) function ko LEFT shift karta hai!",
      whatToObserve: [
        "Coefficients ko slider se adjust karne par curve ka slope, vertex aur intercepts observe karein.",
        "Symmetry axis aur inflection points par equation values check karein.",
      ],
      proTip: "Visual graph intuition competitive exams me fast problem solving ke liye best weapon hai.",
    };
  }

  // Default Physics Fallback
  return {
    hinglishGuide: `Dekho beta! ${cleanTitle} me conservation laws (energy, momentum, and charge) har moment par perfectly satisfy hote hain.`,
    keyRuleLaw: `${cleanTitle} Governing Laws (${cleanCategory})`,
    examTrap: "Exam Trap: Direction vectors aur coordinate axes ke sign conventions hamesha problem ke start me clearly define karein!",
    whatToObserve: [
      "Dynamic parameter sliders ko vary karke physical state variables ka proportional response observe karein.",
      "Equilibrium aur steady-state conditions par net forces aur energy values note karein.",
    ],
    proTip: "Dimensional analysis use karke final numerical answer ki consistency hamesha cross-check karein.",
  };
}
