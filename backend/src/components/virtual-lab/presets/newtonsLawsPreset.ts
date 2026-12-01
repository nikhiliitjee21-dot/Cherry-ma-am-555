/**
 * newtonsLawsPreset.ts
 * Curated preset specification for Newton's Laws of Motion (F = ma, FBD, Friction)
 * Domain: STEM Mechanics (< 70 LOC)
 */
import { AISimulationSpec } from "../labTypes";

export const NEWTONS_LAWS_PRESET: AISimulationSpec = {
  id: "sim-newtons-laws-motion",
  topic: "Newton's Laws of Motion & F=ma",
  title: "Newton's Laws of Motion: Force, Mass & Acceleration (F = ma)",
  hindiTitle: "न्यूटन के गति के नियम: बल, द्रव्यमान एवं त्वरण (F = ma)",
  subject: "physics",
  grade: "Class 9-11",
  category: "Mechanics & Dynamics",
  conceptFormula: "F_{\\text{net}} = m \\cdot a, \\quad a = \\frac{F_{\\text{app}} - f_k}{m}, \\quad f_k = \\mu m g",
  secondaryFormulas: [
    { label: "Linear Momentum", formula: "p = m \\cdot v" },
    { label: "Kinetic Energy", formula: "E_k = \\frac{1}{2} m v^2" },
    { label: "Action-Reaction (3rd Law)", formula: "\\vec{F}_{12} = -\\vec{F}_{21}" }
  ],
  simulationType: "newtons_laws_motion",
  description: "Investigate Newton's 3 Laws of Motion on an air-track. Observe real-time Free-Body Diagram (FBD) vectors, acceleration, friction opposition, and instantaneous velocity.",
  parameters: [
    { key: "appliedForce", label: "Applied Force (F)", min: 10, max: 100, step: 5, defaultValue: 50, unit: "N", description: "External horizontal pulling force applied to cart.", symbol: "F" },
    { key: "cartMass", label: "Cart Mass (m)", min: 1, max: 20, step: 1, defaultValue: 5, unit: "kg", description: "Inertial mass of the sliding cart.", symbol: "m" },
    { key: "frictionCoeff", label: "Friction Coeff (μ)", min: 0.0, max: 0.4, step: 0.05, defaultValue: 0.1, unit: "ratio", description: "Kinetic friction coefficient of the track surface.", symbol: "μ" }
  ],
  liveOutputs: [
    { key: "acceleration", label: "Net Acceleration (a)", formulaStr: "F_{net} / m", unit: "m/s²", description: "Rate of change of velocity produced by net unbalanced force." },
    { key: "momentum", label: "Linear Momentum (p)", formulaStr: "m \\cdot v", unit: "kg·m/s", description: "Quantity of motion possessed by the cart." }
  ],
  cherryObservation: {
    hinglishGuide: "Arrey wah beta! Newton ka Second Law (F = ma) dekho! Agar mass 5kg hai aur Force 50N, toh acceleration 10 m/s² hoga (minus friction). Mass double karoge toh same force par acceleration aadha ho jayega!",
    keyRuleLaw: "Newton's Second Law of Motion: F_net = dp/dt = m · a",
    examTrap: "Common Mistake: Students forget that inertia depends ONLY on Mass (m), NOT on velocity! A stationary 10kg block has more inertia than a 1kg ball flying at 100 m/s!",
    whatToObserve: [
      "Force badhane se acceleration vector (violet arrow) lamba hota hai aur cart tez bhagti hai.",
      "Mass badhane se acceleration kam hota hai kyunki cart ka inertia zyada hai.",
      "Friction slider ko zero karoge toh Newton ka 1st law dekhega: cart constant velocity se move karegi bina ruke."
    ],
    proTip: "Free Body Diagram me normal reaction N = mg tabhi barabar hote hain jab track perfectly horizontal ho!"
  },
  visualTheme: {
    primaryColor: "#796aef",
    accentColor: "#34d399",
    bgTheme: "slate"
  }
};
