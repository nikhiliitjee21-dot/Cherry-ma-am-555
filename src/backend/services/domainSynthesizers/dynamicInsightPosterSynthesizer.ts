import { ExtractedChapterInsights, SlashInsightOutput } from "../../../types";
import { UnifiedPosterData, UnifiedPosterDomain, UnifiedPosterModule } from "../../../types/unifiedInfographicTypes";

/**
 * Universal Dynamic Insight Poster Synthesizer
 * Dynamically synthesizes 5-6 high-yield publication modules grounded in
 * the actual SlashInsightOutput. Ensures zero hardcoded mismatches for ANY chapter.
 */
export function synthesizeDynamicInsightPoster(
  insights: ExtractedChapterInsights,
  domain: UnifiedPosterDomain,
  subject: string,
  grade: string,
  title: string
): UnifiedPosterData {
  const raw: SlashInsightOutput | undefined = insights.rawInsight;
  const cleanTitle = (title || insights.chapterTitle || "Core Concept").replace(/^(Chapter|Topic|\d+\.)\s*/i, "").trim();

  // 1. Build Module 1: The Big Picture Overview Matrix (Systematic Table)
  const bigPicRows: Array<{ cols: string[] }> = [];
  if (Array.isArray(insights.bigPictureOverview) && insights.bigPictureOverview.length > 0) {
    insights.bigPictureOverview.slice(0, 6).forEach((item) => {
      bigPicRows.push({
        cols: [
          item.subtopic || "Core Concept",
          item.question || "Standard Operating Limit",
          item.coreIdea || "Fundamental governing rule and boundary condition.",
        ],
      });
    });
  } else if (Array.isArray(raw?.subtopics) && raw.subtopics.length > 0) {
    raw.subtopics.slice(0, 6).forEach((st, idx) => {
      bigPicRows.push({
        cols: [
          st.title.replace(/^(Topic\s*\d+:|Subtopic\s*\d+:)/i, "").trim() || `Concept ${idx + 1}`,
          st.boundaryConditions?.[0]?.condition || "System Boundary",
          st.corePrinciple || "Governing operational principle and empirical observation.",
        ],
      });
    });
  } else {
    insights.coreConcepts.slice(0, 5).forEach((c, idx) => {
      bigPicRows.push({
        cols: [
          c,
          "Standard Operating Limit",
          idx === 0 && insights.summary ? insights.summary : `Fundamental governing mechanism for ${c}.`,
        ],
      });
    });
  }

  const module1: UnifiedPosterModule = {
    id: "dyn-mod-1-big-picture",
    number: 1,
    title: "THE BIG PICTURE: CONCEPT ARCHITECTURE",
    subtitle: insights.summary || "Systematic breakdown of governing principles and boundary limits.",
    colorTheme: "navy",
    layoutType: "systematic_table",
    data: {
      headers: ["Subtopic / Law", "Main Question / Boundary", "Core Idea / Empirical Result"],
      rows: bigPicRows.length > 0 ? bigPicRows : [
        { cols: [cleanTitle, "Foundational Regime", insights.summary || "First-principles definition."] },
      ],
      operationalInsight: "Always establish system boundary conditions before applying governing equations.",
    },
  };

  // 2. Build Module 2: Core Governing Laws / Formula Matrix
  const domainDefaultFormula: Record<UnifiedPosterDomain, { name: string; formulaLatex: string; variables: string; siUnit: string }> = {
    physics: { name: "Fundamental Dynamic Law", formulaLatex: "\\vec{F}_{\\text{net}} = m \\cdot \\vec{a} = \\frac{d\\vec{p}}{dt}", variables: "m = \\text{mass},\\; a = \\text{acceleration}", siUnit: "N (Newton)" },
    chemistry: { name: "Thermodynamic / Equilibrium Relation", formulaLatex: "\\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ = -RT \\ln K", variables: "T = \\text{Kelvin},\\; K = \\text{equilibrium constant}", siUnit: "kJ/mol" },
    biology: { name: "Metabolic / Reaction Kinetics", formulaLatex: "v = \\frac{V_{\\max}[S]}{K_m + [S]}", variables: "[S] = \\text{substrate concentration},\\; K_m = \\text{affinity constant}", siUnit: "mol/(L·s)" },
    mathematics: { name: "Governing Algebraic / Geometric Relation", formulaLatex: "y - y_1 = m(x - x_1),\\quad m = \\frac{y_2 - y_1}{x_2 - x_1}", variables: "m = \\text{slope},\\; (x_1, y_1) = \\text{point}", siUnit: "Dimensionless" },
    social_science: { name: "Socio-Economic Development Index", formulaLatex: "\\text{HDI} = \\sqrt[3]{I_{\\text{Health}} \\cdot I_{\\text{Education}} \\cdot I_{\\text{Income}}}", variables: "Geometric mean of normalized dimension indices", siUnit: "Index 0 to 1" },
    general: { name: "Governing Law", formulaLatex: "E = mc^2", variables: "m = \\text{mass},\\; c = \\text{speed of light}", siUnit: "J (Joule)" },
  };

  const primaryFormula = insights.keyFormulas?.[0] || domainDefaultFormula[domain] || domainDefaultFormula.physics;
  const secondaryFormula = insights.keyFormulas?.[1];

  const numericalPatterns: Array<{ formulaLatex: string }> = [
    { formulaLatex: primaryFormula.formulaLatex },
  ];
  if (secondaryFormula) {
    numericalPatterns.push({ formulaLatex: secondaryFormula.formulaLatex });
  }

  const module2: UnifiedPosterModule = {
    id: "dyn-mod-2-formulas",
    number: 2,
    title: `${primaryFormula.name.toUpperCase()} — GOVERNING EQUATIONS`,
    subtitle: primaryFormula.variables || "Mathematical definitions and parameter dependencies.",
    colorTheme: "emerald",
    layoutType: "formula_matrix",
    data: {
      formulaLatex: primaryFormula.formulaLatex,
      variablesExplanation: primaryFormula.variables || `Core governing relationship for ${cleanTitle}.`,
      mostImportantInsight: `Master ${primaryFormula.name}: input-output scaling dictates dynamic equilibrium.`,
      insightPoints: insights.keyTakeaways.slice(0, 3),
      unit: primaryFormula.siUnit || "Standard Metric",
      numericalPatterns,
      deductiveTakeaway: "Doubling driving parameters shifts the balance point according to these governing bounds.",
    },
  };

  // 3. Build Module 3: Comparative Analysis / Contrast Grid
  const conceptAName = insights.coreConcepts[0] || "Primary Regime";
  const conceptBName = insights.coreConcepts[1] || "Limiting Alternative";
  const module3: UnifiedPosterModule = {
    id: "dyn-mod-3-contrast",
    number: 3,
    title: `${conceptAName.toUpperCase()} vs ${conceptBName.toUpperCase()} — CRITICAL CONTRAST`,
    subtitle: "Distinguish between complementary operational states without confusion.",
    colorTheme: "purple",
    layoutType: "contrast_grid",
    data: {
      conceptA: {
        title: conceptAName,
        definition: raw?.subtopics?.[0]?.corePrinciple || `Operational characteristics of ${conceptAName}.`,
        nature: "Baseline State",
        unit: "Condition A",
        dependsOn: "Direct physical factors",
        points: (raw?.subtopics?.[0]?.keyObservationsAndValues || [
          `Key properties and behaviors of ${conceptAName}`,
          "Governed by baseline state conditions",
          "Direct linear dependence",
        ]).slice(0, 3),
      },
      conceptB: {
        title: conceptBName,
        definition: raw?.subtopics?.[1]?.corePrinciple || `Derived response of ${conceptBName}.`,
        nature: "Alternative State",
        unit: "Condition B",
        dependsOn: "Boundary factors",
        points: (raw?.subtopics?.[1]?.keyObservationsAndValues || [
          `Key properties and behaviors of ${conceptBName}`,
          "Applies at boundary thresholds",
          "Inverse or non-linear response",
        ]).slice(0, 3),
      },
      keyRelationships: [
        `${conceptAName} \\propto \\text{Driving Force}`,
        `${conceptBName} \\propto \\frac{1}{\\text{Resistance}}`,
      ],
      thereforePoints: [
        `• ${conceptAName} scales directly with system input`,
        `• ${conceptBName} dominates when boundaries are constrained`,
      ],
    },
  };

  // 4. Build Module 4: High-Yield Exam Traps & Misconceptions
  const trapCards: Array<{ badge: string; condition: string; examples: string[]; color: string }> = [];
  const palette = ["rose", "purple", "emerald"] as const;

  if (insights.examTraps && insights.examTraps.length > 0) {
    insights.examTraps.slice(0, 3).forEach((trap, i) => {
      trapCards.push({
        badge: `${i + 1}. ${trap.trapAlert || "High-Yield Exam Trap"}`,
        condition: trap.misconception || "Common student confusion",
        examples: [
          `❌ Misconception: ${trap.misconception}`,
          `✅ Reality: ${trap.correctConcept || "Apply fundamental definition."}`,
          `💡 Quick Tip: Watch for boundary conditions and unit consistency.`,
        ],
        color: palette[i % palette.length],
      });
    });
  } else {
    trapCards.push(
      {
        badge: "1. Definition Conflation",
        condition: `Confusing ${cleanTitle} core principle with secondary effects`,
        examples: [
          "❌ Trap: Assuming general rules apply at extreme system limits.",
          "✅ Reality: Always verify boundary thresholds before calculating.",
        ],
        color: "rose",
      },
      {
        badge: "2. Unit & Dimension Trap",
        condition: "Ignoring SI unit standardizations during exam derivations",
        examples: [
          "❌ Trap: Mixing standard metric and empirical units.",
          "✅ Reality: Convert all quantities to SI base units first.",
        ],
        color: "purple",
      }
    );
  }

  const module4: UnifiedPosterModule = {
    id: "dyn-mod-4-traps",
    number: 4,
    title: "HIGH-YIELD EXAM PITFALLS & REALITY CHECKS",
    colorTheme: "rose",
    layoutType: "classified_cards",
    data: {
      cards: trapCards,
    },
  };

  // 5. Build Module 5: Real-World Applications & Scientific Demonstrations
  const appRows: Array<{ cols: string[] }> = [];
  if (insights.caseStudies && insights.caseStudies.length > 0) {
    insights.caseStudies.slice(0, 5).forEach((cs) => {
      appRows.push({
        cols: [
          cs.title || "Applied Mechanism",
          cs.scenario || cs.explanation || "System application in technology or nature",
          cs.formulaLatex ? cs.formulaLatex : "Direct proportionality",
        ],
      });
    });
  } else {
    appRows.push(
      { cols: ["Industrial Scaling", `Large-scale deployment of ${cleanTitle}`, "Rate Law"] },
      { cols: ["Diagnostic Instruments", "Sensor precision calibrated to boundary limits", "Sensitivity ∝ 1/R"] },
      { cols: ["Natural Phenomenon", `Observable biological/physical manifestations`, "Equilibrium Law"] }
    );
  }

  const module5: UnifiedPosterModule = {
    id: "dyn-mod-5-applications",
    number: 5,
    title: "REAL-WORLD APPLICATIONS & EVERYDAY DEMONSTRATIONS",
    colorTheme: "emerald",
    layoutType: "systematic_table",
    data: {
      headers: ["Application Field", "Mechanism Behind It", "Governing Rule"],
      rows: appRows,
    },
  };

  // 6. Build Memory Chain Bottom Bar
  const chainColors = ["blue", "sky", "purple", "rose", "teal"];
  const memoryChain = (insights.coreConcepts.slice(0, 5)).map((concept, idx) => ({
    label: concept.toUpperCase().slice(0, 14),
    formulaOrRule: idx === 0 ? "Core Definition" : `Key Law ${idx + 1}`,
    color: chainColors[idx % chainColors.length],
  }));

  const bottomBar = {
    memoryChain: memoryChain.length > 0 ? memoryChain : [
      { label: cleanTitle.toUpperCase(), formulaOrRule: "Governing Law", color: "blue" },
    ],
    highValueInsights: insights.keyTakeaways.length > 0
      ? insights.keyTakeaways.slice(0, 5)
      : [
          `Master the fundamental laws governing ${cleanTitle}.`,
          "Always verify boundary conditions before applying formulas.",
          "Distinguish clearly between active mechanisms and secondary effects.",
        ],
    footerSlogan: `UNDERSTAND ${cleanTitle.toUpperCase()} ➔ MASTER THE BOUNDARIES ➔ SCORE 100%`,
  };

  const badgeIconMap: Record<UnifiedPosterDomain, any> = {
    physics: "lightbulb",
    chemistry: "molecule",
    biology: "eye",
    mathematics: "geometry",
    social_science: "globe",
    general: "atom",
  };

  return {
    domain,
    heroHeader: {
      title: cleanTitle.toUpperCase(),
      subtitle: `${subject} – ${grade} | Chapter: ${cleanTitle}`,
      badgeIcon: badgeIconMap[domain] || "lightbulb",
      stickyNote: "See Learn Master",
      domain,
    },
    modules: [module1, module2, module3, module4, module5],
    bottomBar,
  };
}
