import { ExtractedChapterInsights } from "../../../types";
import { UnifiedPosterData } from "../../../types/unifiedInfographicTypes";
import { synthesizeNationalismHistoryPoster } from "./nationalismHistorySynthesizer";
import { synthesizeDynamicInsightPoster } from "./dynamicInsightPosterSynthesizer";

export function synthesizeHumanitiesPoster(
  insights: ExtractedChapterInsights,
  subject: string,
  grade: string,
  title: string
): UnifiedPosterData {
  const t = `${title} ${insights.coreConcepts.join(" ")}`.toLowerCase();
  if (t.includes("nationalism") || t.includes("europe") || t.includes("history") || t.includes("revolution") || t.includes("unification") || t.includes("french")) {
    return synthesizeNationalismHistoryPoster(insights, subject, grade, title);
  }

  const isMigration =
    t.includes("migrat") ||
    t.includes("immigrat") ||
    t.includes("emigrat") ||
    t.includes("demograph") ||
    t.includes("population");

  if (!isMigration && (insights.rawInsight || insights.coreConcepts.length > 2)) {
    return synthesizeDynamicInsightPoster(insights, "social_science", subject, grade, title);
  }
  return {
    domain: "social_science",
    heroHeader: {
      title: title.toUpperCase(),
      subtitle: `${subject} – ${grade} | People ➔ Places ➔ New Opportunities ➔ A Global Story`,
      badgeIcon: "globe",
      stickyNote: "Different Places, Same Dreams",
      domain: "social_science",
    },
    modules: [
      {
        id: "hum-mod-1-definitions",
        number: 1,
        title: "CORE DEFINITIONS AND DEMOGRAPHICS",
        subtitle: "Global demographics, immigration vectors, and population stocks.",
        colorTheme: "navy",
        layoutType: "contrast_grid",
        data: {
          conceptA: {
            title: "Immigration (Moving In)",
            definition: "Coming to live permanently in a foreign country.",
            points: ["• Destination nation experiences population influx", "• Increases workforce and diversity"],
          },
          conceptB: {
            title: "Emigration (Moving Out)",
            definition: "Leaving one's place of residence or origin country.",
            points: ["• Source nation experiences demographic shift", "• Generates financial remittances"],
          },
          demographics: {
            globalStock: "232 million migrants worldwide",
            continentLeader: "Asia: 70.8m | Europe: 53.1m",
            topHostingNation: "USA: 45.8 million international migrants",
          },
        },
      },
      {
        id: "hum-mod-2-push-pull",
        number: 2,
        title: "WHY DO PEOPLE MIGRATE? (PUSH vs. PULL FACTORS)",
        subtitle: "Geographic motives work across three main structural arenas:",
        colorTheme: "emerald",
        layoutType: "classified_cards",
        data: {
          categories: [
            {
              arena: "Economic Motives",
              pull: ["More job opportunities", "Jobs aligned with interest", "Higher wages"],
              push: ["Overpopulation", "Few job opportunities", "Low wages"],
            },
            {
              arena: "Social Motives",
              pull: ["Religious tolerance", "Cultural acceptance", "Better healthcare & schools"],
              push: ["Intolerance towards cultural groups", "Religious or political persecution"],
            },
            {
              arena: "Physical / Environmental",
              pull: ["Pleasant temperate climate", "Reliable water resources", "Fertile plains"],
              push: ["Natural disasters", "Drought / crop failures", "Severe flooding / climate risk"],
            },
          ],
        },
      },
      {
        id: "hum-mod-3-classifications",
        number: 3,
        title: "CLASSIFICATIONS AND TYPES OF MIGRATION",
        subtitle: "Spatial, temporal, and volition-based migration typology.",
        colorTheme: "purple",
        layoutType: "classified_cards",
        data: {
          types: [
            {
              title: "Rural-Urban Migration",
              desc: "Movement from countryside to cities in search of modern lifestyles and employment.",
            },
            {
              title: "Intercontinental vs Intracontinental",
              desc: "Crossing across oceans/continents vs moving within borders of the same continent.",
            },
            {
              title: "Forced (Involuntary)",
              desc: "Occurs when conflict, wars, or state violence force people to flee as refugees.",
            },
            {
              title: "Impelled (Reluctant)",
              desc: "No direct physical force, but severe living hardships break voluntary choice.",
            },
            {
              title: "Periodic / Seasonal",
              desc: "Temporary movement for agricultural harvesting cycles before returning home.",
            },
            {
              title: "Return Migration",
              desc: "Voluntary return to original homeland after working, studying, or retiring abroad.",
            },
          ],
        },
      },
      {
        id: "hum-mod-4-socioeconomic-impacts",
        number: 4,
        title: "SOCIOECONOMIC IMPACTS OF MIGRATION",
        subtitle: "Balanced evaluation of destination countries versus source countries.",
        colorTheme: "cyan",
        layoutType: "contrast_grid",
        data: {
          conceptA: {
            title: "A. Destination Country Impacts",
            points: [
              "✔ Multicultural diversity & cultural enrichment",
              "✔ Fills critical skilled labor shortages & drives economic growth",
              "✔ Expands national tax revenue",
              "✖ Strain on housing, transport, and public healthcare networks",
              "✖ Cultural friction & rising localized integration disputes",
            ],
          },
          conceptB: {
            title: "B. Source Country Impacts",
            points: [
              "✔ Massive inbound financial remittances supporting families",
              "✔ Alleviates local domestic unemployment pressure",
              "✔ Returning migrants bring back global skills & investment",
              "✖ Brain Drain: Siphons away top-tier doctors, engineers, and scientists",
              "✖ Skewed demographic sex ratios in home regions",
            ],
          },
        },
      },
      {
        id: "hum-mod-5-brain-drain",
        number: 5,
        title: "THE BRAIN DRAIN PHENOMENON & ECONOMIC REBOUND",
        subtitle: "Systematic flight of intellectual capital and strategic reversal.",
        colorTheme: "rose",
        layoutType: "classified_cards",
        data: {
          definition: "Systematic loss of a nation's most educated, talented, and highly skilled professionals to wealthier nations.",
          topAffected: ["China: ~421,000 professionals/year", "India: ~153,000 professionals/year"],
          rebound: [
            "✔ Advanced technological knowledge transfer upon return",
            "✔ Direct foreign startup investments & venture capital",
            "✔ Diaspora diaspora network linkages across global supply chains",
          ],
        },
      },
    ],
    bottomBar: {
      memoryChain: [
        { label: "PUSH FACTORS", formulaOrRule: "Hardships driving exit", color: "rose" },
        { label: "PULL FACTORS", formulaOrRule: "Opportunities attracting entry", color: "emerald" },
        { label: "TYPOLOGY", formulaOrRule: "Voluntary vs Forced vs Seasonal", color: "blue" },
        { label: "REMITTANCES", formulaOrRule: "Inbound capital flows", color: "amber" },
        { label: "BRAIN DRAIN", formulaOrRule: "Human capital mobility", color: "purple" },
      ],
      highValueInsights: [
        "Migration is driven by asymmetric economic, political, and environmental push/pull gradients.",
        "Immigration is entering a new country; Emigration is leaving one's country of origin.",
        "Financial remittances from migrants frequently exceed foreign direct investment in developing nations.",
        "Brain drain initially deprives source countries but can rebound via diaspora technology transfer.",
      ],
      footerSlogan: "Better Policies for a More Inclusive World",
    },
  };
}
