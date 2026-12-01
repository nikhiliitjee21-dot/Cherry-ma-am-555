import { useMemo } from "react";
import { ConceptInfographicData } from "../../types";
import {
  getOccurrenceDefaults,
  getFormsDefaults,
  getLabPrepDefaults,
  getManufactureDefaults,
} from "./multiBlockDefaults";
import { buildTenBlockPosterData } from "../../utils/tenBlock";

export interface PosterDataResult {
  cleanSubject: string;
  cleanGrade: string;
  cleanChapter: string;
  cleanTopicTag: string;
  cleanMainTitle: string;
  cleanDefPill: string;
  cleanConceptFormula: string;
  cleanObservationFormula: string;
  cleanSynthesisFormula: string;
  cleanMagnitudeFormula: string;
  examTrapsData: { trapTitle: string; wrongConcept: string; correctConcept: string; examTip: string }[];
  mnemonicAcronym: string;
  mnemonicExplanation: string;
  occurrenceCardData: any;
  formsCardData: any;
  labPrepSectionData: any;
  manufactureSectionData: any;
  hasMultiBlockData: boolean;
  tenBlockPoster?: any;
}

export function usePosterData(data: ConceptInfographicData): PosterDataResult {
  return useMemo(() => {
    const cleanSubject = (data.header?.subject || "SCIENCE").toUpperCase();
    const cleanGrade = (data.header?.grade || "CLASS 10").toUpperCase();
    const rawChapter = data.header?.chapter || "";
    const realExtractedTitle = (data.chapterInsights?.chapterTitle || "").trim();
    const isRealTitleValid =
      Boolean(realExtractedTitle) &&
      !/^(\d{6,14}|[0-9a-fA-F_-]{6,})$/.test(realExtractedTitle) &&
      !realExtractedTitle.toLowerCase().includes(".pdf");

    const isRawChapterHash =
      /^(FILE_|IMG_|DOC_|SLIDE_|SCREENSHOT_)?([0-9a-fA-F_-]{6,}|\d{6,14})/i.test(rawChapter) ||
      rawChapter.includes(".png") ||
      rawChapter.includes(".pdf");
    let cleanChapter = isRawChapterHash
      ? (isRealTitleValid ? realExtractedTitle.toUpperCase() : "CORE CONCEPTS")
      : rawChapter.toUpperCase();
    if (cleanChapter.includes(":") && cleanChapter.length > 18) {
      const parts = cleanChapter.split(":");
      cleanChapter = (parts[1]?.trim() || parts[0]?.trim()).toUpperCase();
    }
    if (cleanChapter.startsWith("STUDY OF COMPOUNDS - ")) {
      cleanChapter = cleanChapter.replace("STUDY OF COMPOUNDS - ", "COMPOUNDS: ");
    }

    const rawTopicTag =
      data.header?.topicTag ||
      (data as any).metadata?.weightageBadge ||
      (data as any).header?.weightageBadge ||
      "";
    const isRawTopicHash =
      /^(FILE_|IMG_|DOC_|SLIDE_|SCREENSHOT_)?([0-9a-fA-F_-]{6,}|\d{6,14})/i.test(rawTopicTag) ||
      rawTopicTag.includes(".png") ||
      rawTopicTag.includes(".pdf");
    let cleanTopicTag = isRawTopicHash ? "HIGH-YIELD REVISION" : rawTopicTag.toUpperCase();
    if (cleanTopicTag === cleanChapter || cleanTopicTag.length > 24) {
      cleanTopicTag = cleanSubject.includes("CHEM")
        ? "HIGH-YIELD • 8-10 MARKS"
        : "HIGH-YIELD REVISION";
    }

    const rawTitle = data.mainTitle || (data as any).metadata?.title || "";
    const isRawTitleHash =
      /^(FILE_|IMG_|DOC_|SLIDE_|SCREENSHOT_)?([0-9a-fA-F_-]{6,}|\d{6,14})/i.test(rawTitle.trim()) ||
      rawTitle.includes(".png") ||
      rawTitle.includes(".pdf") ||
      rawTitle.toLowerCase().includes("file_00000000") ||
      /^(MASTERING\s+)?\d{6,14}(:\s*.*)?$/i.test(rawTitle.trim());
    const cleanMainTitle = isRawTitleHash
      ? isRealTitleValid
        ? realExtractedTitle.toUpperCase()
        : !isRawChapterHash && rawChapter
        ? rawChapter.toUpperCase()
        : !isRawTopicHash && rawTopicTag
        ? rawTopicTag.toUpperCase()
        : "CORE ACADEMIC CONCEPTS"
      : rawTitle
          .replace(/^["']|["']$/g, "")
          .replace(/\.(png|jpg|jpeg|pdf)$/i, "")
          .trim()
          .toUpperCase();

    let cleanDefPill =
      data.definitionPill ||
      (data as any).block1_foundation?.coreDefinition ||
      `Fundamental principles, governing laws, and key relationships of ${cleanMainTitle}.`;
    if (/file_00000000[0-9a-fA-F_-]+/i.test(cleanDefPill)) {
      cleanDefPill = cleanDefPill.replace(
        /file_00000000[0-9a-fA-F_-]+(\.png)?/gi,
        cleanMainTitle
      );
    }

    const rawExamTraps =
      data.examTrapsSection?.traps || (data as any).block5_exam_traps?.traps;
    const examTrapsData =
      rawExamTraps && rawExamTraps.length > 0
        ? rawExamTraps.slice(0, 2)
        : [
            {
              trapTitle: cleanSubject.includes("CHEM")
                ? "Catalyst vs Equilibrium Position Trap"
                : "Sign Convention & Vector Direction Trap",
              wrongConcept: cleanSubject.includes("CHEM")
                ? "Assuming catalyst increases product yield percentage"
                : "Assuming opposing vectors simply subtract magnitude",
              correctConcept: cleanSubject.includes("CHEM")
                ? "Catalyst only speeds up reaction rate; it does NOT alter equilibrium yield"
                : "Opposite motion relative speed adds magnitudes (v_rel = v_A + v_B)",
              examTip:
                "Underline 'at equilibrium' vs 'rate of reaction' in multiple-choice questions.",
            },
            {
              trapTitle: "Temperature Unit Conversion Mistake",
              wrongConcept: "Substituting temperature in Celsius (°C) directly into equations",
              correctConcept:
                "Always convert Celsius to absolute Kelvin (T(K) = T(°C) + 273.15)",
              examTip:
                "Always verify units before plugging numbers into the master formula.",
            },
          ];

    const mnemonicAcronym =
      data.mnemonicSection?.acronym ||
      (data as any).mnemonicHook?.acronym ||
      (cleanSubject.includes("CHEM")
        ? "OIL-RIG / LEO-GER"
        : cleanSubject.includes("MATH")
        ? "BODMAS / SOH-CAH-TOA"
        : "V-A-D-E");
    const mnemonicExplanation =
      data.mnemonicSection?.explanation ||
      (data as any).mnemonicHook?.explanation ||
      (cleanSubject.includes("CHEM")
        ? "Oxidation Is Loss, Reduction Is Gain of electrons"
        : cleanSubject.includes("MATH")
        ? "Sine=Opp/Hyp, Cos=Adj/Hyp, Tan=Opp/Adj"
        : "Vector Magnitude, Acceleration, Direction, and Equilibrium");

    let cleanConceptFormula = (data.conceptSection?.primaryFormulaLatex || "").trim();
    if (
      cleanConceptFormula.match(/^(17|17\s*amu|17\.03\s*g\/mol)$/i) &&
      cleanSubject.includes("CHEM")
    ) {
      cleanConceptFormula = "NH_3 \\quad [\\text{Molar Mass } = 17\\text{ amu}]";
    }

    let cleanObservationFormula = (data.observationSection?.formulaLatex || "").trim();
    if (
      !cleanObservationFormula ||
      cleanObservationFormula === cleanConceptFormula ||
      cleanObservationFormula.match(/^(17|17\s*amu|17\.03\s*g\/mol)$/i)
    ) {
      const vdCondition = data.observationSection?.conditions?.find(
        (c) =>
          (c.rawName || "").toLowerCase().includes("vapour") ||
          (c.rawName || "").toLowerCase().includes("density")
      );
      if (vdCondition && cleanSubject.includes("CHEM")) {
        cleanObservationFormula = "\\text{V.D.} = \\frac{\\text{Molecular Mass}}{2} = 8.5";
      } else if (
        data.observationSection?.conditions &&
        data.observationSection.conditions[1]?.conditionLatex
      ) {
        cleanObservationFormula = data.observationSection.conditions[1].conditionLatex;
      } else if (
        cleanSubject.includes("CHEM") &&
        (cleanMainTitle.includes("AMMONIA") || cleanMainTitle.includes("COMPOUND"))
      ) {
        cleanObservationFormula = "\\text{V.D.} = \\frac{\\text{Molecular Mass}}{2} = 8.5";
      } else if (cleanSubject.includes("MATH")) {
        cleanObservationFormula = "f'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}";
      } else if (cleanSubject.includes("ECON") || cleanSubject.includes("COMMERCE")) {
        cleanObservationFormula = "E_d = \\frac{\\% \\Delta Q}{\\% \\Delta P}";
      } else if (
        data.caseStudies &&
        data.caseStudies[0]?.formulaLatex &&
        data.caseStudies[0].formulaLatex !== cleanConceptFormula
      ) {
        cleanObservationFormula = data.caseStudies[0].formulaLatex;
      } else {
        cleanObservationFormula = cleanConceptFormula || "\\text{Fundamental Property}";
      }
    }

    let cleanSynthesisFormula = (data.vectorFormSection?.generalFormulaLatex || "").trim();
    if (
      !cleanSynthesisFormula ||
      cleanSynthesisFormula === cleanConceptFormula ||
      cleanSynthesisFormula === cleanObservationFormula ||
      cleanSynthesisFormula.match(/^(17|17\s*amu|17\.03\s*g\/mol)$/i)
    ) {
      if (
        cleanSubject.includes("CHEM") &&
        (cleanMainTitle.includes("AMMONIA") || cleanMainTitle.includes("HABER"))
      ) {
        cleanSynthesisFormula =
          "N_2(g) + 3H_2(g) \\rightleftharpoons 2NH_3(g) \\quad (\\Delta H = -92.4\\text{ kJ/mol})";
      } else if (
        data.caseStudies &&
        data.caseStudies[0]?.formulaLatex &&
        data.caseStudies[0].formulaLatex !== cleanConceptFormula
      ) {
        cleanSynthesisFormula = data.caseStudies[0].formulaLatex;
      }
    }

    let cleanMagnitudeFormula = (data.vectorFormSection?.magnitudeFormulaLatex || "").trim();
    if (
      !cleanMagnitudeFormula ||
      cleanMagnitudeFormula === cleanSynthesisFormula ||
      cleanMagnitudeFormula === cleanConceptFormula ||
      cleanMagnitudeFormula.match(/^(17|17\s*amu)$/i)
    ) {
      if (
        cleanSubject.includes("CHEM") &&
        (cleanMainTitle.includes("AMMONIA") || cleanMainTitle.includes("HABER"))
      ) {
        cleanMagnitudeFormula =
          "K_c = \\frac{[\\text{NH}_3]^2}{[\\text{N}_2][\\text{H}_2]^3} \\quad [\\text{Equilibrium Constant}]";
      } else if (data.caseStudies && data.caseStudies[1]?.formulaLatex) {
        cleanMagnitudeFormula = data.caseStudies[1].formulaLatex;
      }
    }

    const rawOverview = data.overviewSection || (data as any).overviewSection;
    const rawLabPrep = data.labOrPrepSection || (data as any).labOrPrepSection;
    const rawManufacture =
      data.manufactureOrProcessSection || (data as any).manufactureOrProcessSection;
    const isAmmoniaTopic =
      cleanMainTitle.includes("AMMONIA") ||
      cleanMainTitle.includes("NH3") ||
      cleanMainTitle.includes("COMPOUND") ||
      cleanSubject.includes("CHEM");

    const occurrenceCardData =
      rawOverview?.card1_occurrence || getOccurrenceDefaults(isAmmoniaTopic, cleanDefPill);
    const formsCardData = rawOverview?.card2_forms || getFormsDefaults(isAmmoniaTopic);
    const labPrepSectionData =
      rawLabPrep || getLabPrepDefaults(isAmmoniaTopic, cleanConceptFormula);
    const manufactureSectionData =
      rawManufacture || getManufactureDefaults(isAmmoniaTopic, cleanSynthesisFormula);

    const hasMultiBlockData = Boolean(
      rawOverview || rawLabPrep || rawManufacture || isAmmoniaTopic
    );

    return {
      cleanSubject,
      cleanGrade,
      cleanChapter,
      cleanTopicTag,
      cleanMainTitle,
      cleanDefPill,
      cleanConceptFormula,
      cleanObservationFormula,
      cleanSynthesisFormula,
      cleanMagnitudeFormula,
      examTrapsData,
      mnemonicAcronym,
      mnemonicExplanation,
      occurrenceCardData,
      formsCardData,
      labPrepSectionData,
      manufactureSectionData,
      hasMultiBlockData,
      tenBlockPoster:
        data.tenBlockPoster ||
        buildTenBlockPosterData(
          data.chapterInsights || {
            chapterTitle: cleanMainTitle,
            subject: cleanSubject,
            grade: cleanGrade,
            summary: cleanDefPill,
            coreConcepts: [cleanDefPill],
            keyFormulas: [{ formulaLatex: cleanConceptFormula, name: "Core Governing Law" }],
            examTraps: examTrapsData.map((t) => ({ misconception: t.wrongConcept, correctConcept: t.correctConcept, trapAlert: t.examTip })),
            mnemonics: [{ acronym: mnemonicAcronym, explanation: mnemonicExplanation }],
            caseStudies: data.caseStudies || [],
            keyTakeaways: ["Master the governing formulas", "Watch sign conventions", "Review SI units"],
          }
        ),
    };
  }, [data]);
}
