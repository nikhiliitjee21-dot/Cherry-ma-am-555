import { AISimulationSpec } from "../labTypes";

export const INCLINE_PULLEY_PRESET: AISimulationSpec = {
  id: "sim-atwood-incline",
  topic: "Atwood's Machine & Inclined Plane with Friction",
  title: "Atwood's Machine & Inclined Plane with Friction & FBD",
  hindiTitle: "एटवुड मशीन एवं आनत तल पर घर्षण एवं मुक्त पिण्ड आरेख",
  subject: "physics",
  grade: "Class 11",
  category: "Newton's Laws of Motion & Friction",
  conceptFormula: "a = \\frac{m_1 g - m_2 g \\sin\\theta - f}{m_1 + m_2}, \\quad T = m_1(g - a)",
  secondaryFormulas: [
    { label: "Normal Force", formula: "N = m_2 g \\cos\\theta" },
    { label: "Maximum Static Friction", formula: "f_{s,\\max} = \\mu_s N = \\mu_s m_2 g \\cos\\theta" },
    { label: "String Tension", formula: "T = \\frac{m_1 m_2 g(1 + \\sin\\theta + \\mu \\cos\\theta)}{m_1 + m_2}" },
  ],
  simulationType: "incline_pulley",
  description: "Interactive visualization of Atwood's machine on an inclined plane. Adjust masses, incline angle θ, and friction coefficient to observe Free Body Diagrams (FBD) and acceleration in real-time.",
  parameters: [
    { key: "inclineAngle", label: "Incline Angle (θ)", min: 10, max: 75, step: 0.5, defaultValue: 35.3, unit: "deg", description: "Angle of the inclined plane slope with horizontal.", symbol: "θ" },
    { key: "m2Mass", label: "Mass on Incline (m₂)", min: 1, max: 30, step: 0.5, defaultValue: 10, unit: "kg", description: "Mass of the block resting on the inclined plane.", symbol: "m₂" },
    { key: "m1Mass", label: "Hanging Mass (m₁)", min: 1, max: 30, step: 0.5, defaultValue: 6.3, unit: "kg", description: "Mass of the vertical hanging counterweight.", symbol: "m₁" },
    { key: "frictionCoeff", label: "Coefficient of Friction (μ)", min: 0.0, max: 0.8, step: 0.02, defaultValue: 0.28, unit: "ratio", description: "Coefficient of friction between block m₂ and inclined plane.", symbol: "μ" },
  ],
  liveOutputs: [
    { key: "accel", label: "Acceleration (a)", formulaStr: "\\frac{m_1 g - m_2 g\\sin\\theta - f}{m_1 + m_2}", unit: "m/s²", description: "Net acceleration of the coupled block-pulley system." },
    { key: "tension", label: "String Tension (T)", formulaStr: "m_1(g - a)", unit: "N", description: "Tension force throughout the ideal massless string." },
    { key: "friction", label: "Friction Force (f)", formulaStr: "\\min(|F_{\\text{drive}}|, \\mu N)", unit: "N", description: "Static or kinetic friction acting on block m₂ opposing motion." },
    { key: "normal", label: "Normal Force (N)", formulaStr: "m_2 g \\cos\\theta", unit: "N", description: "Normal contact force exerted by inclined surface on block m₂." },
  ],
  cherryObservation: {
    hinglishGuide: "Dhyan se dekho beta! Incline par block m₂ par chaar forces lag rahe hain: Normal force N surface ke perpendicular hai, Weight m₂g vertically downwards hai jise hum mg*sinθ aur mg*cosθ me resolve karte hain. Hanging block m₁ ka weight m₁g ise upar khinchne ki koshish karta hai. Agar driving force (m₁g - m₂g*sinθ) maximum static friction (μN) se chhota hai, toh system equilibrium me rehta hai aur acceleration 0 hota hai!",
    keyRuleLaw: "Newton's Second Law of Motion & Coulomb's Law of Friction",
    examTrap: "Exam Trap: Hamesha yaad rakhein ki Static friction ek self-adjusting force hai! Jab tak driving force μN se bada na ho jaye, tab tak friction = driving force rehta hai aur a = 0 rehta hai!",
    whatToObserve: [
      "Angle θ badhane se Normal Force N ghat-ta hai jisse maximum friction force kam ho jata hai.",
      "Jab m₁g > m₂g*sinθ + μN hota hai, tab system positive acceleration ke sath m₁ niche aur m₂ upar move karta hai.",
      "Free Body Diagram me sabhi vectors (N, T, f, mg) live values ke sath update hote hain."
    ],
    proTip: "IIT-JEE Special: Critical angle jahan bina hanging mass ke block slide karna shuru karta hai woh Angle of Repose θ_r = tan⁻¹(μ) hota hai!"
  },
  visualTheme: {
    primaryColor: "#38bdf8",
    accentColor: "#22c55e",
    bgTheme: "slate"
  }
};
