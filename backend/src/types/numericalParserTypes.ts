/**
 * numericalParserTypes.ts
 * Type definitions for AI Numerical-to-Simulation Parser.
 * Strict < 120 LOC.
 */
import { AISimulationSpec, CustomSimulationType } from "../components/virtual-lab/labTypes";

export interface ExtractedParameter {
  key: string;
  label: string;
  value: number;
  unit: string;
  symbol: string;
  role: "given" | "unknown" | "constant";
}

export interface NumericalSolutionStep {
  stepNumber: number;
  title: string;
  explanation: string;
  formulaLatex: string;
  calculatedValue?: string;
}

export interface FbdForceItem {
  name: string;
  formula: string;
  direction: string;
  magnitude: string;
}

export interface FbdObjectSpec {
  objectName: string;
  massSymbol: string;
  forces: FbdForceItem[];
}

export interface ParsedNumericalResult {
  problemSummary: string;
  detectedScenario: string;
  simulationType: CustomSimulationType;
  matchedSimulationId: string;
  givens: Record<string, number>;
  extractedParams: ExtractedParameter[];
  targetUnknowns: string[];
  fbdForces: FbdObjectSpec[];
  stepByStepSolution: NumericalSolutionStep[];
  finalAnswer: {
    label: string;
    value: string;
    unit: string;
    keyTakeaway: string;
  };
  autoTunedSimSpec: AISimulationSpec;
}

export interface ParseNumericalRequest {
  problemText: string;
  grade?: string;
  subject?: string;
}

export interface ParseNumericalResponse {
  success: boolean;
  data: ParsedNumericalResult;
  message?: string;
}
