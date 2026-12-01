import { useState, useMemo, useEffect, useCallback } from "react";
import { ExaminerMutationReport } from "../../types/examinerMutationTypes";
import { ExaminerRadarTab, ExaminerMasteryFilter } from "./types";

const MASTERED_STORAGE_KEY = "pyq_examiner_radar_mastered_ids";

export const useExaminerRadar = (
  report: ExaminerMutationReport | null,
  addToast?: (msg: string, type?: "success" | "error" | "info") => void
) => {
  const [activeTab, setActiveTab] = useState<ExaminerRadarTab>("mutations");
  const [masteryFilter, setMasteryFilter] = useState<ExaminerMasteryFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const [masteredIds, setMasteredIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem(MASTERED_STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(MASTERED_STORAGE_KEY, JSON.stringify(masteredIds));
    } catch {
      // ignore
    }
  }, [masteredIds]);

  const toggleMastered = useCallback((id: string) => {
    setMasteredIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const handleResetMastery = useCallback(() => {
    setMasteredIds([]);
    if (addToast) {
      addToast("Mastery progress reset to 0%", "info");
    }
  }, [addToast]);

  const q = searchQuery.toLowerCase().trim();

  // Filtered Mutations
  const filteredMutations = useMemo(() => {
    if (!report?.topConceptMutations) return [];
    if (!q) return report.topConceptMutations;
    return report.topConceptMutations.filter(
      (m) =>
        m.conceptName.toLowerCase().includes(q) ||
        m.chapterName.toLowerCase().includes(q) ||
        m.mutationMechanism.toLowerCase().includes(q) ||
        m.defenseStrategy.toLowerCase().includes(q) ||
        m.latestMutationFormat.sampleQuestion.toLowerCase().includes(q)
    );
  }, [report?.topConceptMutations, q]);

  // Filtered Twists
  const filteredTwists = useMemo(() => {
    if (!report?.topTwistPatterns) return [];
    if (!q) return report.topTwistPatterns;
    return report.topTwistPatterns.filter(
      (t) =>
        t.patternName.toLowerCase().includes(q) ||
        t.categoryTag.toLowerCase().includes(q) ||
        t.howExaminerTwistsNCERT.toLowerCase().includes(q) ||
        t.neutralizationCheatCode.toLowerCase().includes(q) ||
        t.classicExampleSnippet.toLowerCase().includes(q)
    );
  }, [report?.topTwistPatterns, q]);

  // Total Next Gen Questions Count
  const totalNextGenCount = report?.nextGenExpectedQuestions.length || 0;
  const masteredCount = useMemo(() => {
    if (!report?.nextGenExpectedQuestions) return 0;
    return report.nextGenExpectedQuestions.filter((q) => masteredIds.includes(q.id)).length;
  }, [report?.nextGenExpectedQuestions, masteredIds]);
  const pendingCount = Math.max(0, totalNextGenCount - masteredCount);
  const masteryPercentage = totalNextGenCount > 0 ? Math.round((masteredCount / totalNextGenCount) * 100) : 0;

  // Filtered Next-Gen Questions
  const filteredNextGen = useMemo(() => {
    if (!report?.nextGenExpectedQuestions) return [];
    let list = report.nextGenExpectedQuestions;

    // Filter by mastery status
    if (masteryFilter === "mastered") {
      list = list.filter((nq) => masteredIds.includes(nq.id));
    } else if (masteryFilter === "pending") {
      list = list.filter((nq) => !masteredIds.includes(nq.id));
    }

    // Filter by search query
    if (!q) return list;
    return list.filter(
      (nq) =>
        nq.title.toLowerCase().includes(q) ||
        nq.chapterName.toLowerCase().includes(q) ||
        nq.questionText.toLowerCase().includes(q) ||
        nq.twistPatternApplied.toLowerCase().includes(q) ||
        nq.category.toLowerCase().includes(q)
    );
  }, [report?.nextGenExpectedQuestions, masteryFilter, masteredIds, q]);

  // Copy comprehensive markdown
  const handleCopyAllRadarNotes = useCallback(() => {
    if (!report) return;

    let md = `# 🎯 Examiner's Evolution & Mutation Radar (2015 - 2026+)\n`;
    md += `**Subject**: ${report.subject} (${report.grade}) | **Board**: ${report.board}\n\n`;
    md += `## 💡 Executive Paper-Setter Insight\n> ${report.executivePaperSetterInsight}\n\n`;

    md += `---\n\n## 🔄 Part 1: Top 5 Concept Mutations (10-Year Evolution)\n\n`;
    report.topConceptMutations.forEach((m, idx) => {
      md += `### ${idx + 1}. ${m.conceptName} [${m.chapterName}] - Recurrence: ${m.recurrenceScore}\n`;
      md += `- **${m.pastEraFormat.years} (${m.pastEraFormat.styleTitle})**: "${m.pastEraFormat.sampleQuestion}"\n`;
      md += `- **${m.recentEraFormat.years} (${m.recentEraFormat.styleTitle})**: "${m.recentEraFormat.sampleQuestion}"\n`;
      md += `- **${m.latestMutationFormat.years} (${m.latestMutationFormat.styleTitle})**: "${m.latestMutationFormat.sampleQuestion}"\n`;
      md += `- ⚡ **Mutation Mechanism**: ${m.mutationMechanism}\n`;
      md += `- 🛡️ **Defense Strategy**: ${m.defenseStrategy}\n\n`;
    });

    md += `---\n\n## 🌪️ Part 2: Top 5 Examiner Twist Patterns\n\n`;
    report.topTwistPatterns.forEach((t) => {
      md += `### Twist ${t.twistNumber}: ${t.patternName} [${t.categoryTag}]\n`;
      md += `- **Frequency**: ${t.frequencyInRecentBoards}\n`;
      md += `- **How NCERT is Twisted**: ${t.howExaminerTwistsNCERT}\n`;
      md += `- **Exam Snippet**: "${t.classicExampleSnippet}"\n`;
      md += `- 🔑 **Neutralization Cheat Code**: ${t.neutralizationCheatCode}\n\n`;
    });

    md += `---\n\n## 🔮 Part 3: 10 Next-Gen Expected Questions & Step-by-Step Solutions\n\n`;
    report.nextGenExpectedQuestions.forEach((nq) => {
      md += `### Q${nq.questionNumber}: ${nq.title} [${nq.chapterName} - ${nq.marks}]\n`;
      md += `**Twist Applied**: ${nq.twistPatternApplied}\n\n`;
      md += `**Question Statement**:\n${nq.questionText}\n\n`;
      md += `> ⚠️ **Examiner Trap Warning**: ${nq.examinerTrapWarning}\n\n`;
      md += `**Model Solution**:\n`;
      nq.solutionSteps.forEach((s) => {
        md += `- **Step ${s.stepNumber} (${s.stepTitle})**: ${s.stepDetail}\n`;
        if (s.mathExpression) {
          md += `  \`${s.mathExpression}\`\n`;
        }
      });
      md += `\n**Final Answer**: ${nq.finalAnswer}\n\n`;
    });

    navigator.clipboard.writeText(md).then(() => {
      setCopied(true);
      if (addToast) {
        addToast("Complete Mutation Radar copied to clipboard!", "success");
      }
      setTimeout(() => setCopied(false), 2500);
    });
  }, [report, addToast]);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  return {
    activeTab,
    setActiveTab,
    masteryFilter,
    setMasteryFilter,
    searchQuery,
    setSearchQuery,
    copied,
    masteredIds,
    toggleMastered,
    handleResetMastery,
    masteredCount,
    pendingCount,
    totalNextGenCount,
    masteryPercentage,
    filteredMutations,
    filteredTwists,
    filteredNextGen,
    handleCopyAllRadarNotes,
    handlePrint,
  };
};
