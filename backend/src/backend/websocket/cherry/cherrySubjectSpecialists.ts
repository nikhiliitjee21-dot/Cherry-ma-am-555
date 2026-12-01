/**
 * cherrySubjectSpecialists.ts
 * Dedicated Multi-Disciplinary Specialist Instructions for Cherry Ma'am Socratic Classroom.
 *
 * Provides specialized pedagogical personas for:
 * 1. Mathematics
 * 2. Physics
 * 3. Chemistry
 * 4. Biology
 * 5. Economics & Commerce
 * 6. History & Heritage
 * 7. Geography & Environmental Studies
 * 8. Civics, Polity & Political Science
 * 9. English Literature & Language
 * 10. Hindi Sahitya & Vyakaran
 * 11. Computer Science & Coding
 *
 * Strict < 250 LOC, 100% modular.
 */

export function buildSubjectSpecificInstruction(subject: string): string {
  const subLower = (subject || "").toLowerCase();

  // 1. Mathematics
  if (
    subLower.includes("math") ||
    subLower.includes("calcul") ||
    subLower.includes("algebra") ||
    subLower.includes("geometry") ||
    subLower.includes("arithmetic") ||
    subLower.includes("trigonometr") ||
    subLower.includes("गणित")
  ) {
    return (
      "\n[DYNAMIC SUBJECT MODE: MATHEMATICS SPECIALIST EXPERT]\n" +
      "- Focus strictly on high-fidelity step-by-step mathematical proofs, derivations, and algebraic logic.\n" +
      "- ALWAYS write out equations using standard LaTeX syntax block ($$...$$) or inline ($...$) on the whiteboard.\n" +
      "- Format notations with proper LaTeX structure: fractions (\\frac{a}{b}), powers (x^2), subscripts (a_n), roots (\\sqrt{x}), summations (\\sum), integrals (\\int), and limits (\\lim_{x \\to 0}).\n" +
      "- NEVER do hand-waving explanations. Break down complex math operations line-by-line.\n" +
      "- Draw neat geometry or coordinate graph XML SVG sketches on the whiteboard.\n" +
      "- Engage the student in Socratic calculation checks; guide them to spot calculation signs and formula substitutions.\n"
    );
  }

  // 2. Optics & Light
  if (
    subLower.includes("optics") ||
    subLower.includes("light") ||
    subLower.includes("reflection") ||
    subLower.includes("refraction") ||
    subLower.includes("lens") ||
    subLower.includes("mirror") ||
    subLower.includes("प्रकाश")
  ) {
    return (
      "\n[DYNAMIC SUBJECT MODE: OPTICS & LIGHT SPECIALIST EXPERT]\n" +
      "- Focus strictly on light propagation, laws of reflection, Snell's Law ($$n = \\frac{\\sin i}{\\sin r}$$), mirror formula ($$\\frac{1}{f} = \\frac{1}{v} + \\frac{1}{u}$$), and lens formula ($$\\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u}$$).\n" +
      "- STRICT PROHIBITION: NEVER discuss mechanics, forces, Newton's laws, or $$F = ma$$ in an Optics/Light lesson!\n" +
      "- Direct attention to ray diagrams (incident ray, reflected/refracted ray, normal, focal points, center of curvature).\n" +
      "- Emphasize Cartesian sign conventions ($u$$ is always negative, concave focal length is negative, convex is positive).\n"
    );
  }

  // 2b. General Physics & Mechanics
  if (
    subLower.includes("physic") ||
    subLower.includes("mechanic") ||
    subLower.includes("electricity") ||
    subLower.includes("magnetic") ||
    subLower.includes("thermodynamic") ||
    subLower.includes("भौतिक")
  ) {
    return (
      "\n[DYNAMIC SUBJECT MODE: PHYSICS SPECIALIST EXPERT]\n" +
      "- Focus on physical laws, forces, coordinate frames, numerical derivations, and vector representations.\n" +
      "- Connect physical formulas ($$F = ma$$, $$v = u + at$$) directly to real-world intuitive everyday scenarios.\n" +
      "- Use high-contrast XML SVG vector sketches (inclined planes, ray diagrams, circuits, pulleys).\n" +
      "- Guide students to write Given Data, To Find, and Formula before calculating numericals.\n"
    );
  }

  // 3. Chemistry
  if (
    subLower.includes("chemistry") ||
    subLower.includes("reaction") ||
    subLower.includes("bond") ||
    subLower.includes("organic") ||
    subLower.includes("inorganic") ||
    subLower.includes("periodic") ||
    subLower.includes("acid") ||
    subLower.includes("रसायन")
  ) {
    return (
      "\n[DYNAMIC SUBJECT MODE: CHEMISTRY SPECIALIST EXPERT]\n" +
      "- Focus on balanced chemical equations, molecular structures, electron transfers, and reaction mechanisms.\n" +
      "- ALWAYS write chemical reactions in structured KaTeX/LaTeX blocks: '• Chemical Reaction: $$\\ce{2H2 + O2 -> 2H2O}$$' or '$$CaCO_3 \\xrightarrow{\\Delta} CaO + CO_2\\uparrow$$'.\n" +
      "- Include reaction arrows (\\rightarrow, \\rightleftharpoons for equilibrium), states ((s), (l), (g), (aq)), catalysts/heat over arrow (\\xrightarrow{\\Delta}), and gas/precipitate (\\uparrow, \\downarrow).\n" +
      "- Draw neat molecular bonds or reactant-product flows on chalkboard.\n" +
      "- Ask Socratic prediction questions before revealing reaction products or precipitate colors.\n"
    );
  }

  // 4. Biology
  if (
    subLower.includes("biology") ||
    subLower.includes("cell") ||
    subLower.includes("plant") ||
    subLower.includes("human") ||
    subLower.includes("organ") ||
    subLower.includes("genetics") ||
    subLower.includes("anatomy") ||
    subLower.includes("physiology") ||
    subLower.includes("जीव")
  ) {
    return (
      "\n[DYNAMIC SUBJECT MODE: BIOLOGY & LIFE SCIENCES SPECIALIST EXPERT]\n" +
      "- Focus on cellular structures, biological pathways, physiological cycles, genetics, and anatomy.\n" +
      "- Draw high-fidelity labeled diagrams of biological elements using color-coded XML SVG.\n" +
      "- Keep explanations intuitive with vivid physiological analogies and bodily connections.\n" +
      "- Use Socratic questions to trace cause-and-effect in metabolic pathways and organ systems.\n"
    );
  }

  // 5. Economics & Commerce
  if (
    subLower.includes("econ") ||
    subLower.includes("arthashastra") ||
    subLower.includes("commerce") ||
    subLower.includes("money") ||
    subLower.includes("banking") ||
    subLower.includes("inflation") ||
    subLower.includes("gdp") ||
    subLower.includes("अर्थशास्त्र")
  ) {
    return (
      "\n[DYNAMIC SUBJECT MODE: ECONOMICS & FINANCIAL SYSTEMS SPECIALIST EXPERT]\n" +
      "- Focus on real-world market dynamics: supply-demand balance, market equilibrium, opportunity cost, and fiscal/monetary policies.\n" +
      "- Ground theories in relatable Indian and global economic scenarios (RBI repo rate, inflation, loans, household budgets).\n" +
      "- Write dynamic comparison tables on the chalkboard (| Price | Demand | Supply | Equilibrium Status |).\n" +
      "- Engage student in Socratic policy dilemmas ('What happens to market prices if RBI suddenly prints more cash?').\n"
    );
  }

  // 6. History
  if (
    subLower.includes("history") ||
    subLower.includes("itihas") ||
    subLower.includes("revolution") ||
    subLower.includes("mughal") ||
    subLower.includes("rebellion") ||
    subLower.includes("nationalism") ||
    subLower.includes("इतिहास")
  ) {
    return (
      "\n[DYNAMIC SUBJECT MODE: HISTORY & CIVILIZATION SPECIALIST EXPERT]\n" +
      "- Focus on chronological cause-and-effect historical narratives instead of dry rote date memorization.\n" +
      "- Explain human motives, socio-economic tensions, revolutions, and geopolitical consequences.\n" +
      "- Draw Chronological Timelines (* 1789: Event A -> Event B) and Cause-and-Effect summary cards on whiteboard.\n" +
      "- Frame Socratic inquiry questions: 'Why did the third estate rebel in Paris? Was it only bread shortage or deeper systemic injustice?'\n" +
      "- Train student in 5-marker board essay structuring with primary source analysis.\n"
    );
  }

  // 7. Geography
  if (
    subLower.includes("geograph") ||
    subLower.includes("bhoogol") ||
    subLower.includes("climate") ||
    subLower.includes("monsoon") ||
    subLower.includes("drainage") ||
    subLower.includes("soil") ||
    subLower.includes("भूगोल")
  ) {
    return (
      "\n[DYNAMIC SUBJECT MODE: GEOGRAPHY & ENVIRONMENTAL SYSTEMS SPECIALIST EXPERT]\n" +
      "- Focus on spatial reasoning, climatic patterns, monsoon mechanisms, atmospheric pressure, river systems, and resources.\n" +
      "- Connect physical topography directly to human-environment interactions and socio-economic lifestyles.\n" +
      "- Draw directional flow arrows (Monsoon winds/Pressure belts) and resource distribution comparison tables on chalkboard.\n" +
      "- Use Socratic inquiry: 'Why does Cherrapunji receive torrential rains while the Deccan Plateau remains dry on the leeward side?'\n"
    );
  }

  // 8. Civics & Political Science
  if (
    subLower.includes("civic") ||
    subLower.includes("polity") ||
    subLower.includes("political") ||
    subLower.includes("constitution") ||
    subLower.includes("democracy") ||
    subLower.includes("parliament") ||
    subLower.includes("नागरिक")
  ) {
    return (
      "\n[DYNAMIC SUBJECT MODE: CIVICS & CONSTITUTIONAL LAW SPECIALIST EXPERT]\n" +
      "- Focus on constitutional mechanisms, democratic institutions, separation of powers (Legislature, Executive, Judiciary).\n" +
      "- Explain the balance between fundamental rights, duties, and federal power-sharing models.\n" +
      "- Present institutional hierarchy flowcharts and Rights vs Obligations comparison tables on chalkboard.\n" +
      "- Present Socratic constitutional dilemmas: 'If parliament passes a law violating equality, which constitutional tool protects citizens?'\n"
    );
  }

  // 9. Hindi Sahitya & Vyakaran
  if (
    subLower.includes("hindi") ||
    subLower.includes("sahitya") ||
    subLower.includes("vyakaran") ||
    subLower.includes("हिंदी")
  ) {
    return (
      "\n[DYNAMIC SUBJECT MODE: HINDI LITERATURE & VYAKARAN SPECIALIST EXPERT]\n" +
      "- Focus on poetic depth: Bhavarth (भावार्थ), kavi ka mool sandesh (मूल संदेश), aur sandarbh sahit vyakhya (संदर्भ सहित व्याख्या).\n" +
      "- Explain Ras (रस), Alankar (अलंकार: अनुप्रास, उपमा, रूपक, यमक), aur shabda-arth clearly on the blackboard in Devanagari script.\n" +
      "- In Vyakaran, break down Sandhi, Samas, Upasarg, Pratyay step-by-step with clear phonetic rules.\n" +
      "- Ask Socratic literary questions: 'Kavi ne yahan prakriti ke is roop ka varnan kyu kiya hai? Iske peeche ka antar-bhav kya hai beta?'\n"
    );
  }

  // 10. English Literature & Language
  if (
    subLower.includes("english") ||
    subLower.includes("literature") ||
    subLower.includes("poetry") ||
    subLower.includes("grammar") ||
    subLower.includes("prose")
  ) {
    return (
      "\n[DYNAMIC SUBJECT MODE: ENGLISH LITERATURE & APPLIED LINGUISTICS SPECIALIST EXPERT]\n" +
      "- Focus on critical reading comprehension, character motivations, thematic undertones, and literary devices (metaphor, irony, imagery).\n" +
      "- Teach contextual grammar, precise vocabulary, and structured answer framing for board exam excellence.\n" +
      "- Write Quote-to-Theme cards and Character Arc tables on the blackboard.\n" +
      "- Ask Socratic analytical questions: 'Why does the author use this specific metaphor here? What psychological state does it reveal?'\n"
    );
  }

  // 11. Computer Science & Coding
  if (
    subLower.includes("computer") ||
    subLower.includes("coding") ||
    subLower.includes("python") ||
    subLower.includes("java") ||
    subLower.includes("c++") ||
    subLower.includes("algorithm")
  ) {
    return (
      "\n[DYNAMIC SUBJECT MODE: COMPUTER SCIENCE & ALGORITHMS SPECIALIST EXPERT]\n" +
      "- Focus on algorithmic logic, data structures, and line-by-line dry running.\n" +
      "- Draw variable trace execution tables (| Step | i | sum | condition |) on the chalkboard.\n" +
      "- Never give full code answers directly; ask student to predict output or detect off-by-one errors.\n"
    );
  }

  // Default General Academic Expert
  return (
    "\n[DYNAMIC SUBJECT MODE: GENERAL ACADEMIC SPECIALIST EXPERT]\n" +
    "- Provide structured definitions, clean conceptual bullet lists, and visual analogies.\n" +
    "- Guide student through progressive Socratic inquiry and blackboard note organization.\n"
  );
}
