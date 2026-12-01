import { ExtractedChapterInsights } from "../../../types";
import { UnifiedPosterData } from "../../../types/unifiedInfographicTypes";

/**
 * Authentic Chemistry Synthesis for Ammonia & Study of Compounds
 * Directly mirrors Reference 1 (Ammonia NH3 Key Aspects Summary)
 */
export function synthesizeAmmoniaPoster(
  insights: ExtractedChapterInsights,
  subject: string,
  grade: string,
  title: string
): UnifiedPosterData {
  return {
    domain: "chemistry",
    heroHeader: {
      title: "AMMONIA (NH₃) - KEY ASPECTS SUMMARY",
      subtitle: "Ammonia is a colourless gas with a pungent odour, lighter than air, highly soluble in water and basic in nature.",
      badgeIcon: "molecule",
      stickyNote: "Key Laboratory & Industrial Synthesis Guide",
      domain: "chemistry",
    },
    modules: [
      {
        id: "chem-ammonia-mod-1-occurrence",
        number: 1,
        title: "OCCURRENCE",
        subtitle: "Natural abundance and biological origins of ammonia.",
        colorTheme: "emerald",
        layoutType: "occurrence_forms",
        data: {
          mode: "occurrence",
          occurrenceItems: [
            {
              iconType: "cloud",
              title: "Free State",
              description: "Present in small amounts in air and traces in natural water.",
            },
            {
              iconType: "beaker",
              title: "Combined State",
              description: "Found in compounds such as ammonium chloride and ammonium sulphate.",
            },
            {
              iconType: "bio",
              title: "Origin",
              description: "The pungent smell near decaying organic matter or toilets is due to ammonia produced by the bacterial decomposition of urea present in urine.",
            },
          ],
        },
      },
      {
        id: "chem-ammonia-mod-2-forms",
        number: 2,
        title: "FORMS OF AMMONIA",
        subtitle: "Physical states and standard laboratory concentrations.",
        colorTheme: "purple",
        layoutType: "occurrence_forms",
        data: {
          mode: "forms",
          formItems: [
            {
              number: 1,
              title: "Gaseous Ammonia",
              description: "Dry ammonia gas.",
              badgeLabel: "NH₃ (g)",
            },
            {
              number: 2,
              title: "Liquid Ammonia",
              description: "Dry ammonia liquefied by applying high pressure.",
              badgeLabel: "Liquefied",
            },
            {
              number: 3,
              title: "Liquor Ammonia Fortis",
              description: "A saturated solution of ammonia in water (also called .880 ammonia, with a relative density of 0.880).",
              badgeLabel: ".880 NH₃",
            },
            {
              number: 4,
              title: "Laboratory Bench Reagent",
              description: "A dilute solution of liquor ammonia.",
              badgeLabel: "NH₃ (aq)",
            },
          ],
        },
      },
      {
        id: "chem-ammonia-mod-3-lab-prep",
        number: 3,
        title: "LABORATORY PREPARATION FROM AMMONIUM CHLORIDE",
        subtitle: "Reaction mechanism, precautions, drying apparatus and collection method.",
        colorTheme: "navy",
        layoutType: "favourable_conditions",
        data: {
          reactants: "Ammonium chloride (NH₄Cl) and an excess of calcium hydroxide (Ca(OH)₂).",
          reactionLatex: "2\\text{NH}_4\\text{Cl} + \\text{Ca(OH)}_2 \\xrightarrow{\\Delta} 2\\text{NH}_3 + \\text{CaCl}_2 + 2\\text{H}_2\\text{O}",
          reactionNote: "Dry powdered reactants heated in 2:3 ratio",
          precautions: [
            "The round-bottom flask is fitted in a slanting position with its mouth downwards so that condensed water does not trickle back and crack the hot glass.",
            "The gas is dried by passing it through lumps of quicklime (CaO), which is basic and will not react with ammonia.",
          ],
          collectionMethod: {
            method: "Downward displacement of air",
            reason: "Because ammonia is lighter than air (V.D. = 8.5) and highly soluble in water (fountain experiment proof).",
          },
          unsuitableWarning: {
            title: "UNSUITABLE COMMON DRYING AGENTS",
            description: "Conc. H₂SO₄, P₂O₅, and anhydrous CaCl₂ cannot be used as drying agents because they react chemically with basic ammonia to form (NH₄)₂SO₄, (NH₄)₃PO₄, and CaCl₂·8NH₃ respectively.",
          },
        },
      },
      {
        id: "chem-ammonia-mod-4-haber",
        number: 4,
        title: "MANUFACTURE BY HABER'S PROCESS",
        subtitle: "High-yield industrial synthesis via catalytic Le Chatelier equilibrium.",
        colorTheme: "amber",
        layoutType: "favourable_conditions",
        data: {
          reactants: "Nitrogen (from liquid air) and hydrogen (from Bosch process or natural gas) mixed in a ratio of 1:3 by volume.",
          reactionLatex: "\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g) + 92.4\\text{ kJ} \\quad (\\text{Exothermic})",
          reactionNote: "Reversible, volume reduction from 4 volumes to 2 volumes",
          conditions: [
            { iconType: "temp", label: "Temperature", value: "450°C to 500°C", notes: "Optimum compromise between reaction rate and exothermic equilibrium yield" },
            { iconType: "pressure", label: "Pressure", value: "Above 200 atm", notes: "Practically maintained at ~250 atm to favor forward volume reduction" },
            { iconType: "catalyst", label: "Catalyst", value: "Finely divided Iron (Fe)", notes: "Provides high surface area for N₂ bond dissociation" },
            { iconType: "promoter", label: "Promoter", value: "Molybdenum (Mo) / Al₂O₃", notes: "Traces enhance catalyst efficiency and prolong activity" },
          ],
        },
      },
      {
        id: "chem-ammonia-mod-5-recovery",
        number: 5,
        title: "RECOVERY & RECIRCULATION",
        subtitle: "Separation and continuous loop feedback to achieve high yield.",
        colorTheme: "cyan",
        layoutType: "hybrid_flow",
        data: {
          definitionBody: "Unreacted nitrogen and hydrogen gases (around 85%) are separated from ammonia via liquefaction or water absorption and are recirculated back into the catalytic plant to achieve a final yield of >98%.",
          bullets: [
            "Ammonia liquefies easily at -33°C under pressure, while N₂ and H₂ remain gaseous.",
            "Recirculation eliminates raw material wastage and keeps the reaction cycle cost-effective.",
          ],
        },
      },
    ],
    bottomBar: {
      memoryChain: [
        { label: "REACTANTS", formulaOrRule: "NH₄Cl + Ca(OH)₂ (1:3)", color: "blue" },
        { label: "DRYING", formulaOrRule: "Quicklime (CaO) ONLY", color: "sky" },
        { label: "COLLECTION", formulaOrRule: "Downward displacement of air", color: "purple" },
        { label: "HABER PROCESS", formulaOrRule: "N₂ + 3H₂ ⇌ 2NH₃ (1:3 vol)", color: "amber" },
        { label: "CONDITIONS", formulaOrRule: "450°C • 250 atm • Fe + Mo", color: "emerald" },
      ],
      highValueInsights: [
        "Never use Conc. H₂SO₄ or CaCl₂ to dry ammonia as they form ammonium sulphate and calcium chloride octammine.",
        "Ammonia is highly soluble in water; 1 volume of water dissolves ~702 volumes of ammonia gas at 20°C.",
        "The alkaline nature of ammonia is proven by turning moist red litmus paper blue and phenolphthalein pink.",
        "Haber's reaction is exothermic (ΔH = -92.4 kJ/mol); high pressure and moderate temperature maximize yield.",
      ],
      footerSlogan: "Optimal Conditions + Continuous Recirculation = Maximum Industrial Yield",
    },
  };
}
