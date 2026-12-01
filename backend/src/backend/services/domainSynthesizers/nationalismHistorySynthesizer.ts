import { ExtractedChapterInsights } from "../../../types";
import { UnifiedPosterData } from "../../../types/unifiedInfographicTypes";

/**
 * Authentic Humanities Synthesis for History & Nationalism in Europe
 * Directly mirrors Reference 4 (The Rise of Nationalism in Europe)
 */
export function synthesizeNationalismHistoryPoster(
  insights: ExtractedChapterInsights,
  subject: string,
  grade: string,
  title: string
): UnifiedPosterData {
  return {
    domain: "social_science",
    heroHeader: {
      title: "THE RISE OF NATIONALISM IN EUROPE",
      subtitle: "From Frédéric Sorrieu's 1848 democratic vision to sovereign nation-states, constitutional reforms, and imperial expansion.",
      badgeIcon: "globe",
      stickyNote: "Ideology ➔ Revolution ➔ State Power ➔ Empire",
      domain: "social_science",
    },
    modules: [
      {
        id: "hum-nationalism-mod-1-nation-vs-territory",
        number: 1,
        title: "THE BIGGEST IDEA: NATION ≠ TERRITORY",
        subtitle: "A nation-state is not simply geographic land with drawn borders.",
        colorTheme: "rose",
        layoutType: "classified_cards",
        data: {
          cards: [
            {
              title: "Definition of Nation-State",
              desc: "A nation-state develops when the majority of its citizens acquire a shared sense of common identity, collective descent, and shared destiny.",
            },
            {
              title: "Constructed Over Time Through",
              desc: "• Political struggles & movements • Shared culture & language • Common historical experiences • National symbols, hymns & flags.",
            },
          ],
          takeawayTitle: "EXAM INSIGHT",
          takeaway: "Nationalism is a historical process of constructing collective identity, not merely drawing a boundary around a piece of territory.",
        },
      },
      {
        id: "hum-nationalism-mod-2-french-revolution",
        number: 2,
        title: "FRENCH REVOLUTION = STARTING POINT",
        subtitle: "Sovereignty transferred from absolute monarch to citizen body.",
        colorTheme: "navy",
        layoutType: "contrast_grid",
        data: {
          conceptA: {
            title: "Before 1789",
            definition: "Monarch ➔ Absolute Territorial Sovereignty",
            points: ["• Feudal estates and royal decrees", "• Subject status with zero political rights"],
          },
          conceptB: {
            title: "After the Revolution",
            definition: "Citizens ➔ National Sovereignty",
            points: [
              "• La patrie (fatherland) + Le citoyen (citizen)",
              "• Tricolour flag replaced royal standard",
              "• National Assembly elected by active citizens",
              "• Uniform laws & centralised administration",
            ],
          },
        },
      },
      {
        id: "hum-nationalism-mod-3-napoleon",
        number: 3,
        title: "NAPOLEON = CONTRADICTION",
        subtitle: "Modernising administrative rationalisation versus imperial oppression.",
        colorTheme: "emerald",
        layoutType: "positive_negative_contrast",
        data: {
          positiveTitle: "Positive Reforms (Civil Code 1804)",
          positivePoints: [
            "Equality before the law established",
            "Abolition of privileges based on birth",
            "Right to property secured",
            "Abolition of feudal dues & serfdom",
            "Administrative rationalisation & guild removal",
            "Standardised weights, measures & currency",
          ],
          negativeTitle: "Negative Reaction (Conquered Lands)",
          negativePoints: [
            "Increased taxation to fund continuous wars",
            "Strict political censorship of press",
            "Forced military conscription into French armies",
            "Subjugation and administrative dominance",
            "Lack of local political freedom",
          ],
          patternTitle: "THE CAUSE-AND-EFFECT PATTERN",
          patternSteps: [
            { label: "French Reforms", iconName: "award" },
            { label: "Initial Enthusiasm", iconName: "smile" },
            { label: "French Domination", iconName: "meh" },
            { label: "Resistance", iconName: "frown" },
            { label: "Stronger Nationalism", iconName: "alert" },
          ],
          patternFooterNote: "Cause-and-effect chain at the heart of nineteenth-century European nationalism.",
        },
      },
      {
        id: "hum-nationalism-mod-4-patchwork-europe",
        number: 4,
        title: "EUROPE BEFORE NATION-STATES",
        subtitle: "Patchwork of dynastic empires, multi-ethnic realms and fractured regions.",
        colorTheme: "purple",
        layoutType: "classified_cards",
        data: {
          cards: [
            {
              title: "The Habsburg Empire Patchwork",
              desc: "Contained multiple ethnic groups and languages: German-speaking Austrians, Hungarian Magyars, Italian Lombardy & Venetia, and Slavic groups.",
            },
            {
              title: "Dynastic vs National Bond",
              desc: "The only political bond tying diverse regions together was common loyalty to the dynastic emperor, not shared cultural identity.",
            },
          ],
        },
      },
      {
        id: "hum-nationalism-mod-5-social-classes",
        number: 5,
        title: "SOCIAL CLASS TRANSFORMATION",
        subtitle: "Old aristocracy supplanted by the rising commercial middle class.",
        colorTheme: "amber",
        layoutType: "contrast_grid",
        data: {
          conceptA: {
            title: "Old Dominant Class: Aristocracy",
            definition: "Landed elite dominating social and political power.",
            points: [
              "• Owned vast rural estates and town houses",
              "• Spoke French for diplomacy and high society",
              "• Connected across borders through dynastic marriage",
            ],
          },
          conceptB: {
            title: "Emerging Class: Middle Class",
            definition: "Industrialists, merchants, and educated professionals.",
            points: [
              "• Demanded constitutional government and national unity",
              "• Advocated economic freedom and market integration",
              "• Opposed aristocratic birth privileges",
            ],
          },
        },
      },
      {
        id: "hum-nationalism-mod-6-three-forces",
        number: 6,
        title: "THE THREE INTERACTING FORCES",
        subtitle: "How liberalism, nationalism, and economic integration combined.",
        colorTheme: "cyan",
        layoutType: "classified_cards",
        data: {
          categories: [
            {
              arena: "Liberalism",
              pull: ["Individual freedom", "Equality before law", "Government by consent"],
              push: ["Autocratic monarchy", "Clerical privileges", "Feudal restrictions"],
            },
            {
              arena: "Nationalism",
              pull: ["Common identity", "Shared cultural heritage", "Sovereign homeland"],
              push: ["Foreign domination", "Dynastic fragmentation"],
            },
            {
              arena: "Economic Unity (Zollverein 1834)",
              pull: ["Abolished tariff barriers", "Reduced currencies from 30+ to 2", "Created unified market"],
              push: ["Customs obstacles", "Trade slowdowns"],
            },
          ],
        },
      },
    ],
    bottomBar: {
      memoryChain: [
        { label: "FRENCH REV (1789)", formulaOrRule: "Monarch ➔ Citizen Sovereignty", color: "blue" },
        { label: "CIVIL CODE (1804)", formulaOrRule: "Equality before law + Property rights", color: "sky" },
        { label: "ZOLLVEREIN (1834)", formulaOrRule: "Customs union created economic unity", color: "purple" },
        { label: "1848 REVOLUTIONS", formulaOrRule: "Educated middle-class liberty uprisings", color: "amber" },
        { label: "UNIFICATION", formulaOrRule: "Germany (1871) • Italy (1861)", color: "emerald" },
      ],
      highValueInsights: [
        "Frédéric Sorrieu's 1848 prints envisioned democratic and social republics marching in fraternity.",
        "Nationalism began as an emancipatory democratic ideal but gradually shifted toward state militarism and imperial power.",
        "Zollverein (1834) demonstrated that economic market unification directly accelerates national political consolidation.",
        "Mazzini founded Young Italy (Marseilles) and Young Europe (Berne) to promote democratic republican unification.",
      ],
      footerSlogan: "Shared Identity + Institutional Rule of Law = Sovereign Nation-State",
    },
  };
}
