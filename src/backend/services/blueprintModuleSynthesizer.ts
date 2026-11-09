import { ExtractedChapterInsights } from "../../types";
import { UnifiedPosterData, UnifiedPosterModule, UnifiedPosterDomain } from "../../types/unifiedInfographicTypes";
import { detectPosterDomain } from "./domainSynthesizers/universalPosterDispatcher";

/**
 * Synthesizes dynamic publication-grade infographic poster data
 * directly from 2-stage extracted chapter insights and information designer blueprint.
 */
export function buildDynamicBlueprintPoster(insights: ExtractedChapterInsights): UnifiedPosterData {
  const domain = (detectPosterDomain(
    insights.subject || "General",
    insights.chapterTitle || "Chapter",
    insights.coreConcepts || []
  ) || "general") as UnifiedPosterDomain;

  const blueprint = insights.blueprint;
  const heroTitle = (blueprint?.heroHook?.title || insights.chapterTitle || "FOUNDATIONAL CONCEPT").toUpperCase();
  const heroSubtitle = blueprint?.heroHook?.subtitle || insights.summary || insights.coreThesis || "";
  const stickyNote =
    blueprint?.criticalTakeawayCallout?.headline ||
    (insights.adoptedPersona ? `Persona: ${insights.adoptedPersona.split(",")[0]}` : "High-Yield 1-Page Revision");

  const badgeIcon =
    domain === "mathematics"
      ? "geometry"
      : domain === "chemistry"
      ? "molecule"
      : domain === "biology"
      ? "eye"
      : domain === "social_science"
      ? "globe"
      : domain === "physics"
      ? "atom"
      : "lightbulb";

  const modules: UnifiedPosterModule[] = [];
  let modIndex = 1;

  // 1. Core Mathematical / Axiomatic Formula Matrix (if key formulas present)
  if (insights.keyFormulas && insights.keyFormulas.length > 0) {
    const formulaCards = insights.keyFormulas.slice(0, 4).map((f, i) => ({
      title: `${i + 1}. ${f.name || "Governing Relation"}`,
      formulaLatex: f.formulaLatex || "y = f(x)",
      variables: f.variables ? `(${f.variables})` : undefined,
      tip: f.siUnit ? `Standard Unit: ${f.siUnit}` : undefined,
    }));

    modules.push({
      id: `mod-${modIndex}-formulas`,
      number: modIndex++,
      title: `${domain === "mathematics" ? "CORE MATHEMATICAL FORMULA MATRIX" : "GOVERNING SCIENTIFIC EQUATIONS & LAWS"}`,
      subtitle: blueprint?.coreFramework?.frameworkName || "Fundamental algebraic relationships and physical governing laws.",
      badgeText: "FOUNDATIONAL AXIOM",
      colorTheme: "navy",
      layoutType: "formula_matrix",
      data: {
        cards: formulaCards,
        formulaLatex: insights.keyFormulas[0]?.formulaLatex,
        variablesExplanation: insights.keyFormulas[0]?.variables,
        mostImportantInsight: insights.coreConcepts?.[0] || insights.coreThesis,
        unit: insights.keyFormulas[0]?.siUnit,
      },
    });
  }

  // 2. The Core Framework (Visual Centerpiece from Blueprint Section 2)
  if (blueprint?.coreFramework) {
    const fw = blueprint.coreFramework;
    const diagramType = (fw.diagramType || (fw as any).visualMappingType || "Visual Centerpiece")
      .replace(/_/g, " ")
      .toUpperCase();
    const keywords: string[] = fw.componentKeywords || (fw as any).centerpieceKeywords || [];
    const stepsData = (fw as any).nodesOrSteps
      ? (fw as any).nodesOrSteps.map((node: any) => ({
          name: node.label || "Core Node",
          use: node.description || "Operational principle",
          why: keywords.join(" • ") || "Interconnected mechanism",
        }))
      : keywords.length > 0
      ? keywords.map((kw: string, i: number) => ({
          name: `Pillar ${i + 1}: ${kw}`,
          use: fw.description || "Central foundational mechanism",
          why: `Core component in ${fw.frameworkName}`,
        }))
      : [
          {
            name: fw.frameworkName,
            use: fw.description,
            why: "Axiomatic Framework",
          },
        ];

    modules.push({
      id: `mod-${modIndex}-framework`,
      number: modIndex++,
      title: fw.frameworkName.toUpperCase(),
      subtitle: `Visual Blueprint Architecture: ${diagramType}`,
      badgeText: "CORE FRAMEWORK",
      colorTheme: "emerald",
      layoutType: "strategic_roadmap",
      data: {
        types: stepsData,
      },
    });
  }

  // 3. Data Breakdown / Key Insights (Blueprint Section 3)
  const breakdownCards =
    blueprint?.keyInsightsCards && blueprint.keyInsightsCards.length > 0
      ? blueprint.keyInsightsCards
      : (blueprint as any)?.dataBreakdownCards && (blueprint as any).dataBreakdownCards.length > 0
      ? (blueprint as any).dataBreakdownCards
      : null;

  if (breakdownCards) {
    modules.push({
      id: `mod-${modIndex}-data-breakdown`,
      number: modIndex++,
      title: "DATA BREAKDOWN & HIGH-YIELD INSIGHTS",
      subtitle: "Critical analytical deductions distilled into punchy cards (≤25 words).",
      badgeText: "KEY FINDINGS",
      colorTheme: "purple",
      layoutType: "classified_cards",
      data: {
        cards: breakdownCards.map((card: any) => ({
          title: card.header || card.boldHeader || card.name || "Key Finding",
          badge: card.iconSuggestion ? card.iconSuggestion.replace(/^Icon:\s*/i, "") : undefined,
          desc: card.punchySentence || card.punchyInsight || card.desc || "",
          examples: card.iconSuggestion ? [card.iconSuggestion] : undefined,
        })),
      },
    });
  } else if (insights.granularInsights && insights.granularInsights.length > 0) {
    modules.push({
      id: `mod-${modIndex}-insights`,
      number: modIndex++,
      title: "KEY LOGICAL SUB-SECTIONS & EVIDENCE",
      subtitle: "Domain-specific analytical findings and data correlations.",
      badgeText: "SUB-SECTIONS",
      colorTheme: "purple",
      layoutType: "classified_cards",
      data: {
        cards: insights.granularInsights.slice(0, 4).map((g) => ({
          title: g.subSection,
          desc: g.insight,
          examples: g.dataPointOrCase ? [`Evidence: ${g.dataPointOrCase}`] : [],
        })),
      },
    });
  }

  // 4. Technical Vocabulary & Jargon Matrix (Blueprint Section 4)
  const glossaryItems =
    blueprint?.technicalGlossaryPillars && blueprint.technicalGlossaryPillars.length > 0
      ? blueprint.technicalGlossaryPillars.slice(0, 5).map((p) => ({
          term: p.term,
          briefDefinition: p.oneLineDefinition,
        }))
      : (blueprint as any)?.technicalGlossary && (blueprint as any).technicalGlossary.length > 0
      ? (blueprint as any).technicalGlossary.slice(0, 5)
      : insights.technicalVocabulary?.slice(0, 5).map((v) => ({
          term: v.term,
          briefDefinition: v.definition,
        })) || [];

  if (glossaryItems.length > 0) {
    modules.push({
      id: `mod-${modIndex}-glossary`,
      number: modIndex++,
      title: "TECHNICAL GLOSSARY & QUICK REFERENCE STRIP",
      subtitle: "High-precision domain terminology contextualized within this chapter.",
      badgeText: "GLOSSARY MATRIX",
      colorTheme: "cyan",
      layoutType: "systematic_table",
      data: {
        headers: ["Technical Term", "Contextual Definition", "Application Role"],
        rows: glossaryItems.map((g: any, idx: number) => ({
          cols: [
            g.term,
            g.briefDefinition || g.oneLineDefinition || g.definition || "",
            idx === 0 ? "Primary Anchor" : idx === 1 ? "System Parameter" : "Operating State",
          ],
        })),
        operationalInsight: blueprint?.criticalTakeawayCallout?.headline
          ? `Rule: ${blueprint.criticalTakeawayCallout.headline} — ${blueprint.criticalTakeawayCallout.mainLimitationOrRule}`
          : "Contextual vocabulary mastery is critical for precision scoring.",
      },
    });
  }

  // 5. Exam Traps & Counter-Intuitive Blindspots
  if (insights.examTraps && insights.examTraps.length > 0) {
    const t1 = insights.examTraps[0];
    const t2 = insights.examTraps[1] || insights.examTraps[0];
    modules.push({
      id: `mod-${modIndex}-traps`,
      number: modIndex++,
      title: "EXAM TRAPS & STRATEGIC PREVENTIONS",
      subtitle: "High-frequency pitfalls and subtle misinterpretations tested in competitive assessments.",
      badgeText: "TRAP SHIELD",
      colorTheme: "rose",
      layoutType: "contrast_grid",
      data: {
        conceptA: {
          title: "Frequent Trap / Misconception",
          definition: t1.misconception,
          points: [t1.trapAlert || "Watch out for hidden boundary constraints!"],
        },
        conceptB: {
          title: "Rigorous Correction",
          definition: t1.correctConcept,
          points: [t2?.correctConcept ? `Rule 2: ${t2.correctConcept}` : "Always verify governing assumptions."],
        },
      },
    });
  }

  // Bottom Bar synthesis
  const memoryChain = (insights.keyTakeaways || []).slice(0, 4).map((t, idx) => ({
    label: `PILLAR ${idx + 1}`,
    formulaOrRule: t,
    color: idx === 0 ? "blue" : idx === 1 ? "emerald" : idx === 2 ? "purple" : "amber",
  }));

  const highValueInsights = [
    ...(blueprint?.criticalTakeawayCallout
      ? [`★ ${blueprint.criticalTakeawayCallout.headline}: ${blueprint.criticalTakeawayCallout.mainLimitationOrRule}`]
      : []),
    ...(insights.keyTakeaways || []),
  ];

  return {
    domain,
    heroHeader: {
      title: heroTitle,
      subtitle: heroSubtitle,
      badgeIcon,
      stickyNote,
      domain,
    },
    modules,
    bottomBar: {
      memoryChain: memoryChain.length > 0 ? memoryChain : [{ label: "CORE FOCUS", formulaOrRule: heroTitle }],
      highValueInsights: highValueInsights.length > 0 ? highValueInsights : ["Master foundational governing principles."],
      footerSlogan: blueprint?.criticalTakeawayCallout?.mainLimitationOrRule || "Precision + Visual Clarity = Effortless Mastery",
    },
  };
}
