export interface BigIdeaBlockData {
  connectedChain: Array<{ label: string; color?: string }>;
  coreDefinition: string;
  definitionBullets: string[];
  pushPullLabel?: string;
}

export interface PrimaryLawBlockData {
  title: string;
  principleStatement: string;
  formulaLatex: string;
  variablesExplanation: string;
  mostImportantInsight: string;
  insightExplanationPoints: string[];
  unit: string;
  numericalPatterns: Array<{ formulaLatex: string }>;
  proportionalityIntuition: string;
}

export interface ContrastColumnItem {
  name: string;
  definition: string;
  formulaLatex: string;
  nature: string;
  unit: string;
  dependsOn: string;
}

export interface ContrastBlockData {
  title: string;
  conceptA: ContrastColumnItem;
  conceptB: ContrastColumnItem;
  keyRelationships: string[];
  thereforePoints: string[];
}

export interface ExtremeCasesBlockData {
  title: string;
  highRegime: {
    badge: string;
    condition: string;
    examples: string[];
  };
  lowRegime: {
    badge: string;
    condition: string;
    examples: string[];
  };
}

export interface MediumPhenomenonBlockData {
  title: string;
  directionalRules: string[];
  majorFactors: string[];
  thereforePoints: string[];
}

export interface WhyInvestigationBlockData {
  question: string;
  heightReason: string;
  thereforeRule: string;
  practicalApplicationNote: string;
}

export interface ParameterSensitivityBlockData {
  title: string;
  coreRule: string;
  examplePair: string;
  deduction: string;
  realWorldNote: string;
}

export interface ParadoxBlockData {
  title: string;
  explanation: string;
  rememberRule: string;
}

export interface EverydayApplicationRow {
  application: string;
  scienceBehindIt: string;
}

export interface ProblemSolvingMapItem {
  scenarioKeywords: string;
  formulaOrRule: string;
  iconType?: "gear" | "pin" | "water" | "flask" | "pipes";
}

export interface ExamMemoryFormulaItem {
  concept: string;
  formulaOrRule: string;
}

export interface TenBlockPosterData {
  subtitleBar?: string;
  tagline?: string;
  bigIdea: BigIdeaBlockData;
  primaryLaw: PrimaryLawBlockData;
  contrastSection: ContrastBlockData;
  extremeCases: ExtremeCasesBlockData;
  mediumPhenomenon: MediumPhenomenonBlockData;
  whyInvestigation: WhyInvestigationBlockData;
  parameterSensitivity: ParameterSensitivityBlockData;
  paradoxSection: ParadoxBlockData;
  everydayApplications: EverydayApplicationRow[];
  problemSolvingMap: ProblemSolvingMapItem[];
  examMemoryFormulas: ExamMemoryFormulaItem[];
  fiveHighValueInsights: string[];
  footerSlogan?: string;
}
