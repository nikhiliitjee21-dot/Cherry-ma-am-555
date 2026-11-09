/**
 * useNumericalSolverState.ts
 * Dedicated custom hook for AI Physics Numerical Problem-to-Simulation workflow.
 * Supports zero-latency instant launch for Popular Templates and AI API parsing for custom text.
 * Strict < 120 LOC.
 */
import { useState } from "react";
import { ParsedNumericalResult } from "../../../types/numericalParserTypes";
import { parsePhysicsProblemAPI } from "../../../services/numericalParserClient";
import { AISimulationSpec } from "../labTypes";
import { PopularNumericalTemplate, POPULAR_NUMERICAL_TEMPLATES } from "./popularTemplatesData";
import { buildInstantTemplateResult } from "./templateQuickLauncher";

interface UseNumericalSolverOptions {
  onLoadSimSpec: (spec: AISimulationSpec, initialParams: Record<string, number>) => void;
  studentGrade?: string;
  studentSubject?: string;
}

export function useNumericalSolverState({
  onLoadSimSpec,
  studentGrade = "Class 11",
  studentSubject = "Physics",
}: UseNumericalSolverOptions) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSolving, setIsSolving] = useState(false);
  const [problemInput, setProblemInput] = useState("");
  const [parsedResult, setParsedResult] = useState<ParsedNumericalResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSolutionOpen, setIsSolutionOpen] = useState(false);

  const handleOpenModal = () => {
    setErrorMsg(null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setErrorMsg(null);
  };

  const handleSolve = async (
    textToSolve?: string,
    templateOverride?: PopularNumericalTemplate
  ) => {
    const text = (textToSolve || problemInput).trim();
    if (!text) {
      setErrorMsg("Please enter or select a physics numerical problem.");
      return;
    }

    // Check for matched popular template for zero-latency launch
    const matchedTemplate =
      templateOverride ||
      POPULAR_NUMERICAL_TEMPLATES.find((t) => t.problemText === text || t.id === text);

    if (matchedTemplate) {
      const instantResult = buildInstantTemplateResult(matchedTemplate);
      // Persist derivation data with spec for Ready section storage
      instantResult.autoTunedSimSpec.numericalResult = instantResult;

      setParsedResult(instantResult);
      setIsModalOpen(false);
      setIsSolutionOpen(true);

      const initialParams: Record<string, number> = {};
      instantResult.autoTunedSimSpec.parameters.forEach((p) => {
        initialParams[p.key] = p.defaultValue;
      });
      onLoadSimSpec(instantResult.autoTunedSimSpec, initialParams);
      return;
    }

    setIsSolving(true);
    setErrorMsg(null);

    try {
      const result = await parsePhysicsProblemAPI({
        problemText: text,
        grade: studentGrade,
        subject: studentSubject,
      });

      // Persist derivation data with spec for Ready section storage
      result.autoTunedSimSpec.numericalResult = result;

      setParsedResult(result);
      setIsModalOpen(false);
      setIsSolutionOpen(true);

      const initialParams: Record<string, number> = {};
      result.autoTunedSimSpec.parameters.forEach((p) => {
        initialParams[p.key] = p.defaultValue;
      });

      onLoadSimSpec(result.autoTunedSimSpec, initialParams);
    } catch (err: any) {
      console.error("[Numerical Solver] Failed:", err);
      setErrorMsg(err.message || "Failed to parse numerical problem. Please try again.");
    } finally {
      setIsSolving(false);
    }
  };

  const handleDismissSolution = () => {
    setIsSolutionOpen(false);
    setParsedResult(null);
  };

  const restoreNumericalResult = (result: ParsedNumericalResult) => {
    setParsedResult(result);
    setIsSolutionOpen(true);
  };

  return {
    isModalOpen,
    isSolving,
    problemInput,
    setProblemInput,
    parsedResult,
    setParsedResult,
    errorMsg,
    isSolutionOpen,
    setIsSolutionOpen,
    handleOpenModal,
    handleCloseModal,
    handleSolve,
    handleDismissSolution,
    restoreNumericalResult,
  };
}
