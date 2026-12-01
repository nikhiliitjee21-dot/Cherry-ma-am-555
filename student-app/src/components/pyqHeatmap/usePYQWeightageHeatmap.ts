import { useState, useMemo } from "react";
import { PYQWeightageHeatmapReport, ChapterWeightageBreakdown } from "../../types";
import { TierFilterType } from "./types";

export function usePYQWeightageHeatmap(
  report: PYQWeightageHeatmapReport | null,
  studentName: string = "Student",
  addToast?: (msg: string, type: "success" | "error" | "info") => void
) {
  const [selectedTierFilter, setSelectedTierFilter] = useState<TierFilterType>("all");
  const [expandedChapterId, setExpandedChapterId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [selectedUnitFilter, setSelectedUnitFilter] = useState<string>("all");

  const handlePrint = () => {
    window.print();
  };

  const handleCopySummary = () => {
    if (!report) return;
    const tier1Chaps = report.chapterBreakdowns.filter(c => c.weightageTier === "tier1_critical");
    const summaryText = `🗺️ ${report.subject} (${report.grade} ${report.board}) Marking Weightage Heatmap (10-Yr PYQ Analysis)
Generated for: ${studentName} | Total Exam Marks: ${report.totalExamMarks}

📊 Executive Blueprint:
${report.executiveHeatmapSummary}

🔥 Tier 1 Critical Chapters (Max Scoring Priority):
${tier1Chaps.map(c => `- ${c.chapterName} (~${c.totalAvgMarks} Marks / ${c.marksPercentage}%): ${c.topScoringSubTopics.join(", ")}`).join("\n")}

⏱️ 3-Hour Smart Exam Time Allocation:
- Section A (1-Mark MCQs): ${report.sectionWiseDistribution.sectionA_1Mark.targetTimeMinutes} mins
- Section B (2-Mark VSA): ${report.sectionWiseDistribution.sectionB_2Mark.targetTimeMinutes} mins
- Section C (3-Mark SA): ${report.sectionWiseDistribution.sectionC_3Mark.targetTimeMinutes} mins
- Section D (5-Mark LA): ${report.sectionWiseDistribution.sectionD_5Mark.targetTimeMinutes} mins
- Section E (Case Studies): ${report.sectionWiseDistribution.sectionE_4Mark_CaseStudy.targetTimeMinutes} mins
- 🛡️ Buffer Reserve: ${report.smartExamDayTimeStrategy.bufferReserveMins} mins`;

    navigator.clipboard.writeText(summaryText);
    setCopied(true);
    if (addToast) addToast("Marking Blueprint Summary copied to clipboard!", "success");
    setTimeout(() => setCopied(false), 2500);
  };

  const filteredChapters: ChapterWeightageBreakdown[] = useMemo(() => {
    return (report?.chapterBreakdowns || []).filter(ch => {
      if (selectedTierFilter === "tier1" && ch.weightageTier !== "tier1_critical") return false;
      if (selectedTierFilter === "tier2" && ch.weightageTier !== "tier2_important") return false;
      if (selectedTierFilter === "tier3" && ch.weightageTier !== "tier3_foundational") return false;
      if (selectedUnitFilter !== "all" && ch.unitName !== selectedUnitFilter) return false;
      return true;
    });
  }, [report?.chapterBreakdowns, selectedTierFilter, selectedUnitFilter]);

  const availableUnits: string[] = useMemo(() => {
    return Array.from(new Set((report?.chapterBreakdowns || []).map(c => c.unitName).filter(Boolean)));
  }, [report?.chapterBreakdowns]);

  const toggleExpandChapter = (id: string) => {
    setExpandedChapterId(prev => (prev === id ? null : id));
  };

  return {
    selectedTierFilter,
    setSelectedTierFilter,
    expandedChapterId,
    toggleExpandChapter,
    copied,
    selectedUnitFilter,
    setSelectedUnitFilter,
    handlePrint,
    handleCopySummary,
    filteredChapters,
    availableUnits,
  };
}
