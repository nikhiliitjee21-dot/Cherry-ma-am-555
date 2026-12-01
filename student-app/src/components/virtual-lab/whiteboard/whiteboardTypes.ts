/**
 * whiteboardTypes.ts
 * Type definitions for Virtual Lab whiteboard diagrams and notes generator.
 */

export interface ExperimentProcedureStep {
  stepNumber: number;
  title: string;
  instruction: string;
  tip?: string;
}

export interface ExperimentVivaQuestion {
  question: string;
  answer: string;
  formula?: string;
}

export interface ExperimentParamConfig {
  key: string;
  label: string;
  unit: string;
  min: number;
  max: number;
}

export interface ExperimentObservationRecord {
  id: string;
  timestamp: string;
  values: Record<string, any>;
  notes?: string;
}

export interface CherryExperimentObservationAdvice {
  hinglishGuide?: string;
  keyRuleLaw?: string;
  examTrap?: string;
  whatToObserve?: string[];
  proTip?: string;
}

export interface ExperimentContext {
  id?: string;
  title: string;
  hindiTitle?: string;
  subject?: string;
  category?: string;
  aim?: string;
  conceptFormula?: string;
  explanation?: string;
  apparatus?: string[];
  procedure?: ExperimentProcedureStep[];
  precautions?: string[];
  vivaQuestions?: ExperimentVivaQuestion[];
  currentParams?: Record<string, number>;
  paramConfigs?: ExperimentParamConfig[];
  observations?: ExperimentObservationRecord[];
  svgDiagram?: string;
  cherryObservation?: CherryExperimentObservationAdvice;
}
