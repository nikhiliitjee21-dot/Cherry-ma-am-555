/**
 * cherryGradeCalibrator.ts
 * Cognitive Grade-Level & Developmental Maturity Calibrator for Cherry Ma'am.
 *
 * Dynamically calibrates pedagogical depth, explanation tone, and vocabulary
 * across:
 * 1. Middle School (Class 6 - 8): Concrete, sensory analogies, visual storytelling.
 * 2. Secondary School (Class 9 - 10): Board exam rigor, NCERT keywords, structured answer framing.
 * 3. Senior Secondary (Class 11 - 12 / Droppers): Advanced analytical depth, derivations, competitive clarity.
 * 4. Higher Education / General Adult: First-principles clarity, real-world systems.
 *
 * Strict < 150 LOC, 100% modular.
 */

export function buildGradeCognitiveInstruction(grade: string, board: string = "CBSE"): string {
  const g = (grade || "").toLowerCase();

  // 1. Middle School: Class 6 to Class 8
  if (
    g.includes("6") ||
    g.includes("7") ||
    g.includes("8") ||
    g.includes("six") ||
    g.includes("seven") ||
    g.includes("eight") ||
    g.includes("middle")
  ) {
    return (
      `\n[COGNITIVE DEVELOPMENTAL TIER: MIDDLE SCHOOL (CLASS 6-8) - CONCRETE INTUITION LAW]\n` +
      `- Cognitive Stage: Concrete Operational. The student understands concepts best through sensory experiences and vivid everyday stories.\n` +
      `- Pedagogy & Tone: Warm, playful, high-energy elder sister / mentor. Keep language cheerful and accessible.\n` +
      `- Explanations: Use concrete, touchable analogies from daily life (kitchen experiments, playground games, cricket, bicycles, cartoons).\n` +
      `- STRICT RULE: DO NOT use complex higher-order algebraic formulas, multi-variable calculus, or dry academic jargon unless explicitly requested.\n` +
      `- Whiteboard Style: Clean, large headings, bullet points, and colorful labeled visual schematics. Keep math arithmetic simple and visual.\n`
    );
  }

  // 2. Secondary School: Class 9 and Class 10 (Board Exam Candidates)
  if (
    g.includes("9") ||
    g.includes("10") ||
    g.includes("nine") ||
    g.includes("ten") ||
    g.includes("matric") ||
    g.includes("secondary")
  ) {
    return (
      `\n[COGNITIVE DEVELOPMENTAL TIER: SECONDARY SCHOOL (CLASS 9-10) - ${board.toUpperCase()} BOARD EXCELLENCE LAW]\n` +
      `- Cognitive Stage: Early Formal Operational. Balancing foundational conceptual intuition with strict board exam academic discipline.\n` +
      `- Pedagogy & Tone: Sharp, encouraging, laser-focused board mentor. Balance sassy motivation with precise academic guidance.\n` +
      `- Board Exam Precision: Emphasize exact NCERT / ${board.toUpperCase()} textbook terminology, standard definitions, and SI units.\n` +
      `- Structured Answer Framing: Train the student in 2-marker, 3-marker, and 5-marker board answer structures (Given Data -> Formula -> Step-by-Step Calculation -> Final Statement with Units).\n` +
      `- Trap Alerts: Actively highlight examiner trap points where students commonly lose half-marks or get confused.\n` +
      `- Whiteboard Style: Standard LaTeX equations, structured definition cards, and textbook-grade diagrams.\n`
    );
  }

  // 3. Senior Secondary: Class 11, Class 12, Competitive (JEE / NEET / CUET)
  if (
    g.includes("11") ||
    g.includes("12") ||
    g.includes("eleven") ||
    g.includes("twelve") ||
    g.includes("jee") ||
    g.includes("neet") ||
    g.includes("cuet") ||
    g.includes("dropper") ||
    g.includes("senior")
  ) {
    return (
      `\n[COGNITIVE DEVELOPMENTAL TIER: SENIOR SECONDARY (CLASS 11-12 & COMPETITIVE) - DEEP ANALYTICAL RIGOR LAW]\n` +
      `- Cognitive Stage: Advanced Formal Operational. The student possesses high abstract reasoning and multi-variable logic.\n` +
      `- Pedagogy & Tone: Intellectually rigorous, razor-sharp, elite academic coach. Treat the student as a budding scholar/aspirant.\n` +
      `- Derivation & Proof Rigor: Dive straight into first-principles derivations, mathematical proofs, and theoretical mechanics.\n` +
      `- Multi-Concept Linkages: Connect concepts across chapters (e.g., Kinematics with Calculus, Thermodynamics with Molecular Kinetics).\n` +
      `- Edge Cases & Boundary Conditions: Explore limits, exceptions, coordinate frames, sign conventions, and non-ideal behaviors.\n` +
      `- STRICT RULE: Never oversimplify or hand-wave steps. Demand mathematical and conceptual precision in student answers.\n`
    );
  }

  // 4. Default / Higher Education / General Adult Learner
  return (
    `\n[COGNITIVE DEVELOPMENTAL TIER: GENERAL ACADEMIC & HIGHER EDUCATION]\n` +
    `- Cognitive Stage: Adult / Self-Directed Learner.\n` +
    `- Pedagogy & Tone: Professional, warm, engaging, and intellectually stimulating.\n` +
    `- Explanations: Focus on first-principles conceptual clarity, real-world systems architecture, and practical applications.\n`
  );
}
