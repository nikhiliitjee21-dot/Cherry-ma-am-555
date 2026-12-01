/**
 * springMassPreset.ts
 * Curated preset specification for Spring-Mass Harmonic Oscillation (Hooke's Law & SHM)
 * Strict < 70 LOC, 100% modular.
 */
import { AISimulationSpec } from "../labTypes";

export const SPRING_MASS_SHM_PRESET: AISimulationSpec = {
  id: "sim-spring-mass-shm",
  topic: "Spring-Mass Harmonic Oscillation & Hooke's Law",
  title: "Spring-Mass Harmonic Oscillation & Restoring Force",
  hindiTitle: "कमानी-द्रव्यमान सरल आवर्त गति एवं प्रत्यनयन बल",
  subject: "physics",
  grade: "Class 11",
  category: "Harmonic Motion & SHM",
  conceptFormula: "F_s = -k \\cdot x, \\quad T = 2\\pi \\sqrt{\\frac{m}{k}}, \\quad E_{\\text{total}} = \\frac{1}{2}kA^2",
  secondaryFormulas: [
    { label: "Angular Frequency", formula: "\\omega = \\sqrt{\\frac{k}{m}}" },
    { label: "Maximum Speed", formula: "v_{\\max} = \\omega \\cdot A" },
    { label: "Maximum Acceleration", formula: "a_{\\max} = \\omega^2 \\cdot A" }
  ],
  simulationType: "spring_oscillation",
  description: "Investigate Simple Harmonic Motion (SHM) of a vertical spring-mass system. Observe real-time restoring force vectors, velocity phase shift, and energy trade-off between elastic potential and kinetic energy.",
  parameters: [
    { key: "springConstant", label: "Spring Stiffness (k)", min: 10, max: 200, step: 5, defaultValue: 50, unit: "N/m", description: "Spring constant k measuring stiffness.", symbol: "k" },
    { key: "mass", label: "Oscillator Mass (m)", min: 0.5, max: 10, step: 0.5, defaultValue: 2, unit: "kg", description: "Inertial mass of the attached oscillating bob.", symbol: "m" },
    { key: "amplitude", label: "Initial Displacement (A)", min: 10, max: 80, step: 5, defaultValue: 40, unit: "mm", description: "Initial stretch distance from equilibrium.", symbol: "A" }
  ],
  liveOutputs: [
    { key: "frequency", label: "Natural Frequency (f)", formulaStr: "\\frac{1}{2\\pi}\\sqrt{k / m}", unit: "Hz", description: "Oscillation cycles per second." },
    { key: "timePeriod", label: "Time Period (T)", formulaStr: "2\\pi\\sqrt{m / k}", unit: "s", description: "Time taken for one complete oscillation cycle." },
    { key: "totalEnergy", label: "Mechanical Energy (E)", formulaStr: "0.5 \\times k \\times (A/1000)^2", unit: "J", description: "Conserved total mechanical energy." }
  ],
  cherryObservation: {
    hinglishGuide: "Dhyan se dekho beta! Spring mass system me time period T = 2π√(m/k) amplitude par bilkul depend nahi karta! Mass m badhane se time period badhta hai, jabki spring stiffness k badhane se oscillation tez ho jata hai.",
    keyRuleLaw: "Hooke's Law of Elasticity & Simple Harmonic Motion",
    examTrap: "Exam Trap: Students often think pulling the spring further increases its period. Amplitude does NOT affect the time period in ideal SHM!",
    whatToObserve: [
      "Mean position (x = 0) par velocity maximum hoti hai aur restoring force zero hota hai.",
      "Extreme points par potential energy maximum aur kinetic energy zero hoti hai.",
      "Stiffer spring (high k) system ko higher frequency se oscillate karwati hai."
    ],
    proTip: "Formula: T = 2π√(m/k). Notice that frequency f = 1/T."
  },
  visualTheme: {
    primaryColor: "#796aef",
    accentColor: "#38bdf8",
    bgTheme: "slate"
  }
};

export default SPRING_MASS_SHM_PRESET;
