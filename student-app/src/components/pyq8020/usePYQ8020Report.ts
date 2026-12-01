import React, { useState, useMemo, useEffect } from "react";
import { PYQ8020AnalysisReport, PYQRepeatTopic } from "../../types";
import { PYQ8020FilterType } from "./types";

export function usePYQ8020Report(
  report: PYQ8020AnalysisReport | null,
  addToast?: (msg: string, type: "success" | "error" | "info") => void
) {
  const [mainTab, setMainTab] = useState<"topics" | "roi_ranking" | "skip_list" | "checklist">("topics");
  const [activeFilter, setActiveFilter] = useState<PYQ8020FilterType>("all");
  const [expandedTopicId, setExpandedTopicId] = useState<string | null>(null);
  
  const [copied, setCopied] = useState(false);

  // Storage keys based on subject and grade
  const storageKeyTopics = useMemo(() => {
    const s = (report?.subject || "math").toLowerCase().replace(/\s+/g, "_");
    const g = (report?.grade || "10").toLowerCase().replace(/\s+/g, "_");
    return `pyq_topics_mastered_${s}_${g}`;
  }, [report?.subject, report?.grade]);

  const storageKeyChecklist = useMemo(() => {
    const s = (report?.subject || "math").toLowerCase().replace(/\s+/g, "_");
    const g = (report?.grade || "10").toLowerCase().replace(/\s+/g, "_");
    return `pyq_checklist_mastered_${s}_${g}`;
  }, [report?.subject, report?.grade]);

  // Initialize from localStorage if available
  const [masteredTopicIds, setMasteredTopicIds] = useState<Set<string>>(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem(storageKeyTopics);
        if (saved) return new Set(JSON.parse(saved));
      } catch {
        // ignore parse error
      }
    }
    return new Set();
  });

  const [actionableMasteredIds, setActionableMasteredIds] = useState<Set<string>>(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem(storageKeyChecklist);
        if (saved) return new Set(JSON.parse(saved));
      } catch {
        // ignore parse error
      }
    }
    return new Set();
  });

  // Sync state if report subject changes
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const savedTopics = localStorage.getItem(storageKeyTopics);
      if (savedTopics) setMasteredTopicIds(new Set(JSON.parse(savedTopics)));
      else setMasteredTopicIds(new Set());

      const savedChecklist = localStorage.getItem(storageKeyChecklist);
      if (savedChecklist) setActionableMasteredIds(new Set(JSON.parse(savedChecklist)));
      else setActionableMasteredIds(new Set());
    } catch {
      // ignore
    }
  }, [storageKeyTopics, storageKeyChecklist]);

  // Persist masteredTopicIds to localStorage
  const toggleMastered = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setMasteredTopicIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
        if (addToast) addToast("Topic marked as Mastered! Keep up the momentum 🚀", "success");
      }
      try {
        localStorage.setItem(storageKeyTopics, JSON.stringify(Array.from(next)));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  // Persist actionableMasteredIds to localStorage
  const toggleActionableMastered = (id: string) => {
    setActionableMasteredIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
        if (addToast) addToast("Question archetype marked as Mastered! 🎯", "success");
      }
      try {
        localStorage.setItem(storageKeyChecklist, JSON.stringify(Array.from(next)));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const toggleExpand = (id: string) => {
    setExpandedTopicId(prev => (prev === id ? null : id));
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCopySummary = () => {
    if (!report) return;
    const allTopicsList = [
      ...(report.guaranteedTopics || []),
      ...(report.highYieldTopics || []),
      ...(report.moderateYieldTopics || [])
    ];

    let text = `# 🎯 10-YEAR PYQ 80/20 STRATEGIC REPORT\n`;
    text += `**Subject:** ${report.subject} (${report.grade} - ${report.board})\n`;
    text += `**Analysis Horizon:** ${report.yearsSpan} (10-Year Board Papers Analyzed)\n`;
    text += `**Estimated Score Coverage:** ${report.estimatedScoreCoveragePercentage}%\n\n`;

    // 1. Golden 20%
    text += `## 1. The Golden 20% Topics (Guaranteed & High-Yield)\n`;
    text += `Mastering these topics alone secures ~${report.estimatedScoreCoveragePercentage}% of exam marks with minimum effort.\n\n`;
    allTopicsList.forEach((t, i) => {
      const status = t.id && masteredTopicIds.has(t.id) ? "✅ Mastered" : "⏳ Pending";
      const priorityLabel = (t.priorityTier || t.yieldTier || "high").toUpperCase();
      text += `${i + 1}. [${t.recurrenceFrequency || "Frequent"}] **${t.topicName}** (${t.chapterName})\n`;
      text += `   - Typical Marks: ${t.marksWeightage || "3-5M"} | Priority: ${priorityLabel} | Status: ${status}\n`;
      if (t.whyHighYield || t.examinerNotes) {
        text += `   - Key Insight: ${t.whyHighYield || t.examinerNotes}\n`;
      }
      if (t.masterFormulaOrTheoremLatex || t.formulaOrMethodSummary) {
        text += `   - Core Formula: \`${t.masterFormulaOrTheoremLatex || t.formulaOrMethodSummary}\`\n`;
      }
    });
    text += `\n`;

    // 2. Chapter ROI Ranking
    if (report.chapterRoiRanking && report.chapterRoiRanking.length > 0) {
      text += `## 2. Chapter-wise Priority ROI Ranking\n`;
      text += `Sorted from Highest Return-on-Investment (easy concepts, high marks) to Lowest ROI:\n\n`;
      report.chapterRoiRanking.forEach((c, idx) => {
        const roiFormatted = c.roiTier.replace("_", " ").toUpperCase();
        text += `• **[Rank #${idx + 1} - ${roiFormatted}] ${c.chapterName}**\n`;
        text += `  - Typical Weightage: ~${c.marksPotential} marks | Effort Required: ${c.effortLevel}\n`;
        text += `  - Strategy: ${c.reasoning}\n`;
      });
      text += `\n`;
    }

    // 3. Skip or Do Later List
    if (report.skipOrDoLaterList && report.skipOrDoLaterList.length > 0) {
      text += `## 3. The 'Skip or Do Later' List (Time-Sinks to Defer)\n`;
      text += `These low-frequency or high-effort topics should only be tackled after mastering the Golden 20%:\n\n`;
      report.skipOrDoLaterList.forEach((item, i) => {
        text += `${i + 1}. **${item.topicName}** (${item.chapterName})\n`;
        text += `   - Why Defer: ${item.reasonToDefer}\n`;
        text += `   - High-Yield Alternative to Master First: ${item.alternativePriority}\n`;
      });
      text += `\n`;
    }

    // 4. Actionable Question Checklist
    if (report.actionableQuestionChecklist && report.actionableQuestionChecklist.length > 0) {
      text += `## 4. Actionable Blueprint Question Checklist\n`;
      text += `Exact recurring question archetypes to master first:\n\n`;
      report.actionableQuestionChecklist.forEach((q) => {
        const done = actionableMasteredIds.has(q.id) ? "[x]" : "[ ]";
        text += `- ${done} **${q.questionType}** (${q.chapterName} - ${q.marksCategory})\n`;
        text += `  - Frequency & Trigger: ${q.frequencyNote}\n`;
      });
      text += `\n`;
    }

    text += `---\n*Generated by Cherry AI Classroom - 10-Year PYQ Strategic Intelligence System*`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    if (addToast) addToast("Complete 4-Pillar 80/20 Blueprint copied in Markdown format!", "success");
    setTimeout(() => setCopied(false), 2500);
  };

  const allTopics: PYQRepeatTopic[] = useMemo(() => {
    if (!report) return [];
    return [
      ...(report.guaranteedTopics || []),
      ...(report.highYieldTopics || []),
      ...(report.moderateYieldTopics || [])
    ];
  }, [report]);

  const filteredTopics = useMemo(() => {
    return allTopics.filter(t => {
      if (activeFilter === "all") return true;
      return t.priorityTier === activeFilter;
    });
  }, [allTopics, activeFilter]);

  const guaranteedCount = report?.guaranteedTopics?.length || 0;
  const highCount = report?.highYieldTopics?.length || 0;
  const moderateCount = report?.moderateYieldTopics?.length || 0;
  const masteredCount = allTopics.filter(t => masteredTopicIds.has(t.id)).length;
  const progressPercent = allTopics.length > 0 ? Math.round((masteredCount / allTopics.length) * 100) : 0;

  return {
    mainTab,
    setMainTab,
    activeFilter,
    setActiveFilter,
    expandedTopicId,
    toggleExpand,
    masteredTopicIds,
    toggleMastered,
    actionableMasteredIds,
    toggleActionableMastered,
    copied,
    handlePrint,
    handleCopySummary,
    allTopics,
    filteredTopics,
    guaranteedCount,
    highCount,
    moderateCount,
    masteredCount,
    progressPercent,
  };
}
