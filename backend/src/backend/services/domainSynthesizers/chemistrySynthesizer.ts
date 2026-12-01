import { ExtractedChapterInsights } from "../../../types";
import { UnifiedPosterData } from "../../../types/unifiedInfographicTypes";
import { synthesizeAmmoniaPoster } from "./ammoniaSynthesizer";
import { synthesizeDynamicInsightPoster } from "./dynamicInsightPosterSynthesizer";

export function synthesizeChemistryPoster(
  insights: ExtractedChapterInsights,
  subject: string,
  grade: string,
  title: string
): UnifiedPosterData {
  const t = `${title} ${insights.coreConcepts.join(" ")}`.toLowerCase();

  // 1. Organic Chemistry & IUPAC Nomenclature takes absolute priority
  const isIUPAC =
    t.includes("iupac") ||
    t.includes("nomenclat") ||
    t.includes("carbon") ||
    t.includes("organic") ||
    t.includes("isomer") ||
    t.includes("alkane") ||
    t.includes("alkene") ||
    t.includes("alkyne") ||
    t.includes("hydrocarbon") ||
    t.includes("functional group");

  // 2. Ammonia & Industrial Prep specifically (Strict word boundary match)
  const isAmmonia = !isIUPAC && (
    t.includes("ammonia") ||
    t.includes("nh3") ||
    t.includes("haber's process") ||
    t.includes("habers process")
  );

  if (isAmmonia) {
    return synthesizeAmmoniaPoster(insights, subject, grade, title);
  }

  // 3. Dynamic Insights for other non-IUPAC chemistry chapters
  if (!isIUPAC && (insights.rawInsight || insights.coreConcepts.length > 2)) {
    return synthesizeDynamicInsightPoster(insights, "chemistry", subject, grade, title);
  }
  return {
    domain: "chemistry",
    heroHeader: {
      title: title.toUpperCase(),
      subtitle: `${subject} – ${grade} | Chapter: ${title}`,
      badgeIcon: "molecule",
      stickyNote: "Name it Right... Understand it Better!",
      domain: "chemistry",
    },
    modules: [
      {
        id: "chem-mod-1-intro",
        number: 1,
        title: "INTRODUCTION TO NOMENCLATURE & CARBON SKELETONS",
        subtitle: "Objective: Understand systematic IUPAC conventions versus common names.",
        colorTheme: "navy",
        layoutType: "hybrid_flow",
        data: {
          commonVsIupac: [
            {
              system: "Common / Trivial Names",
              points: [
                "Named based on source (e.g. methane = marsh gas, acetic acid = acetum/vinegar, methyl alcohol = wood spirit).",
                "Non-systematic, historical names.",
              ],
            },
            {
              system: "IUPAC System",
              points: [
                "Systematized globally to give every compound a unique logical name.",
                "Basic Formula: Prefix + Root Word + Primary Suffix + Secondary Suffix.",
              ],
            },
          ],
          rootWords: [
            { c: "C₁", name: "Meth" },
            { c: "C₂", name: "Eth" },
            { c: "C₃", name: "Prop" },
            { c: "C₄", name: "But" },
            { c: "C₅", name: "Pent" },
            { c: "C₆", name: "Hex" },
            { c: "C₇", name: "Hept" },
            { c: "C₈", name: "Oct" },
            { c: "C₉", name: "Non" },
            { c: "C₁₀", name: "Dec" },
          ],
        },
      },
      {
        id: "chem-mod-2-rules",
        number: 2,
        title: "RULES OF IUPAC NOMENCLATURE",
        subtitle: "Objective: Master step-by-step numbering and locant rules.",
        colorTheme: "purple",
        layoutType: "classified_cards",
        data: {
          rules: [
            {
              num: 1,
              title: "Longest Chain Rule",
              desc: "Choose the longest continuous carbon chain (parent chain). It need not be straight.",
            },
            {
              num: 2,
              title: "Lowest Locant / Lowest Sum Rule",
              desc: "Number from the end that gives lowest locant numbers to substituents/functional groups.",
            },
            {
              num: 3,
              title: "Alphabetical Order",
              desc: "List multiple substituents alphabetically (e.g., bromo before methyl).",
            },
            {
              num: 4,
              title: "Greek Prefixes",
              desc: "Use di- (2), tri- (3), tetra- (4), penta- (5) for identical substituents without affecting alphabetical order.",
            },
          ],
          prefixSuffixTable: {
            primarySuffix: ["-ane (alkane / single)", "-ene (alkene / double)", "-yne (alkyne / triple)"],
            secondarySuffix: ["-ol (-OH alcohol)", "-al (-CHO aldehyde)", "-oic acid (-COOH)"],
          },
        },
      },
      {
        id: "chem-mod-3-homologous",
        number: 3,
        title: "HOMOLOGOUS SERIES & FUNCTIONAL GROUPS",
        subtitle: "Objective: Practice general formulas and functional group suffixes.",
        colorTheme: "cyan",
        layoutType: "systematic_table",
        data: {
          headers: ["#", "Compound Class", "General Formula", "Suffix / Group", "Representative Examples"],
          rows: [
            { cols: ["1", "Alkanes", "C_n H_{2n+2}", "-ane", "Methane (CH₄), Ethane (C₂H₆)"] },
            { cols: ["2", "Alkenes", "C_n H_{2n}", "-ene", "Ethene (C₂H₄), Propene (C₃H₆)"] },
            { cols: ["3", "Alkynes", "C_n H_{2n-2}", "-yne", "Ethyne (C₂H₂), Propyne (C₃H₄)"] },
            { cols: ["4", "Alcohols", "C_n H_{2n+1}OH", "-ol", "Methanol, Ethanol (C₂H₅OH)"] },
            { cols: ["5", "Aldehydes", "C_n H_{2n}O", "-al", "Methanal (HCHO), Ethanal"] },
            { cols: ["6", "Carboxylic Acids", "C_n H_{2n}O₂", "-oic acid", "Methanoic acid, Ethanoic acid"] },
            { cols: ["7", "Ketones", "C_n H_{2n}O", "-one", "Propanone (Acetone)"] },
            { cols: ["8", "Alkyl Halides", "C_n H_{2n+1}X", "halo-", "Chloromethane, Bromoethane"] },
            { cols: ["9", "Ethers", "C_n H_{2n+2}O", "-oxy alkane", "Methoxyethane, Ethoxyethane"] },
            { cols: ["10", "Esters", "R-COOR'", "-oate", "Methyl ethanoate, Ethyl ethanoate"] },
          ],
        },
      },
      {
        id: "chem-mod-4-structural-formulas",
        number: 4,
        title: "WRITING STRUCTURAL FORMULAS FROM IUPAC NAMES",
        subtitle: "Objective: Method of drawing accurate skeletal formulas from chemical names.",
        colorTheme: "emerald",
        layoutType: "strategic_roadmap",
        data: {
          steps: [
            "1. Write down parent carbon skeleton based on root word (e.g. pent ➔ C-C-C-C-C).",
            "2. Number carbon atoms (1, 2, 3...).",
            "3. Assign double/triple bond positions according to primary suffix (e.g. -1-ene).",
            "4. Attach substituents at designated locants (e.g. 2-bromo, 4-methyl).",
            "5. Add hydrogen atoms to satisfy carbon's 4 tetravalencies.",
          ],
          workedExample: {
            name: "2-bromo-4-methylpent-1-ene",
            skeleton: "C - C - C - C - C",
            finalStructure: "CH₂ = C(Br) - CH₂ - CH(CH₃) - CH₃",
          },
        },
      },
      {
        id: "chem-mod-5-isomerism",
        number: 5,
        title: "STRUCTURAL ISOMERISM: TYPES & EXAMPLES",
        subtitle: "Objective: Compounds with identical molecular formula but distinct structural layouts.",
        colorTheme: "purple",
        layoutType: "classified_cards",
        data: {
          isomerTypes: [
            {
              type: "1. Chain Isomerism",
              desc: "Different arrangement of carbon skeleton.",
              example: "Pentane vs 2-Methylbutane vs 2,2-Dimethylpropane (C₅H₁₂)",
            },
            {
              type: "2. Position Isomerism",
              desc: "Different position of substituent or functional group / multiple bond.",
              example: "But-1-ene vs But-2-ene; Propan-1-ol vs Propan-2-ol",
            },
            {
              type: "3. Functional Isomerism",
              desc: "Different functional groups with same molecular formula.",
              example: "Ethanol (C₂H₅OH) vs Dimethyl ether (CH₃-O-CH₃)",
            },
            {
              type: "4. Metamerism",
              desc: "Unequal distribution of alkyl groups on either side of a polyvalent heteroatom.",
              example: "Methoxypropane vs Ethoxyethane in ethers",
            },
          ],
        },
      },
      {
        id: "chem-mod-6-quick-remember",
        number: 6,
        title: "QUICK REMEMBER & EXAM TRAINERS",
        colorTheme: "amber",
        layoutType: "insight_callout",
        data: {
          rememberChecklist: [
            "✔ Longest continuous chain = parent chain",
            "✔ Lowest locant number takes absolute priority",
            "✔ Substituents listed in alphabetical order",
            "✔ di-, tri-, tetra- don't count for alphabetization",
            "✔ Drop terminal 'e' before vowel suffix (-ol, -al, -oic)",
            "✔ Same molecular formula ≠ same structure (isomers exist!)",
          ],
        },
      },
    ],
    bottomBar: {
      memoryChain: [
        { label: "ROOT WORD", formulaOrRule: "C₁-C₁₀ chain length", color: "blue" },
        { label: "PRIMARY SUFFIX", formulaOrRule: "-ane / -ene / -yne", color: "sky" },
        { label: "SECONDARY SUFFIX", formulaOrRule: "Principal functional group", color: "purple" },
        { label: "PREFIX", formulaOrRule: "Locant substituents", color: "amber" },
        { label: "ISOMERISM", formulaOrRule: "Same formula, diff properties", color: "emerald" },
      ],
      highValueInsights: [
        "In numbering, double/triple bonds take priority over halogen or alkyl substituents.",
        "When naming isomers, ensure the principal functional group gets the lowest possible number.",
        "Alcohols (-ol) and ethers (-oxy-) are functional isomers of each other.",
        "Always satisfy carbon's tetravalency (4 bonds) when drawing skeletal formulas.",
        "Chain length must be the longest continuous path, not necessarily straight horizontally.",
      ],
      footerSlogan: "Same Formula... Different Structure... Different Properties!",
    },
  };
}
