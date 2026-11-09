import { PYQWeightageHeatmapReport } from "../../types";

export type TierFilterType = "all" | "tier1" | "tier2" | "tier3";

export type SectionWiseDistribution = PYQWeightageHeatmapReport["sectionWiseDistribution"];
export type SmartExamDayTimeStrategy = NonNullable<PYQWeightageHeatmapReport["smartExamDayTimeStrategy"]>;

export interface PYQWeightageHeatmapModalProps {
  isOpen: boolean;
  onClose: () => void;
  report: PYQWeightageHeatmapReport | null;
  isLoading: boolean;
  onRefreshOrReanalyze?: () => void;
  studentName?: string;
  addToast?: (msg: string, type: "success" | "error" | "info") => void;
}
