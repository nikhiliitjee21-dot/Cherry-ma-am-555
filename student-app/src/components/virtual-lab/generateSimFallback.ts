/**
 * generateSimFallback.ts
 * Generates an instant high-fidelity fallback simulation spec when Gemini API
 * times out, is offline, or hits rate limits.
 *
 * Strict < 110 LOC, 100% modular.
 */
import { AISimulationSpec } from "./labTypes";
import { matchCuratedSimulation } from "./customSimPresets";

export function buildFallbackSimulation(
  topic: string,
  grade: string = "Class 11",
  subject: string = "physics"
): AISimulationSpec {
  const cleanTopic = topic.trim();

  // 1. Check curated library first
  const curated = matchCuratedSimulation(cleanTopic);
  if (curated) {
    return {
      ...curated,
      id: `sim-curated-fb-${Date.now()}`,
      topic: cleanTopic,
    };
  }

  // 2. High-fidelity procedural fallback for novel topics
  return {
    id: `sim-proc-fb-${Date.now()}`,
    topic: cleanTopic,
    title: `${cleanTopic}: Dynamic Lab Simulation`,
    hindiTitle: `${cleanTopic}: प्रायोगिक सिमुलेशन`,
    subject: (subject as any) || "physics",
    grade: grade || "Class 11",
    category: "STEM Mechanics & Dynamics",
    conceptFormula: "\\frac{d^2 x}{dt^2} + 2\\gamma \\frac{dx}{dt} + \\omega_0^2 x = F_0 \\cos(\\omega t)",
    simulationType: "spring_oscillation",
    description: `Interactive mathematical simulation modeling ${cleanTopic}. Adjust parameters to analyze state responses, energy transfer, and harmonic phase equilibrium.`,
    parameters: [
      {
        key: "appliedForce",
        label: "Driver Amplitude (F0)",
        min: 10,
        max: 100,
        step: 5,
        defaultValue: 50,
        unit: "N",
        description: "External driving force amplitude",
        symbol: "F_0",
      },
      {
        key: "frequency",
        label: "Oscillation Frequency (ω)",
        min: 1,
        max: 20,
        step: 1,
        defaultValue: 6,
        unit: "rad/s",
        description: "Angular frequency of system",
        symbol: "ω",
      },
      {
        key: "dampingFactor",
        label: "Damping Coefficient (γ)",
        min: 0.1,
        max: 5,
        step: 0.1,
        defaultValue: 0.8,
        unit: "N·s/m",
        description: "System dissipative friction coefficient",
        symbol: "γ",
      },
      {
        key: "systemMass",
        label: "System Mass (m)",
        min: 1,
        max: 20,
        step: 1,
        defaultValue: 5,
        unit: "kg",
        description: "Inertial mass component",
        symbol: "m",
      },
    ],
    liveOutputs: [
      {
        key: "displacement",
        label: "State Position (x)",
        formulaStr: "(appliedForce / systemMass) * 0.1",
        unit: "m",
        description: "Instantaneous physical displacement",
      },
      {
        key: "resonanceRatio",
        label: "Resonance Q-Factor",
        formulaStr: "frequency / (2 * dampingFactor)",
        unit: "Q",
        description: "Resonance sharpness factor",
      },
    ],
    cherryObservation: {
      hinglishGuide: `Dekho beta! ${cleanTopic} me jab driving frequency natural frequency ke paas aati hai, tab system maximum resonance achieve karta hai! Damping badhane par amplitude drop hota hai.`,
      keyRuleLaw: `Conservation Laws & Dynamic Harmonic Equilibrium in ${cleanTopic}`,
      examTrap: "Damping energy dissipate karti hai, isliye resonant frequency thodi si shift ho jati hai!",
      whatToObserve: [
        "Frequency change karne par system ka amplitude dramatically vary hota hai.",
        "Damping badhane par oscillations quickly steady state me settle ho jate hain.",
      ],
      proTip: "Engineering structures (jaise bridges aur circuits) me damping critical hoti hai taaki catastrophic resonance na ho!",
    },
    visualTheme: {
      primaryColor: "#796aef",
      accentColor: "#4f46e5",
      bgTheme: "dark",
    },
  };
}

export default buildFallbackSimulation;
