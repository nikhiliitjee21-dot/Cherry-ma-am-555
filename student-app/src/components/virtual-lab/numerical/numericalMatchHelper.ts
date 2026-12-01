/**
 * numericalMatchHelper.ts
 * Checks whether the currently active experiment or simulation in STEM Lab
 * corresponds to the solved physics numerical problem.
 * Strict < 50 LOC, 100% modular.
 */
import { LabExperiment, AISimulationSpec } from "../labTypes";
import { ParsedNumericalResult } from "../../../types/numericalParserTypes";

export function isNumericalResultMatching(
  result: ParsedNumericalResult | null,
  activeTab: "ready" | "custom_ai",
  activeAISim: AISimulationSpec | null,
  selectedExp: LabExperiment | null
): boolean {
  if (!result) return false;

  if (activeTab === "custom_ai") {
    if (!activeAISim) return false;
    return (
      activeAISim.id === result.autoTunedSimSpec?.id ||
      activeAISim.id === result.matchedSimulationId ||
      activeAISim.title === result.autoTunedSimSpec?.title ||
      activeAISim.title === result.detectedScenario
    );
  }

  // activeTab === "ready"
  if (!selectedExp) return false;
  return (
    selectedExp.id === result.autoTunedSimSpec?.id ||
    selectedExp.id === result.matchedSimulationId ||
    Boolean(
      selectedExp.isCustomAISim &&
        (selectedExp.aiSimSpec?.id === result.autoTunedSimSpec?.id ||
          selectedExp.aiSimSpec?.numericalResult?.detectedScenario === result.detectedScenario)
    )
  );
}
