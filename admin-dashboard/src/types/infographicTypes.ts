export type AcademicDomain = "science" | "math_cs" | "humanities" | "commerce";

export interface InfographicCaseStudy {
  caseNumber?: number | string;
  title: string;
  conditionLatex?: string;
  observation?: string;
  resultLatex?: string;
  badge?: string;
  scenario?: string;
  formulaLatex?: string;
  explanation?: string;
  examAngle?: string;
  speedFormulaLatex?: string;
  diagramType?: string;
  observationText?: string;
  [key: string]: any;
}

export interface ExamTrapItem {
  trapNumber?: number;
  misconception: string;
  correction: string;
  examTip?: string;
  trapAlert?: string;
}

export interface InfographicApplication {
  field: string;
  example: string;
  significance: string;
  title?: string;
  description?: string;
  [key: string]: any;
}

import { TenBlockPosterData } from "./posterArchitectureTypes";
import { UnifiedPosterData } from "./unifiedInfographicTypes";
export * from "./posterArchitectureTypes";
export * from "./unifiedInfographicTypes";

export interface ConceptInfographicData {
  metadata?: {
    title: string;
    subtitle: string;
    domain?: AcademicDomain;
    subjectBadge?: string;
    gradeBadge?: string;
    chapterBadge?: string;
    tagBadge?: string;
    weightageBadge?: string;
    moleculeFormulaLatex?: string;
    relativeMassOrWeight?: string;
    geometricStructure?: string;
    [key: string]: any;
  };
  header?: {
    subject: string;
    grade: string;
    chapter?: string;
    topicTag?: string;
    weightageBadge?: string;
    [key: string]: any;
  };
  mainTitle?: string;
  definitionPill?: string;
  conceptSection?: {
    badgeText?: string;
    definition?: string;
    primaryFormulaLatex?: string;
    variables?: Array<{ symbol: string; meaning: string; unit?: string }>;
    corePrinciple?: string;
    [key: string]: any;
  };
  centerVisual?: {
    visualType?: string;
    labelA?: string;
    labelB?: string;
    vectorALatex?: string;
    vectorBLatex?: string;
    description?: string;
  };
  overviewSection?: {
    card1_occurrence: {
      cardTitle: string;
      bullets: { label: string; text: string; iconKey?: string }[];
    };
    card2_forms: {
      cardTitle: string;
      items: { id: number; name: string; description: string; badge?: string; iconKey?: string }[];
    };
  };
  labOrPrepSection?: {
    sectionTitle: string;
    reactantsOrInputs: string;
    reactionEquationLatex: string;
    precautionsAndDrying: string;
    collectionMethod: string;
    unsuitableAlert?: {
      title: string;
      warningText: string;
      reagentsOrExceptions?: string[];
      balancedEquations?: string[];
    };
  };
  manufactureOrProcessSection?: {
    sectionTitle: string;
    reactantsRatio: string;
    reactionEquationLatex: string;
    favourableConditions: { parameter: string; value: string; badge?: string }[];
    flowStages: { stepNumber: number; stageName: string; description: string }[];
  };
  observationSection?: {
    formulaLatex?: string;
    conditions?: Array<{ rawName?: string; conditionLatex?: string; outcome?: string; resultText?: string; [key: string]: any }>;
    keyInsights?: string[];
    badgeText?: string;
    subHeading?: string;
    [key: string]: any;
  };
  vectorFormSection?: {
    generalFormulaLatex?: string;
    magnitudeFormulaLatex?: string;
    derivationSteps?: string[];
    [key: string]: any;
  };
  examTrapsSection?: {
    title?: string;
    traps: (ExamTrapItem | { misconception: string; correctConcept: string; trapAlert?: string })[];
    [key: string]: any;
  };
  mnemonicSection?: {
    acronym: string;
    explanation: string;
    [key: string]: any;
  };
  caseStudies?: InfographicCaseStudy[];
  applications?: InfographicApplication[];
  applicationsSection?: {
    title?: string;
    items: { iconKey?: string; title: string; description: string }[];
  };
  footerNote?: string;
  originalUploadedImageUrl?: string;
  tenBlockPoster?: TenBlockPosterData;
  unifiedPoster?: UnifiedPosterData;
  chapterInsights?: ExtractedChapterInsights;
  [key: string]: any;
}

export interface ChapterFormulaItem {
  formulaLatex: string;
  name: string;
  variables?: string;
  siUnit?: string;
}

export interface ChapterExamTrapItem {
  misconception: string;
  correctConcept: string;
  trapAlert: string;
}

export interface CoreConceptFrameworkItem {
  name: string;
  explanation: string;
  practicalApplication: string;
}

export interface GranularInsightItem {
  subSection: string;
  insight: string;
  dataPointOrCase?: string;
}

export interface TechnicalVocabularyItem {
  term: string;
  definition: string;
}

export interface CriticalAnalysisData {
  unstatedAssumptions: string[];
  limitations: string[];
  counterArguments: string[];
}

export interface ActiveRecallQuestionItem {
  question: string;
  answerKey: string[];
}

export interface InfographicBlueprintData {
  colorPalette?: {
    primaryColor: string;
    accentColor: string;
    neutralBg: string;
    headingFont?: string;
    bodyFont?: string;
  };
  heroHook?: {
    title: string;
    subtitle: string;
  };
  coreFramework?: {
    frameworkName: string;
    diagramType: "hub_and_spoke" | "2x2_matrix" | "horizontal_timeline" | "cyclical_process_wheel" | "schematic_flow" | string;
    description: string;
    componentKeywords: string[];
  };
  keyInsightsCards?: Array<{
    header: string;
    punchySentence: string;
    iconSuggestion?: string;
  }>;
  technicalGlossaryPillars?: Array<{
    term: string;
    oneLineDefinition: string;
  }>;
  criticalTakeawayCallout?: {
    headline: string;
    mainLimitationOrRule: string;
  };
}

export interface ExtractedChapterInsights {
  chapterTitle: string;
  subject: string;
  grade: string;
  summary: string;
  coreConcepts: string[];
  keyFormulas: ChapterFormulaItem[];
  examTraps: ChapterExamTrapItem[];
  mnemonics: Array<{ acronym: string; explanation: string }>;
  caseStudies: InfographicCaseStudy[];
  visualDiagramDescription?: string;
  keyTakeaways: string[];
  extractedAt?: string;
  sourceFileName?: string;
  // Prompt 1 Deep Insights
  adoptedPersona?: string;
  coreDomain?: string;
  executiveSummary?: string;
  coreThesis?: string;
  detailedFrameworks?: CoreConceptFrameworkItem[];
  granularInsights?: GranularInsightItem[];
  technicalVocabulary?: TechnicalVocabularyItem[];
  criticalAnalysis?: CriticalAnalysisData;
  activeRecallQuestions?: ActiveRecallQuestionItem[];
  // Prompt 2 Layout Blueprint
  blueprint?: InfographicBlueprintData;
  // Raw SlashInsightOutput for dynamic synthesizers
  rawInsight?: any;
  bigPictureOverview?: Array<{ subtopic: string; question: string; coreIdea: string }>;
}

export interface ChapterSourceItem {
  id: string;
  name: string;
  type: "pdf" | "image" | "notes";
  mimeType?: string;
  fileBase64?: string;
  text?: string;
  sizeBytes?: number;
  previewUrl?: string;
}

