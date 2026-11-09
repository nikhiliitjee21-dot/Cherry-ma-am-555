import { Type } from "@google/genai";

/**
 * Stage 1 Schema: Deep Document Intelligence & Insight Extraction
 * Matching Prompt 1:
 * Phase 1: Context & Role Identification (adoptedPersona, coreDomain)
 * Phase 2: Deep Insight Extraction (executiveSummary, coreThesis, detailedFrameworks,
 * granularInsights, technicalVocabulary, criticalAnalysis, activeRecallQuestions,
 * keyFormulas, examTraps, mnemonics, caseStudies, keyTakeaways)
 */
export const chapterInsightsSchema = {
  type: Type.OBJECT,
  properties: {
    adoptedPersona: { type: Type.STRING },
    coreDomain: { type: Type.STRING },
    chapterTitle: { type: Type.STRING },
    subject: { type: Type.STRING },
    grade: { type: Type.STRING },
    summary: { type: Type.STRING },
    executiveSummary: { type: Type.STRING },
    coreThesis: { type: Type.STRING },
    coreConcepts: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
    detailedFrameworks: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          explanation: { type: Type.STRING },
          practicalApplication: { type: Type.STRING },
        },
        required: ["name", "explanation", "practicalApplication"],
      },
    },
    granularInsights: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          subSection: { type: Type.STRING },
          insight: { type: Type.STRING },
          dataPointOrCase: { type: Type.STRING },
        },
        required: ["subSection", "insight"],
      },
    },
    technicalVocabulary: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          term: { type: Type.STRING },
          definition: { type: Type.STRING },
        },
        required: ["term", "definition"],
      },
    },
    criticalAnalysis: {
      type: Type.OBJECT,
      properties: {
        unstatedAssumptions: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
        limitations: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
        counterArguments: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
      },
      required: ["unstatedAssumptions", "limitations"],
    },
    activeRecallQuestions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          question: { type: Type.STRING },
          answerKey: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
        },
        required: ["question", "answerKey"],
      },
    },
    keyFormulas: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          formulaLatex: { type: Type.STRING },
          name: { type: Type.STRING },
          variables: { type: Type.STRING },
          siUnit: { type: Type.STRING },
        },
        required: ["formulaLatex", "name"],
      },
    },
    examTraps: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          misconception: { type: Type.STRING },
          correctConcept: { type: Type.STRING },
          trapAlert: { type: Type.STRING },
        },
        required: ["misconception", "correctConcept", "trapAlert"],
      },
    },
    mnemonics: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          acronym: { type: Type.STRING },
          explanation: { type: Type.STRING },
        },
        required: ["acronym", "explanation"],
      },
    },
    caseStudies: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          scenario: { type: Type.STRING },
          formulaLatex: { type: Type.STRING },
          explanation: { type: Type.STRING },
          examAngle: { type: Type.STRING },
        },
        required: ["title", "scenario", "explanation"],
      },
    },
    visualDiagramDescription: { type: Type.STRING },
    keyTakeaways: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
  },
  required: [
    "chapterTitle",
    "summary",
    "coreConcepts",
    "keyFormulas",
    "examTraps",
    "mnemonics",
    "caseStudies",
    "keyTakeaways",
  ],
};

/**
 * Stage 2 Schema: Senior Information Designer & Data Visualist Layout Blueprint
 * Matching Prompt 2:
 * 1. Color Palette & Typography Theme
 * 2. Layout Blueprint (Hero Hook, Core Framework, Data Breakdown, Technical Glossary, Critical Takeaway)
 */
export const infographicBlueprintSchema = {
  type: Type.OBJECT,
  properties: {
    colorPalette: {
      type: Type.OBJECT,
      properties: {
        primaryColor: { type: Type.STRING },
        accentColor: { type: Type.STRING },
        neutralBg: { type: Type.STRING },
        headingFont: { type: Type.STRING },
        bodyFont: { type: Type.STRING },
      },
      required: ["primaryColor", "accentColor", "neutralBg"],
    },
    heroHook: {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING },
        subtitle: { type: Type.STRING },
      },
      required: ["title", "subtitle"],
    },
    coreFramework: {
      type: Type.OBJECT,
      properties: {
        frameworkName: { type: Type.STRING },
        diagramType: { type: Type.STRING },
        description: { type: Type.STRING },
        componentKeywords: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
      },
      required: ["frameworkName", "diagramType", "description", "componentKeywords"],
    },
    keyInsightsCards: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          header: { type: Type.STRING },
          punchySentence: { type: Type.STRING },
          iconSuggestion: { type: Type.STRING },
        },
        required: ["header", "punchySentence"],
      },
    },
    technicalGlossaryPillars: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          term: { type: Type.STRING },
          oneLineDefinition: { type: Type.STRING },
        },
        required: ["term", "oneLineDefinition"],
      },
    },
    criticalTakeawayCallout: {
      type: Type.OBJECT,
      properties: {
        headline: { type: Type.STRING },
        mainLimitationOrRule: { type: Type.STRING },
      },
      required: ["headline", "mainLimitationOrRule"],
    },
  },
  required: [
    "colorPalette",
    "heroHook",
    "coreFramework",
    "keyInsightsCards",
    "technicalGlossaryPillars",
    "criticalTakeawayCallout",
  ],
};
