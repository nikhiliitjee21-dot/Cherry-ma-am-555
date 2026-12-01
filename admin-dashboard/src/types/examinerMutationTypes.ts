/**
 * examinerMutationTypes.ts
 * Data contracts for Tool 4: Examiner's Evolution & Mutation Radar.
 */

export interface ConceptMutationItem {
  id: string;
  conceptName: string;
  chapterName: string;
  recurrenceScore: string; // e.g. "9/10 Years"
  pastEraFormat: {
    years: string; // "2015 - 2019"
    styleTitle: string; // "Direct Formula Application"
    sampleQuestion: string;
  };
  recentEraFormat: {
    years: string; // "2020 - 2023"
    styleTitle: string; // "Real-World Contextual Framing"
    sampleQuestion: string;
  };
  latestMutationFormat: {
    years: string; // "2024 - 2026+"
    styleTitle: string; // "Competency Crossover / Case-Based"
    sampleQuestion: string;
  };
  mutationMechanism: string; // Linguistic & mathematical twist breakdown
  defenseStrategy: string; // Exact mindset to crack the latest mutation
}

export interface ExaminerTwistPattern {
  id: string;
  twistNumber: number;
  patternName: string;
  categoryTag: string; // e.g., "Multi-Chapter", "Unit Trap", "Disguised Data"
  frequencyInRecentBoards: string; // e.g., "Present in 85% of recent 5M questions"
  howExaminerTwistsNCERT: string;
  classicExampleSnippet: string;
  neutralizationCheatCode: string;
}

export interface NextGenExpectedQuestion {
  id: string;
  questionNumber: number; // 1 to 10
  chapterName: string;
  category: string;
  marks: string; // "3M", "4M Case-Study", "5M"
  title: string;
  questionText: string;
  twistPatternApplied: string;
  solutionSteps: Array<{
    stepNumber: number;
    stepTitle: string;
    stepDetail: string;
    mathExpression?: string;
  }>;
  finalAnswer: string;
  examinerTrapWarning: string;
}

export interface ExaminerMutationReport {
  subject: string;
  grade: string;
  board: string;
  academicYear?: string;
  yearsSpan?: string;
  executivePaperSetterInsight: string;
  topConceptMutations: ConceptMutationItem[];
  topTwistPatterns: ExaminerTwistPattern[];
  nextGenExpectedQuestions: NextGenExpectedQuestion[];
}
