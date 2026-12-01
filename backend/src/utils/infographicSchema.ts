import { Type } from "@google/genai";

/**
 * Gemini Structured Outputs JSON Schema for Universal Bento Infographic
 */
export const universalInfographicResponseSchema = {
  type: Type.OBJECT,
  properties: {
    metadata: {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING },
        subtitle: { type: Type.STRING },
        domain: { type: Type.STRING },
        subjectBadge: { type: Type.STRING },
        gradeBadge: { type: Type.STRING },
        chapterBadge: { type: Type.STRING },
        tagBadge: { type: Type.STRING },
        weightageBadge: { type: Type.STRING },
        moleculeFormulaLatex: { type: Type.STRING },
        relativeMassOrWeight: { type: Type.STRING },
        geometricStructure: { type: Type.STRING },
      },
      required: ["title", "subtitle", "domain"],
    },
    overviewSection: {
      type: Type.OBJECT,
      properties: {
        card1_occurrence: {
          type: Type.OBJECT,
          properties: {
            cardTitle: { type: Type.STRING },
            bullets: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  label: { type: Type.STRING },
                  text: { type: Type.STRING },
                  iconKey: { type: Type.STRING },
                },
                required: ["label", "text"],
              },
            },
          },
          required: ["cardTitle", "bullets"],
        },
        card2_forms: {
          type: Type.OBJECT,
          properties: {
            cardTitle: { type: Type.STRING },
            items: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.INTEGER },
                  name: { type: Type.STRING },
                  description: { type: Type.STRING },
                  badge: { type: Type.STRING },
                  iconKey: { type: Type.STRING },
                },
                required: ["id", "name", "description"],
              },
            },
          },
          required: ["cardTitle", "items"],
        },
      },
    },
    labOrPrepSection: {
      type: Type.OBJECT,
      properties: {
        sectionTitle: { type: Type.STRING },
        reactantsOrInputs: { type: Type.STRING },
        reactionEquationLatex: { type: Type.STRING },
        precautionsAndDrying: { type: Type.STRING },
        collectionMethod: { type: Type.STRING },
        unsuitableAlert: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            warningText: { type: Type.STRING },
            reagentsOrExceptions: { type: Type.ARRAY, items: { type: Type.STRING } },
            balancedEquations: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
        },
      },
    },
    manufactureOrProcessSection: {
      type: Type.OBJECT,
      properties: {
        sectionTitle: { type: Type.STRING },
        reactantsRatio: { type: Type.STRING },
        reactionEquationLatex: { type: Type.STRING },
        favourableConditions: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              parameter: { type: Type.STRING },
              value: { type: Type.STRING },
              badge: { type: Type.STRING },
            },
            required: ["parameter", "value"],
          },
        },
        flowStages: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              stepNumber: { type: Type.INTEGER },
              stageName: { type: Type.STRING },
              description: { type: Type.STRING },
            },
            required: ["stepNumber", "stageName"],
          },
        },
      },
    },
    caseStudies: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          caseNumber: { type: Type.INTEGER },
          title: { type: Type.STRING },
          conditionLatex: { type: Type.STRING },
          observation: { type: Type.STRING },
          resultLatex: { type: Type.STRING },
          badge: { type: Type.STRING },
        },
        required: ["caseNumber", "title", "observation"],
      },
    },
    examTrapsSection: {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING },
        traps: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              trapNumber: { type: Type.INTEGER },
              misconception: { type: Type.STRING },
              correction: { type: Type.STRING },
              examTip: { type: Type.STRING },
            },
            required: ["trapNumber", "misconception", "correction"],
          },
        },
      },
      required: ["title", "traps"],
    },
    mnemonicSection: {
      type: Type.OBJECT,
      properties: {
        acronym: { type: Type.STRING },
        explanation: { type: Type.STRING },
      },
      required: ["acronym", "explanation"],
    },
    footerNote: { type: Type.STRING },
  },
  required: ["metadata", "examTrapsSection", "mnemonicSection"],
};
