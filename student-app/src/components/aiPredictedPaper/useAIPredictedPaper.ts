import { useState } from "react";
import { AIPredictedPaperReport, PredictedQuestionItem } from "../../types";
import { SectionFilter, PredictedPaperTab } from "./types";

export function useAIPredictedPaper(
  report: AIPredictedPaperReport | null,
  addToast?: (msg: string, type: "success" | "error" | "info") => void
) {
  const [selectedSectionFilter, setSelectedSectionFilter] = useState<SectionFilter>("all");
  const [expandedQuestionIds, setExpandedQuestionIds] = useState<Record<string, boolean>>({});
  const [showAllSolutions, setShowAllSolutions] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<PredictedPaperTab>("questions");

  const handlePrint = () => {
    window.print();
  };

  const toggleQuestionExpand = (qId: string) => {
    setExpandedQuestionIds((prev) => ({
      ...prev,
      [qId]: !prev[qId],
    }));
  };

  const handleToggleAllSolutions = () => {
    const nextState = !showAllSolutions;
    setShowAllSolutions(nextState);
    if (report?.questions) {
      const newMap: Record<string, boolean> = {};
      report.questions.forEach((q) => {
        newMap[q.id] = nextState;
      });
      setExpandedQuestionIds(newMap);
    }
  };

  const handleCopyPaper = () => {
    if (!report) return;
    const paperText = `🎲 ${report.paperCode} - AI PREDICTED BOARD EXAMINATION PAPER 2026
Subject: ${report.subject} | Grade: ${report.grade} (${report.board}) | Total Marks: ${report.totalMarks} | Time: ${report.totalTimeMinutes} mins

GENERAL INSTRUCTIONS:
${report.generalInstructions.map((ins, i) => `${i + 1}. ${ins}`).join("\n")}

QUESTIONS & STEP-WISE SOLUTIONS:
${report.questions.map((q) => {
  return `\n[Q${q.questionNumber}] (${q.section}) [${q.marks} Mark${q.marks > 1 ? "s" : ""}] - Chapter: ${q.chapter} (Confidence: ${q.predictionConfidence}% | PYQ: ${q.pyqReferenceYears.join(", ")})
${q.questionText}
${q.options ? q.options.join("\n") : ""}
${q.hasInternalChoice ? `\n[OR]\n${q.orAlternativeQuestionText}` : ""}
Official Solution / Marking Scheme:
${q.officialMarkingScheme.stepWiseMarks.map((s) => `• ${s.step} [${s.marksAwarded}M]`).join("\n")}
Final Answer: ${q.officialMarkingScheme.finalAnswer}
Trap / Warning: ${q.officialMarkingScheme.commonMistakesWarning}`;
}).join("\n\n------------------------------\n")}`;

    navigator.clipboard.writeText(paperText);
    setCopied(true);
    if (addToast) addToast("Predicted Question Paper & Marking Scheme copied!", "success");
    setTimeout(() => setCopied(false), 2500);
  };

  const filteredQuestions: PredictedQuestionItem[] = (report?.questions || []).filter((q) => {
    if (selectedSectionFilter === "all") return true;
    return q.section === selectedSectionFilter;
  });

  return {
    selectedSectionFilter,
    setSelectedSectionFilter,
    expandedQuestionIds,
    showAllSolutions,
    copied,
    activeTab,
    setActiveTab,
    handlePrint,
    toggleQuestionExpand,
    handleToggleAllSolutions,
    handleCopyPaper,
    filteredQuestions,
  };
}
