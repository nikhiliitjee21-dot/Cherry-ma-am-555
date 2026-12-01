import { ConceptInfographicData, ChapterSourceItem } from "./infographicTypes";

export interface SlashParsedResult {
  isSlashCommand: boolean;
  command: "insight" | "infographic" | null;
  topic: string;
}

export interface SlashCommandParams {
  command: "insight" | "infographic";
  topic?: string;
  subject?: string;
  grade?: string;
  chapter?: string;
  rawText?: string;
  notes?: string;
  sources?: ChapterSourceItem[];
  fileBase64?: string;
  fileMimeType?: string;
  insight?: SlashInsightOutput;
  apiKey?: string;
}

export interface SubtopicFormulaItem {
  name: string;
  latex: string;
  variables?: string;
  conditions?: string;
}

export interface SubtopicBoundaryCase {
  condition: string;
  outcome: string;
}

export interface SubtopicExamTrap {
  trap: string;
  correction: string;
  tip?: string;
}

export interface ChapterSubtopicInsight {
  topicNumber: number;
  title: string;
  corePrinciple: string;
  formulasAndEquations: SubtopicFormulaItem[];
  keyObservationsAndValues: string[];
  boundaryConditions: SubtopicBoundaryCase[];
  examTrapsAndTips: SubtopicExamTrap[];
}

export interface ChapterMasterSynthesis {
  allFormulasRegistry: Array<{ name: string; latex: string; topicRef?: string }>;
  criticalExceptionsAndTraps: Array<{ trapOrException: string; context: string; correction: string }>;
  oneGlanceSummary: string[];
  realWorldApplications?: Array<{ area: string; application: string }>;
}

export interface SlashInsightOutput {
  command: "insight";
  topic: string;
  chapter?: string;
  subject: string;
  grade: string;
  totalSubtopicsCount: number;
  detectedTopicsList: string[];
  subtopics: ChapterSubtopicInsight[];
  masterSynthesis: ChapterMasterSynthesis;
  markdown?: string;
  coreThesis?: string;
  bigPictureOverview?: Array<{ subtopic: string; question: string; coreIdea: string }>;
  realWorldApplications?: Array<{ area: string; application: string }>;
  // Fallback / legacy support fields if needed
  keyTakeaways?: string[];
  keyFormulasLatex?: string[];
  commonMistakes?: Array<{ misconception: string; correction: string }>;
}

export interface SlashInfographicOutput {
  command: "infographic";
  topic: string;
  posterData: ConceptInfographicData;
}

export type SlashCommandResponse = SlashInsightOutput | SlashInfographicOutput;
