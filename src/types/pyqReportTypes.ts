export interface PYQRepeatTopic {
  id?: string;
  topicName: string;
  chapterName: string;
  frequencyScore?: number;
  yieldTier?: "guaranteed" | "high" | "moderate";
  priorityTier?: "guaranteed" | "high" | "moderate";
  recurrenceFrequency?: string | number;
  marksWeightage?: string | number;
  yearsAppeared?: string[];
  repeatYears?: string[];
  sampleQuestions?: string[];
  examinerNotes?: string;
  masterFormulaOrTheoremLatex?: string;
  questionEvolutionSummary?: string;
  samplePYQSnippet?: string;
  dangerTraps?: string[];
  stepByStepApproach?: string[];
  [key: string]: any;
}

export interface ChapterRoiItem {
  chapterName: string;
  roiTier: "high_roi" | "medium_roi" | "low_roi";
  marksPotential: number;
  effortLevel: "Low" | "Medium" | "High";
  reasoning: string;
}

export interface SkipOrDoLaterItem {
  topicName: string;
  chapterName: string;
  reasonToDefer: string;
  alternativePriority: string;
}

export interface ActionableQuestionType {
  id: string;
  questionType: string;
  chapterName: string;
  marksCategory: "+1M" | "+2M" | "+3M" | "+4M" | "+5M";
  frequencyNote: string;
  isMastered?: boolean;
}

export interface PYQ8020AnalysisReport {
  subject: string;
  grade: string;
  board: string;
  yearsSpan: string;
  estimatedScoreCoveragePercentage: number;
  summaryExecutiveNote: string;
  guaranteedTopics: PYQRepeatTopic[];
  highYieldTopics: PYQRepeatTopic[];
  moderateYieldTopics: PYQRepeatTopic[];
  chapterRoiRanking?: ChapterRoiItem[];
  skipOrDoLaterList?: SkipOrDoLaterItem[];
  actionableQuestionChecklist?: ActionableQuestionType[];
  topTrapsToAvoid: Array<{
    trap: string;
    prevention: string;
    commonMarksLost: number;
    topic?: string;
    fix?: string;
    [key: string]: any;
  }>;
}

export interface ChapterWeightageBreakdown {
  chapterName: string;
  totalMarks: number;
  percentageWeightage: number;
  weightageTier: "tier1_critical" | "tier2_important" | "tier3_foundational";
  dominantQuestionTypes: string[];
  keyHighScoringConcepts: string[];
  unitName?: string;
  marksPercentage?: number;
  topScoringSubTopics?: string[];
  tenYearTrend?: any;
  sectionsBreakdown?: any;
  timeAllocationRecommendedMins?: number;
  [key: string]: any;
}

export interface PYQWeightageHeatmapReport {
  subject: string;
  grade: string;
  board: string;
  totalExamMarks: number;
  analyzedYearsSpan: string;
  executiveHeatmapSummary: string;
  chapterBreakdowns: ChapterWeightageBreakdown[];
  unitSummaries?: Array<{
    unitName: string;
    marks: number;
    chapters: string[];
    totalMarks?: number;
    percentageOfExam?: number;
    [key: string]: any;
  }>;
  sectionWiseDistribution: {
    sectionA_1Mark: { totalMarks: number; questionCount: number; targetTimeMinutes: number; description: string };
    sectionB_2Mark: { totalMarks: number; questionCount: number; targetTimeMinutes: number; description: string };
    sectionC_3Mark: { totalMarks: number; questionCount: number; targetTimeMinutes: number; description: string };
    sectionD_5Mark: { totalMarks: number; questionCount: number; targetTimeMinutes: number; description: string };
    sectionE_4Mark_CaseStudy: { totalMarks: number; questionCount: number; targetTimeMinutes: number; description: string };
  };
  smartExamDayTimeStrategy: {
    bufferReserveMins: number;
    readingTimeStrategy: string;
    revisionChecklist: string[];
    readingTime15MinsPlan?: any;
    sectionOrderSuggestion?: any;
    [key: string]: any;
  };
}

export interface PredictedQuestionItem {
  id: string;
  questionNumber: number;
  section: "A" | "B" | "C" | "D" | "E" | string;
  marks: number;
  questionText: string;
  solutionSteps: string[];
  examinerTrapWarning?: string;
  chapterName?: string;
  likelihoodScore?: number;
  repeatYears?: string[];
  chapter?: string;
  topic?: string;
  predictionConfidence?: number | string;
  pyqReferenceYears?: string[];
  options?: string[];
  hasInternalChoice?: boolean;
  orAlternativeQuestionText?: string;
  officialMarkingScheme?: any;
  [key: string]: any;
}

export interface AIPredictedPaperReport {
  paperCode: string;
  subject: string;
  grade: string;
  board: string;
  academicYear: string;
  totalMarks: number;
  totalTimeMinutes: number;
  generalInstructions: string[];
  highProbabilityScoreTips: string[];
  sectionsSummary?: {
    sectionA: { questionCount: number; totalMarks: number };
    sectionB: { questionCount: number; totalMarks: number };
    sectionC: { questionCount: number; totalMarks: number };
    sectionD: { questionCount: number; totalMarks: number };
    sectionE: { questionCount: number; totalMarks: number };
  };
  questions: PredictedQuestionItem[];
}
