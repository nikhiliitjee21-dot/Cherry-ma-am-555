/**
 * synthesizeAISimManual.ts
 * Synthesizes aim, apparatus, procedure, precautions & viva-voce questions
 * dynamically for any AI-generated STEM simulation.
 *
 * Strict < 120 LOC, 100% modular.
 */
import { AISimulationSpec, LabManualStep, VivaQuestion } from "./labTypes";

export interface AISimManualData {
  aim: string;
  apparatus: string[];
  procedure: LabManualStep[];
  precautions: string[];
  vivaQuestions: VivaQuestion[];
}

export function synthesizeAISimManual(spec: AISimulationSpec | null): AISimManualData {
  if (!spec) {
    return {
      aim: "Select or generate an AI simulation to explore interactive physics, chemistry, and mathematics principles.",
      apparatus: ["AI Science Simulation Canvas", "Dynamic Parameter Controls", "Virtual Sensor Instruments"],
      procedure: [
        {
          stepNumber: 1,
          title: "Generate / Select Topic",
          instruction: "Choose any curriculum science concept or select an inspiration chip above to load real-time physics models.",
        },
        {
          stepNumber: 2,
          title: "Adjust Parameters",
          instruction: "Use the live sliders below to tweak physical quantities and observe immediate vector/state transformations.",
        },
      ],
      precautions: ["Always verify parameter ranges before running high-energy simulations."],
      vivaQuestions: [
        {
          question: "How do virtual lab simulations assist in conceptual understanding?",
          answer: "By providing direct cause-and-effect visualization of governing mathematical formulas that are difficult or hazardous to demonstrate in physical laboratories.",
        },
      ],
    };
  }

  // 1. Aim
  const aim = spec.description
    ? `To investigate and experimentally verify the principles of ${spec.title} (${spec.conceptFormula}). ${spec.description}`
    : `To investigate the quantitative relationship and governing laws in ${spec.title}.`;

  // 2. Apparatus
  const apparatus = [
    `Virtual ${spec.category || spec.subject} Simulation Bench`,
    ...spec.parameters.map((p) => `Variable ${p.label} Control (${p.unit || "unit"})`),
    ...(spec.liveOutputs || []).map((o) => `Digital ${o.label} Meter`),
  ].slice(0, 5);

  // 3. Procedure Steps
  const p1 = spec.parameters[0]?.label || "primary parameter";
  const p2 = spec.parameters[1]?.label || "secondary variable";
  const out1 = spec.liveOutputs[0]?.label || "system response";

  const procedure: LabManualStep[] = [
    {
      stepNumber: 1,
      title: "System Initialization",
      instruction: `Set the baseline initial parameters for ${p1} and ensure the simulation engine is running in real-time mode.`,
      tip: `Governing Law: ${spec.cherryObservation?.keyRuleLaw || spec.conceptFormula}`,
    },
    {
      stepNumber: 2,
      title: `Systematic Variation of ${p1}`,
      instruction: `Vary ${p1} in measured step increments while keeping ${p2} at a constant reference baseline.`,
    },
    {
      stepNumber: 3,
      title: `Data Recording & Telemetry Tracking`,
      instruction: `Observe the live output gauge for ${out1} and log the reading into the practical observation table after each trial.`,
      tip: spec.cherryObservation?.whatToObserve?.[0] || undefined,
    },
    {
      stepNumber: 4,
      title: "Mathematical Verification & Conclusion",
      instruction: `Compare the experimental curve against the theoretical formula ${spec.conceptFormula} to confirm adherence to the scientific law.`,
      tip: spec.cherryObservation?.proTip || undefined,
    },
  ];

  // 4. Precautions
  const precautions = [
    spec.cherryObservation?.examTrap
      ? `Caution / Exam Trap: ${spec.cherryObservation.examTrap}`
      : "Ensure steady-state equilibrium before recording numerical readings.",
    "Avoid rapid discontinuous slider changes to prevent numerical divergence in differential equations.",
    "Verify SI unit consistency when cross-checking with theoretical values.",
  ];

  // 5. Viva-Voce Questions
  const vivaQuestions: VivaQuestion[] = [
    {
      question: `What is the fundamental scientific principle governing ${spec.title}?`,
      answer: `It is governed by ${spec.cherryObservation?.keyRuleLaw || "the laws of " + spec.category}, formulated mathematically as ${spec.conceptFormula}.`,
      formula: spec.conceptFormula,
    },
    {
      question: `How does changing ${p1} affect the system output ${out1}?`,
      answer: `Based on the theoretical model, ${p1} directly impacts ${out1} in accordance with ${spec.conceptFormula}. ` +
        (spec.cherryObservation?.whatToObserve?.[1] || "Observe the proportional trend on the telemetry gauges."),
    },
    {
      question: "What is the most critical exam trap or misconception students encounter in this topic?",
      answer: spec.cherryObservation?.examTrap || "Failing to account for sign conventions or boundary conditions.",
    },
  ];

  if (spec.cherryObservation?.proTip) {
    vivaQuestions.push({
      question: "What is a practical real-world engineering or scientific insight related to this experiment?",
      answer: spec.cherryObservation.proTip,
    });
  }

  return { aim, apparatus, procedure, precautions, vivaQuestions };
}
