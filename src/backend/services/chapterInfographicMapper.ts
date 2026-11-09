import { ConceptInfographicData, ExtractedChapterInsights } from "../../types";
import { buildTenBlockPosterData } from "./tenBlockPosterSynthesizer";
import { dispatchUniversalPosterSynthesis } from "./domainSynthesizers/universalPosterDispatcher";
import { buildDynamicBlueprintPoster } from "./blueprintModuleSynthesizer";

export function mapInsightsToInfographic(
  extractedInsights: ExtractedChapterInsights
): ConceptInfographicData {
  const tenBlockPoster = buildTenBlockPosterData(extractedInsights);
  const blueprint = extractedInsights.blueprint;
  const unifiedPoster = blueprint
    ? buildDynamicBlueprintPoster(extractedInsights)
    : dispatchUniversalPosterSynthesis(extractedInsights);

  const primaryFormula =
    extractedInsights.keyFormulas[0]?.formulaLatex || "\\vec{F} = m \\cdot \\vec{a}";
  const secondaryFormula =
    extractedInsights.keyFormulas[1]?.formulaLatex || "";

  const diagDesc = (extractedInsights.visualDiagramDescription || "").toLowerCase();
  const subj = extractedInsights.subject.toLowerCase();

  const visualType =
    diagDesc.includes("circuit") || diagDesc.includes("electric")
      ? "circuit"
      : diagDesc.includes("optics") || diagDesc.includes("ray") || diagDesc.includes("lens")
      ? "optics"
      : diagDesc.includes("reaction") || diagDesc.includes("chemical") || subj.includes("chem")
      ? "chemical"
      : diagDesc.includes("bio") || diagDesc.includes("cell") || subj.includes("bio")
      ? "biological"
      : diagDesc.includes("kinemat") || diagDesc.includes("motion")
      ? "kinematics"
      : diagDesc.includes("flowchart") || diagDesc.includes("code") || subj.includes("comp")
      ? "flowchart"
      : "geometric";

  if (blueprint?.heroHook) {
    if (unifiedPoster?.heroHeader) {
      if (blueprint.heroHook.title) unifiedPoster.heroHeader.title = blueprint.heroHook.title;
      if (blueprint.heroHook.subtitle) unifiedPoster.heroHeader.subtitle = blueprint.heroHook.subtitle;
    }
  }

  if (blueprint?.criticalTakeawayCallout && unifiedPoster?.bottomBar) {
    const takeawayText = `★ ${blueprint.criticalTakeawayCallout.headline}: ${blueprint.criticalTakeawayCallout.mainLimitationOrRule}`;
    if (!unifiedPoster.bottomBar.highValueInsights.includes(takeawayText)) {
      unifiedPoster.bottomBar.highValueInsights.unshift(takeawayText);
    }
    unifiedPoster.bottomBar.footerSlogan = blueprint.criticalTakeawayCallout.mainLimitationOrRule;
  }

  return {
    mainTitle: (blueprint?.heroHook?.title || extractedInsights.chapterTitle).toUpperCase(),
    definitionPill: blueprint?.heroHook?.subtitle || extractedInsights.summary,
    tenBlockPoster,
    unifiedPoster,
    header: {
      subject: extractedInsights.subject.toUpperCase(),
      grade: extractedInsights.grade.toUpperCase(),
      chapter: extractedInsights.chapterTitle.toUpperCase(),
      topicTag: blueprint?.coreFramework?.frameworkName?.toUpperCase() || "HIGH-YIELD REVISION POSTER",
      weightageBadge: "HIGH-YIELD CHAPTER",
    },
    conceptSection: {
      primaryFormulaLatex: primaryFormula,
      variables: extractedInsights.keyFormulas.map((f) => ({
        symbol: f.name,
        meaning: f.variables || f.name,
        unit: f.siUnit || "SI Unit",
      })),
      corePrinciple:
        extractedInsights.coreConcepts[0] ||
        "Governing fundamental law of this chapter.",
      badgeText: "FOUNDATIONAL AXIOM",
    },
    centerVisual: {
      visualType,
      labelA: extractedInsights.keyFormulas[0]?.name || "Governing State",
      labelB: extractedInsights.keyFormulas[1]?.name || "Equilibrium Response",
      description:
        extractedInsights.visualDiagramDescription ||
        "Visual representation of interacting variables and reference conditions.",
    },
    observationSection: {
      formulaLatex: secondaryFormula,
      keyInsights: extractedInsights.coreConcepts.slice(1, 4),
      badgeText: "CRUCIAL INSIGHTS",
    },
    vectorFormSection: {
      generalFormulaLatex: primaryFormula,
      magnitudeFormulaLatex: secondaryFormula || primaryFormula,
      derivationSteps: extractedInsights.keyTakeaways.slice(0, 3),
    },
    examTrapsSection: {
      traps: extractedInsights.examTraps,
    },
    mnemonicSection: {
      acronym: extractedInsights.mnemonics[0]?.acronym || "F-A-S-T",
      explanation:
        extractedInsights.mnemonics[0]?.explanation ||
        "Formula, Application, Steps, Trap avoidance",
    },
    caseStudies: extractedInsights.caseStudies.map((c, idx) => ({
      ...c,
      caseNumber: idx + 1,
    })),
    applications: [
      {
        field: "Competitive & Board Exams",
        example: `${extractedInsights.chapterTitle} High-Frequency Questions`,
        significance: "Tested extensively in Section C & Case Study questions.",
      },
      {
        field: "Real-World Engineering & Science",
        example:
          extractedInsights.caseStudies[0]?.title || "Practical Implementation",
        significance:
          extractedInsights.caseStudies[0]?.scenario ||
          "Core principle in modern systems.",
      },
    ],
    chapterInsights: extractedInsights,
  };
}
