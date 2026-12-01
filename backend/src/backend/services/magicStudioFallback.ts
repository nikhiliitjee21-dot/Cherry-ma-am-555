/**
 * magicStudioFallback.ts
 * Domain-specific pedagogical fallback synthesizer for Magic Studio.
 * Generates structured, high-yield study aids when Gemini times out or hits network limits.
 * Adheres strictly to < 300 LOC cap, KaTeX math formatting, and rich schema compatibility.
 */
import { MagicStudioPresetId, MagicStudioResult } from "../../types/magicStudio";

export function generateFallbackStudioTransform(
  presetId: MagicStudioPresetId,
  topicHint = "",
  classGrade = "Class 10-12",
  subject = "Science"
): MagicStudioResult {
  const cleanTopic = topicHint.trim() || `${subject} Core Concept`;

  const structuredData: any = {
    stickyNotes: [
      { id: "1", title: "Fundamental Principle", content: `The core governing law for ${cleanTopic} connects input state to output response.`, color: "amber", tag: "Law" },
      { id: "2", title: "Standard SI Units", content: `Always specify standard dimensional units and verify consistency before solving numericals.`, color: "emerald", tag: "Units" },
      { id: "3", title: "Examiner Tip", content: `Directly mention stating conditions and domain assumptions for full marks.`, color: "indigo", tag: "Exam Tip" },
      { id: "4", title: "Key Formula", content: `$$F = m \\cdot a \\quad \\text{or} \\quad \\Delta E = h \\cdot \\nu$$`, color: "cyan", tag: "Formula" }
    ],
    compareTable: {
      title: `${cleanTopic}: Core Distinction Matrix`,
      colA: "Primary Parameter",
      colB: "Secondary Parameter",
      rows: [
        { parameter: "Definition", valA: "Fundamental characteristic under standard conditions", valB: "Derived variation under applied external conditions" },
        { parameter: "Physical Nature", valA: "Scalar / Intrinsic state variable", valB: "Vector / Extrinsic directional response" },
        { parameter: "Mathematical Relation", valA: "$$y = f(x)$$ with linear proportionality", valB: "$$\\Delta y = k \\cdot \\Delta x$$ with differential rate" },
        { parameter: "Exam Importance", valA: "Direct 2-mark statement question", valB: "Numerical application & graph analysis" }
      ]
    },
    timeline: [
      { order: 1, label: "Initial Stage", periodOrStage: "Setup & Conditions", description: "Establish system boundaries and identify known constants." },
      { order: 2, label: "Process Trigger", periodOrStage: "Interaction Phase", description: "Energy or force transfer occurs according to governing laws." },
      { order: 3, label: "Equilibrium", periodOrStage: "Final State", description: "System stabilizes; measurable output reached." }
    ],
    questions: [
      { id: 1, question: `Define ${cleanTopic} and state its SI unit and dimensional formula.`, marks: "2 Marks", answerHint: "Write exact textbook definition + unit in brackets." },
      { id: 2, question: `Derive the mathematical expression governing ${cleanTopic} with labeled diagram.`, marks: "5 Marks", answerHint: "Include labeled sketch, initial assumptions, step-by-step algebra, and box final formula." },
      { id: 3, question: `Give two real-world practical applications and one limitation of this principle.`, marks: "3 Marks", answerHint: "Use bullet points with daily-life examples." }
    ],
    bullets: [
      { id: 1, text: `${cleanTopic} is a foundational pillar in ${subject} for ${classGrade}.`, tag: "Core Fact" },
      { id: 2, text: "Always verify boundary conditions before applying standard formulas.", tag: "Rule" },
      { id: 3, text: "Dimensional consistency checks avoid arithmetic exam blunders.", tag: "Pro-Tip" },
      { id: 4, text: "Graph slope represents the rate of change of the primary variable.", tag: "Graph" },
      { id: 5, text: "Frequently tested in Board Exams and competitive entrance tests.", tag: "High-Yield" }
    ],
    boardSteps: [
      { stepNumber: 1, stepTitle: "Statement & Definition", marks: "1 Mark", content: `Clear, unambiguous statement of ${cleanTopic} without missing keywords.`, keyFormulaOrLaw: "Fundamental Statement" },
      { stepNumber: 2, stepTitle: "Derivation & Working Principle", marks: "2 Marks", content: "Logical transition from first principles to final relationship.", keyFormulaOrLaw: "$$\\nabla \\cdot \\vec{E} = \\frac{\\rho}{\\varepsilon_0}$$" },
      { stepNumber: 3, stepTitle: "Diagram & Formula Box", marks: "1 Mark", content: "Neat ray/schematic diagram with labeled axes and boxed equation.", keyFormulaOrLaw: "$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$" },
      { stepNumber: 4, stepTitle: "Units & Sign Conventions", marks: "1 Mark", content: "Explicitly state SI units, precision limits, and final boxed answer.", keyFormulaOrLaw: "Standard Units" }
    ],
    traps: [
      {
        trapTitle: "Sign Convention Inversion",
        studentBlunder: "Confusing positive and negative signs during vector or coordinate resolution.",
        examinerTrick: "Questions worded with negative coordinates to trigger unverified shortcuts.",
        correctMethod: "Adopt a standard Cartesian sign convention (+y up, +x right) and draw coordinate axes first.",
        proTip: "Never skip the initial free-body or coordinate sketch."
      },
      {
        trapTitle: "Unit Inconsistency",
        studentBlunder: "Mixing centimetres with metres or grams with kilograms in calculations.",
        examinerTrick: "Giving one parameter in cm and another in kg in the question stem.",
        correctMethod: "Convert every given quantity into standard SI units immediately before computation.",
        proTip: "Write 'Given in SI' as your first working line."
      }
    ],
    formulas: [
      {
        name: `${cleanTopic} Governing Relation`,
        latexEquation: "E_k = \\frac{1}{2} m v^2 \\quad \\Longleftrightarrow \\quad P = \\frac{W}{\\Delta t}",
        symbolsMeaning: [
          { symbol: "m", meaning: "Mass of the particle", unit: "kg" },
          { symbol: "v", meaning: "Instantaneous velocity", unit: "m/s" },
          { symbol: "P", meaning: "Power delivered", unit: "Watt (J/s)" }
        ],
        applicationCondition: "Valid in inertial frames under standard non-relativistic conditions."
      }
    ],
    mnemonic: {
      concept: cleanTopic,
      acronym: "F-A-C-T-S",
      expansion: [
        { letter: "F", term: "Formula", explanation: "Write the governing equation first" },
        { letter: "A", term: "Assumptions", explanation: "State initial boundary conditions" },
        { letter: "C", term: "Constants", explanation: "Substitute SI values accurately" },
        { letter: "T", term: "Traps", explanation: "Double-check units and negative signs" },
        { letter: "S", term: "Statement", explanation: "Conclude with units and boxed answer" }
      ],
      visualMnemonicStory: `Imagine locking the facts into a 5-step key before opening the exam question paper.`
    },
    eli5Story: {
      analogyTitle: `The Everyday Playground of ${cleanTopic}`,
      story: `Imagine you are on a skateboard rolling down a smooth slope. The higher you start, the faster you zoom at the bottom! ${cleanTopic} works exactly like that energy trade: nature never wastes anything, it simply transforms one form into another.`,
      takeaways: [
        "Energy is always conserved.",
        "Change happens because of an applied imbalance or force.",
        "The mathematical formula is just a speedometer measuring that exchange."
      ]
    },
    deepdive: {
      observation: `We observe that ${cleanTopic} consistently governs behavior across laboratory trials.`,
      scientificQuestion: `Why does this relationship hold true under all standard reference frames?`,
      derivationProof: `Starting from basic conservation principles: \\int F \\cdot dx = \\Delta K. Integrating yields the exact boxed relation.`,
      coreLaw: `Conservation Law & Universal Principle of Least Action`
    },
    mindmapNodes: [
      { id: "1", label: cleanTopic, type: "root" },
      { id: "2", label: "Core Principles", parentId: "1", type: "branch" },
      { id: "3", label: "Formulas & Units", parentId: "1", type: "branch" },
      { id: "4", label: "Exam PYQ Traps", parentId: "1", type: "branch" },
      { id: "5", label: "Real Applications", parentId: "1", type: "leaf" }
    ]
  };

  return {
    presetId,
    topicTitle: cleanTopic,
    subtitle: "High-Yield Summary (Quick-Sync Synthesizer)",
    generatedAt: Date.now(),
    markdownContent: `### ${cleanTopic} — High-Yield Academic Breakdown\n\n- **Target Level:** ${classGrade} (${subject})\n- **Study Mode:** ${presetId.toUpperCase()}\n- **Key Takeaway:** Master the fundamental definitions, equations, and SI units to score maximum marks.`,
    structuredData
  };
}
