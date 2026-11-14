/**
 * usePrerequisiteDiagnosis.ts
 * Custom hook managing diagnostic calculation, dynamic status assignment,
 * multi-subject filtering, and modal selections for Prerequisite Knowledge Graph.
 */
import { useState, useMemo } from "react";
import { PREREQUISITE_CHAINS_DATABASE } from "./data/prerequisiteChainsData";
import { DiagnosedChain, PrerequisiteNode } from "./prerequisiteTypes";

interface UsePrerequisiteDiagnosisParams {
  pastSessions?: any[];
  quizAttempts?: any[];
  snapshots?: any[];
}

export function usePrerequisiteDiagnosis({
  pastSessions = [],
  quizAttempts = [],
  snapshots = []
}: UsePrerequisiteDiagnosisParams) {
  const [selectedSubject, setSelectedSubject] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("" );
  const [selectedChainId, setSelectedChainId] = useState<string>("chain-calc-chain-rule");
  const [activeDiagnosticModalNode, setActiveDiagnosticModalNode] = useState<PrerequisiteNode | null>(null);

  // Compute live deterministic diagnostic status for each node in the dependency chains
  const diagnosedChains: DiagnosedChain[] = useMemo(() => {
    // 1. Build a structured concept telemetry dictionary from real 7-layer quiz question history
    const conceptTelemetry: Record<
      string,
      {
        total: number;
        correct: number;
        conceptGaps: number;
        sillyMistakes: number;
        traps: string[];
      }
    > = {};

    let totalQuestionsCount = 0;
    const hasRealQuizData = Array.isArray(quizAttempts) && quizAttempts.some((a) => Array.isArray(a.history) && a.history.length > 0);

    quizAttempts.forEach((q) => {
      // Top-level topic fallback
      const topTopic = (q.topic || q.docName || "").toLowerCase().trim();
      const score = typeof q.percentage === "number" ? q.percentage : (q.score / (q.totalQuestions || 1)) * 100;

      if (topTopic && !conceptTelemetry[topTopic]) {
        conceptTelemetry[topTopic] = {
          total: q.totalQuestions || 1,
          correct: Math.round(((q.totalQuestions || 1) * score) / 100),
          conceptGaps: score < 60 ? 1 : 0,
          sillyMistakes: score >= 60 && score < 75 ? 1 : 0,
          traps: q.mistakeType ? [q.mistakeType] : [],
        };
      }

      // 7-Layer Question History Deep Extraction
      if (Array.isArray(q.history)) {
        q.history.forEach((h: any) => {
          totalQuestionsCount++;
          const cName = (h.conceptTested || h.theoryTested || "").toLowerCase().trim();
          if (!cName) return;

          if (!conceptTelemetry[cName]) {
            conceptTelemetry[cName] = {
              total: 0,
              correct: 0,
              conceptGaps: 0,
              sillyMistakes: 0,
              traps: [],
            };
          }

          conceptTelemetry[cName].total += 1;
          if (h.isCorrect) {
            conceptTelemetry[cName].correct += 1;
          } else {
            if (h.quadrant === "concept_gap" || h.quadrant === "roadblock") {
              conceptTelemetry[cName].conceptGaps += 1;
            } else {
              conceptTelemetry[cName].sillyMistakes += 1;
            }
          }

          if (h.trapTag && !conceptTelemetry[cName].traps.includes(h.trapTag)) {
            conceptTelemetry[cName].traps.push(h.trapTag);
          }
        });
      }
    });

    pastSessions.forEach((s) => {
      const topic = (s.topic || s.conceptTested || "").toLowerCase().trim();
      if (topic && !conceptTelemetry[topic]) {
        conceptTelemetry[topic] = {
          total: 1,
          correct: 1,
          conceptGaps: 0,
          sillyMistakes: 0,
          traps: [],
        };
      }
    });

    return PREREQUISITE_CHAINS_DATABASE.map((chain) => {
      let brokenFoundationsCount = 0;
      let shakyBridgesCount = 0;
      let solidAnchorsCount = 0;
      let chainQuestionsTested = 0;

      const diagnosedNodes = chain.nodes.map((node) => {
        const titleLower = node.title.toLowerCase();
        const descLower = node.description.toLowerCase();
        const trapLower = node.commonTrap.toLowerCase();

        // Find best telemetry match across concept names and traps
        let matchingTel: {
          total: number;
          correct: number;
          conceptGaps: number;
          sillyMistakes: number;
          traps: string[];
        } | null = null;

        for (const [key, val] of Object.entries(conceptTelemetry)) {
          if (
            titleLower.includes(key) ||
            key.includes(titleLower) ||
            descLower.includes(key) ||
            trapLower.includes(key)
          ) {
            matchingTel = val;
            break;
          }
        }

        let status: "solid" | "shaky" | "broken" = "shaky";
        let accuracyPercent: number | undefined;
        let questionsTestedCount: number | undefined;
        let detectedTraps: string[] | undefined;

        if (matchingTel && matchingTel.total > 0) {
          questionsTestedCount = matchingTel.total;
          chainQuestionsTested += matchingTel.total;
          accuracyPercent = Math.round((matchingTel.correct / matchingTel.total) * 100);
          detectedTraps = matchingTel.traps;

          if (matchingTel.conceptGaps > 0 || accuracyPercent < 60) {
            status = "broken";
            brokenFoundationsCount++;
          } else if (accuracyPercent >= 80) {
            status = "solid";
            solidAnchorsCount++;
          } else {
            status = "shaky";
            shakyBridgesCount++;
          }
        } else {
          // If no specific telemetry for this node, deduce status from chain target if available
          const targetKey = chain.targetConcept.toLowerCase();
          const targetTel = Object.entries(conceptTelemetry).find(
            ([k]) => targetKey.includes(k) || k.includes(targetKey)
          )?.[1];

          if (targetTel && (targetTel.conceptGaps > 0 || targetTel.correct / targetTel.total < 0.6)) {
            // Target is failing due to broken foundation or shaky bridge
            if (node.type === "root_foundation") {
              status = "broken";
              brokenFoundationsCount++;
            } else {
              status = "shaky";
              shakyBridgesCount++;
            }
          } else if (targetTel && targetTel.correct / targetTel.total >= 0.8) {
            status = "solid";
            solidAnchorsCount++;
          } else {
            // Clean deterministic default (bridge concepts are shaky until verified)
            if (node.type === "root_foundation") {
              status = "solid";
              solidAnchorsCount++;
            } else {
              status = "shaky";
              shakyBridgesCount++;
            }
          }
        }

        return {
          ...node,
          diagnosedStatus: status,
          accuracyPercent,
          questionsTestedCount,
          detectedTraps,
          isRealTelemetry: Boolean(matchingTel),
        };
      });

      const hasBrokenLink = diagnosedNodes.some((n) => n.diagnosedStatus === "broken");
      const rootCauseNode = diagnosedNodes.find((n) => n.diagnosedStatus === "broken") || diagnosedNodes[0];

      return {
        ...chain,
        nodes: diagnosedNodes,
        hasBrokenLink,
        rootCauseNode,
        brokenFoundationsCount,
        shakyBridgesCount,
        solidAnchorsCount,
        isRealTelemetry: hasRealQuizData,
        totalQuestionsTested: chainQuestionsTested,
      };
    });
  }, [pastSessions, quizAttempts, snapshots]);

  // Filtered Chains
  const filteredChains = useMemo(() => {
    return diagnosedChains.filter((chain) => {
      if (selectedSubject !== "all" && chain.subject.toLowerCase() !== selectedSubject.toLowerCase()) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTarget = chain.targetConcept.toLowerCase().includes(q) || chain.chapterName.toLowerCase().includes(q);
        const matchesNode = chain.nodes.some((n) => n.title.toLowerCase().includes(q) || n.commonTrap.toLowerCase().includes(q));
        if (!matchesTarget && !matchesNode) return false;
      }
      return true;
    });
  }, [diagnosedChains, selectedSubject, searchQuery]);

  // Active Selected Chain
  const activeChain = useMemo(() => {
    return diagnosedChains.find((c) => c.id === selectedChainId) || filteredChains[0] || diagnosedChains[0];
  }, [diagnosedChains, selectedChainId, filteredChains]);

  const totalBrokenLinks = useMemo(
    () => diagnosedChains.reduce((acc, c) => acc + c.brokenFoundationsCount, 0),
    [diagnosedChains]
  );
  const totalShakyBridges = useMemo(
    () => diagnosedChains.reduce((acc, c) => acc + c.shakyBridgesCount, 0),
    [diagnosedChains]
  );
  const totalSolidRoots = useMemo(
    () => diagnosedChains.reduce((acc, c) => acc + c.solidAnchorsCount, 0),
    [diagnosedChains]
  );
  const isRealTelemetry = useMemo(
    () => diagnosedChains.some((c) => c.isRealTelemetry),
    [diagnosedChains]
  );
  const totalQuestionsTested = useMemo(
    () => diagnosedChains.reduce((acc, c) => acc + (c.totalQuestionsTested || 0), 0),
    [diagnosedChains]
  );

  return {
    selectedSubject,
    setSelectedSubject,
    searchQuery,
    setSearchQuery,
    selectedChainId,
    setSelectedChainId,
    activeDiagnosticModalNode,
    setActiveDiagnosticModalNode,
    diagnosedChains,
    filteredChains,
    activeChain,
    totalBrokenLinks,
    totalShakyBridges,
    totalSolidRoots,
    isRealTelemetry,
    totalQuestionsTested,
  };
}
