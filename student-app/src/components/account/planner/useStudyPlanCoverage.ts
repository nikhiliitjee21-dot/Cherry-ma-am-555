/**
 * useStudyPlanCoverage.ts
 * Core analytical hook for 4-Bucket Syllabus Coverage & Dual-Engine Study Planning.
 * Combines Curriculum syllabus topics with 7-Layer Solo Quiz telemetry,
 * Ebbinghaus decay signals, and student-customized schedule items.
 */
import { useState, useMemo, useEffect, useCallback } from "react";
import { CURRICULUM_DATABASE } from "../../curriculum/curriculumData";
import {
  PlannerCoverageStatus,
  PlannerCoverageTopic,
  PlannerCoverageSummary,
  ChapterCoverageItem,
  StudentCustomTask,
  AiPlanRecommendation,
  PlannerGoalType,
} from "./plannerCoverageTypes";
import {
  loadStudentCustomTasks,
  saveStudentCustomTasks,
  STUDY_PLAN_CUSTOM_TASKS_EVENT,
} from "./plannerUtils";
import {
  subscribeToQuizRemedialAdded,
  subscribeToQuizCompletedTaskSync,
} from "../../../services/events/studyPlanQuizEventBus";

interface UseStudyPlanCoverageParams {
  subject: string;
  grade?: string | number;
  quizAttempts?: any[];
  pastSessions?: any[];
  snapshots?: any[];
  masteredCards?: Record<string, boolean>;
  isEnglish?: boolean;
}

export function useStudyPlanCoverage({
  subject = "Mathematics",
  grade = 10,
  quizAttempts = [],
  pastSessions = [],
  snapshots = [],
  masteredCards = {},
  isEnglish = false,
}: UseStudyPlanCoverageParams) {
  const numericGrade = typeof grade === "number" ? grade : parseInt(String(grade).replace(/\D/g, ""), 10) || 10;

  // 1. Student Custom Tasks state loaded from unified localStorage
  const [customTasks, setCustomTasks] = useState<StudentCustomTask[]>(() =>
    loadStudentCustomTasks(subject, numericGrade)
  );

  // Sync custom tasks when subject/grade changes
  useEffect(() => {
    setCustomTasks(loadStudentCustomTasks(subject, numericGrade));
  }, [subject, numericGrade]);

  // Real-time synchronization when custom/remedial tasks are modified (e.g. from Solo Quiz or modals)
  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleSync = () => {
      setCustomTasks(loadStudentCustomTasks(subject, numericGrade));
    };

    window.addEventListener(STUDY_PLAN_CUSTOM_TASKS_EVENT, handleSync);
    window.addEventListener("storage", handleSync);
    const unsubscribeRemedial = subscribeToQuizRemedialAdded(() => {
      handleSync();
    });

    const unsubscribeQuizCompleted = subscribeToQuizCompletedTaskSync((payload) => {
      if (!payload.passed) return;
      const subjNorm = subject.toLowerCase();
      const payloadSubjNorm = (payload.subject || "").toLowerCase();
      if (payloadSubjNorm && !subjNorm.includes(payloadSubjNorm) && !payloadSubjNorm.includes(subjNorm)) {
        return;
      }

      const targetTopics = [payload.topic, ...(payload.concepts || [])]
        .filter(Boolean)
        .map((t) => t.toLowerCase());

      setCustomTasks((prev) => {
        let changed = false;
        const updated = prev.map((t) => {
          if (t.isDone) return t;
          const taskTitle = (t.title || "").toLowerCase();
          const taskTopic = ((t as any).topic || "").toLowerCase();
          const taskConcept = ((t as any).concept || "").toLowerCase();

          const matches = targetTopics.some(
            (target) =>
              taskTitle.includes(target) ||
              target.includes(taskTitle) ||
              (taskTopic && (taskTopic.includes(target) || target.includes(taskTopic))) ||
              (taskConcept && (taskConcept.includes(target) || target.includes(taskConcept)))
          );

          if (matches) {
            changed = true;
            return { ...t, isDone: true, completedViaQuiz: true };
          }
          return t;
        });

        if (changed) {
          saveStudentCustomTasks(subject, numericGrade, updated);
        }
        return changed ? updated : prev;
      });
    });

    return () => {
      window.removeEventListener(STUDY_PLAN_CUSTOM_TASKS_EVENT, handleSync);
      window.removeEventListener("storage", handleSync);
      unsubscribeRemedial();
      unsubscribeQuizCompleted();
    };
  }, [subject, numericGrade]);

  // 2. Compute 4-Bucket Syllabus Coverage
  const coverageSummary: PlannerCoverageSummary = useMemo(() => {
    const subjNorm = subject.toLowerCase();
    const isMath = subjNorm.includes("math") || subjNorm.includes("गणित") || subjNorm.includes("algebra") || subjNorm.includes("geometry");
    const isScience = subjNorm.includes("sci") || subjNorm.includes("विज्ञान") || subjNorm.includes("phys") || subjNorm.includes("chem") || subjNorm.includes("bio");

    // Filter chapters matching current subject
    let relevantChapters = CURRICULUM_DATABASE.filter((ch) => {
      const chSubj = ch.subject.toLowerCase();
      if (isMath) return chSubj === "mathematics";
      if (isScience) return chSubj === "physics" || chSubj === "chemistry" || chSubj === "biology";
      return chSubj.includes(subjNorm);
    });

    if (relevantChapters.length === 0) {
      relevantChapters = CURRICULUM_DATABASE; // Fallback to all curriculum
    }

    // Ingest Solo Quiz Telemetry
    const telemetryByTopic: Record<
      string,
      {
        total: number;
        correct: number;
        traps: string[];
        lastSeenDaysAgo: number;
        hasMistake: boolean;
        samplePrompt?: string;
        sampleAnswer?: string;
        conceptName?: string;
        chapterName?: string;
        subjectName?: string;
      }
    > = {};

    let totalQuestionsAnalyzed = 0;
    const hasRealTelemetry = Array.isArray(quizAttempts) && quizAttempts.some((a) => Array.isArray(a.history) && a.history.length > 0);

    if (Array.isArray(quizAttempts)) {
      const sortedAttempts = [...quizAttempts].sort((a, b) => {
        const tA = new Date(a.createdAt || a.timestamp || a.date || 0).getTime();
        const tB = new Date(b.createdAt || b.timestamp || b.date || 0).getTime();
        return tA - tB;
      });

      sortedAttempts.forEach((attempt) => {
        let daysAgo = 1;
        if (attempt.createdAt || attempt.timestamp || attempt.date) {
          const parsed = new Date(attempt.createdAt || attempt.timestamp || attempt.date).getTime();
          if (!isNaN(parsed)) {
            daysAgo = Math.max(0, Math.floor((Date.now() - parsed) / (1000 * 60 * 60 * 24)));
          }
        }

        if (Array.isArray(attempt.history)) {
          const attemptConceptMistakes: Record<string, boolean> = {};
          const attemptConceptCorrect: Record<string, number> = {};
          const attemptConceptTotal: Record<string, number> = {};

          attempt.history.forEach((h: any) => {
            const rawConcept = (h.conceptTested || h.theoryTested || attempt.topic || attempt.chapter || "").trim();
            const topicKey = rawConcept.toLowerCase();
            if (!topicKey) return;

            attemptConceptTotal[topicKey] = (attemptConceptTotal[topicKey] || 0) + 1;
            if (h.isCorrect) {
              attemptConceptCorrect[topicKey] = (attemptConceptCorrect[topicKey] || 0) + 1;
            } else {
              attemptConceptMistakes[topicKey] = true;
            }
          });

          attempt.history.forEach((h: any) => {
            totalQuestionsAnalyzed++;
            const rawConcept = (h.conceptTested || h.theoryTested || attempt.topic || attempt.chapter || "").trim();
            const topicKey = rawConcept.toLowerCase();
            if (!topicKey) return;

            if (!telemetryByTopic[topicKey]) {
              telemetryByTopic[topicKey] = {
                total: 0,
                correct: 0,
                traps: [],
                lastSeenDaysAgo: daysAgo,
                hasMistake: false,
                samplePrompt: h.question || h.questionText,
                sampleAnswer: h.distractorFeedback || h.explanation || h.correctAnswer,
                conceptName: rawConcept,
                chapterName: attempt.chapter || attempt.topic || `${subject} Core`,
                subjectName: attempt.subject || subject,
              };
            }

            telemetryByTopic[topicKey].total += 1;
            telemetryByTopic[topicKey].lastSeenDaysAgo = daysAgo;
            if (h.isCorrect) {
              telemetryByTopic[topicKey].correct += 1;
            } else {
              telemetryByTopic[topicKey].hasMistake = true;
            }

            // Record latest attempt performance
            (telemetryByTopic[topicKey] as any).latestMistake = Boolean(attemptConceptMistakes[topicKey]);
            const tot = attemptConceptTotal[topicKey] || 1;
            const cor = attemptConceptCorrect[topicKey] || 0;
            (telemetryByTopic[topicKey] as any).recentAttemptAccuracy = Math.round((cor / tot) * 100);

            if (h.trapTag && !telemetryByTopic[topicKey].traps.includes(h.trapTag)) {
              telemetryByTopic[topicKey].traps.push(h.trapTag);
            }
          });
        }
      });
    }

    // Ingest past sessions
    const sessionsByTopic = new Set<string>();
    pastSessions.forEach((s) => {
      if (s.topic) sessionsByTopic.add(s.topic.toLowerCase().trim());
      if (s.subject) sessionsByTopic.add(s.subject.toLowerCase().trim());
    });

    const topicsByStatus: Record<PlannerCoverageStatus, PlannerCoverageTopic[]> = {
      mastered: [],
      revision_due: [],
      active_gap: [],
      untouched: [],
    };

    const chaptersMap: Record<string, ChapterCoverageItem> = {};
    const matchedTelemetryKeys = new Set<string>();

    relevantChapters.forEach((ch) => {
      const chName = ch.title;
      if (!chaptersMap[chName]) {
        chaptersMap[chName] = {
          chapter: chName,
          subject: ch.subject,
          total: 0,
          mastered: 0,
          revisionDue: 0,
          activeGap: 0,
          untouched: 0,
          completionPercent: 0,
        };
      }

      ch.subtopics.forEach((sub) => {
        chaptersMap[chName].total += 1;

        const subTitleNorm = sub.title.toLowerCase().trim();
        const chTitleNorm = ch.title.toLowerCase().trim();

        // Match with telemetry
        let matchedTelem: any = null;
        for (const [key, data] of Object.entries(telemetryByTopic)) {
          if (
            subTitleNorm.includes(key) ||
            key.includes(subTitleNorm) ||
            chTitleNorm.includes(key) ||
            key.includes(chTitleNorm)
          ) {
            matchedTelem = data;
            matchedTelemetryKeys.add(key);
            break;
          }
        }

        const isStudiedInSession =
          sessionsByTopic.has(subTitleNorm) || sessionsByTopic.has(chTitleNorm);

        let status: PlannerCoverageStatus = "untouched";
        let statusLabel = isEnglish ? "Untouched (New Syllabus)" : "अछूता (नया पाठ्यक्रम)";
        let statusColor = "text-slate-600 bg-slate-100 border-slate-200";
        let reason = isEnglish ? "Not yet started in sessions or solo quizzes." : "अभी तक किसी सत्र या क्विज़ में शुरू नहीं किया गया।";
        let recommendedAction: PlannerCoverageTopic["recommendedAction"] = "read_chapter";
        let recommendedActionLabel = isEnglish ? "Start Chapter 📖" : "शुरुआत करें 📖";
        let accuracy: number | undefined;
        let retentionPercent: number | undefined;
        let daysAgo: number | undefined;
        let trapTags: string[] | undefined;

        if (matchedTelem) {
          accuracy = Math.round((matchedTelem.correct / Math.max(1, matchedTelem.total)) * 100);
          daysAgo = matchedTelem.lastSeenDaysAgo;
          trapTags = matchedTelem.traps;

          // Ebbinghaus decay estimation: R = accuracy * exp(-t / S)
          const isLatestMistake = Boolean((matchedTelem as any).latestMistake);
          const recentAccuracy = typeof (matchedTelem as any).recentAttemptAccuracy === "number"
            ? (matchedTelem as any).recentAttemptAccuracy
            : accuracy;
          const halfLife = isLatestMistake ? 2.5 : 8.0;
          retentionPercent = Math.max(15, Math.min(100, Math.round(accuracy * Math.exp(-daysAgo / halfLife))));

          // Conquered check: latest attempt had zero mistakes and scored >= 70%
          const isConquered = !isLatestMistake && (accuracy >= 70 || recentAccuracy >= 70);

          if ((isLatestMistake || accuracy < 60) && !isConquered) {
            status = "active_gap";
            statusLabel = isEnglish ? "Active Blindspot / Trap" : "सक्रिय कमज़ोरी / ट्रैप";
            statusColor = "text-rose-700 bg-rose-50 border-rose-200";
            reason = matchedTelem.traps.length > 0
              ? (isEnglish ? `Stumbled on ${matchedTelem.traps[0]}` : `${matchedTelem.traps[0]} ट्रैप में फंसे`)
              : (isEnglish ? `Recent quiz accuracy low (${accuracy}%)` : `क्विज़ में कम एक्यूरेसी (${accuracy}%)`);
            recommendedAction = "cherry_board";
            recommendedActionLabel = isEnglish ? "Clear on Chalkboard 🚀" : "ब्लैकबोर्ड पर समझें 🚀";
          } else if (retentionPercent < 72 || daysAgo >= 5) {
            status = "revision_due";
            statusLabel = isEnglish ? "Revision Due (Memory Decay)" : "रिवीज़न ज़रूरी (विस्मृति)";
            statusColor = "text-amber-700 bg-amber-50 border-amber-200";
            reason = isEnglish
              ? `Studied ${daysAgo}d ago. Retention dropped to ${retentionPercent}%.`
              : `${daysAgo} दिन पहले पढ़ा। याददाश्त स्तर गिरकर ${retentionPercent}% रह गया।`;
            recommendedAction = "flashcard";
            recommendedActionLabel = isEnglish ? "3-Min Memory Recall 🧠" : "3-मिनट त्वरित दोहराव 🧠";
          } else {
            status = "mastered";
            statusLabel = isEnglish ? "Mastered & Solid" : "पक्की पकड़ (Mastered)";
            statusColor = "text-emerald-700 bg-emerald-50 border-emerald-200";
            reason = isConquered && matchedTelem.traps.length > 0
              ? (isEnglish ? `Conquered trap with ${recentAccuracy}% in re-test!` : `पुनः टेस्ट में ${recentAccuracy}% के साथ ट्रैप जीता!`)
              : (isEnglish ? `High accuracy (${accuracy}%) with strong retention.` : `उच्च एक्यूरेसी (${accuracy}%) व सुरक्षित याददाश्त।`);
            recommendedAction = "speed_sprint";
            recommendedActionLabel = isEnglish ? "Speed Sprint Drill ⚡" : "स्पीड स्प्रिंट अभ्यास ⚡";
          }
        } else if (isStudiedInSession) {
          status = "revision_due";
          statusLabel = isEnglish ? "Needs Active Quiz Test" : "सक्रिय क्विज़ अभ्यास शेष";
          statusColor = "text-amber-700 bg-amber-50 border-amber-200";
          reason = isEnglish ? "Covered in lecture session, verify via flashcard." : "व्याख्यान में पढ़ा गया, फ्लैशकार्ड से दोहराएं।";
          recommendedAction = "flashcard";
          recommendedActionLabel = isEnglish ? "Practice Flashcard 🧠" : "फ्लैशकार्ड दोहराएं 🧠";
        }

        // Update chapter stats
        if (status === "mastered") chaptersMap[chName].mastered += 1;
        else if (status === "revision_due") chaptersMap[chName].revisionDue += 1;
        else if (status === "active_gap") chaptersMap[chName].activeGap += 1;
        else chaptersMap[chName].untouched += 1;

        topicsByStatus[status].push({
          id: sub.id,
          name: isEnglish ? sub.title : (sub.hindiTitle || sub.title),
          chapter: ch.title,
          subject: ch.subject,
          grade: ch.grade,
          status,
          statusLabel,
          statusColor,
          accuracy,
          retentionPercent,
          daysSinceStudied: daysAgo,
          trapTags,
          reason,
          recommendedAction,
          recommendedActionLabel,
          coreFormula: sub.keyFormula,
          keyTakeaway: isEnglish ? sub.coreTakeaway : (sub.hindiCoreTakeaway || sub.coreTakeaway),
        });
      });
    });

    // Ingest authentic unmatched quiz telemetry traps into active_gap
    Object.entries(telemetryByTopic).forEach(([key, telem]) => {
      if (
        !matchedTelemetryKeys.has(key) &&
        (telem.hasMistake || telem.traps.length > 0 || (telem.correct / Math.max(1, telem.total)) < 0.6)
      ) {
        const accuracy = Math.round((telem.correct / Math.max(1, telem.total)) * 100);
        const daysAgo = telem.lastSeenDaysAgo;
        const topicDisplayName = telem.conceptName || key;
        const chapterDisplayName = telem.chapterName || `${subject} Core`;

        topicsByStatus.active_gap.push({
          id: `quiz-trap-gap-${key.replace(/[^a-zA-Z0-9]/g, "-")}`,
          name: topicDisplayName,
          chapter: chapterDisplayName,
          subject: telem.subjectName || subject,
          grade: numericGrade,
          status: "active_gap",
          statusLabel: isEnglish ? "Active Solo Quiz Trap" : "सक्रिय क्विज़ ट्रैप",
          statusColor: "text-rose-700 bg-rose-50 border-rose-200",
          accuracy,
          retentionPercent: 30,
          daysSinceStudied: daysAgo,
          trapTags: telem.traps,
          reason: telem.traps.length > 0
            ? (isEnglish ? `Stumbled on trap "${telem.traps[0]}" in quiz.` : `क्विज़ में ट्रैप "${telem.traps[0]}" में फंसे।`)
            : (isEnglish ? `Recent quiz accuracy low (${accuracy}%).` : `हालिया क्विज़ में कम एक्यूरेसी (${accuracy}%)।`),
          recommendedAction: "cherry_board",
          recommendedActionLabel: isEnglish ? "Retest Trap 🎯" : "ट्रैप दोबारा परखें 🎯",
          coreFormula: undefined,
          keyTakeaway: telem.sampleAnswer || (isEnglish ? "Review core trap concept before re-testing." : "पुनः परीक्षा से पहले अवधारणा स्पष्ट करें।"),
        });
      }
    });

    const chaptersList = Object.values(chaptersMap).map((ch) => {
      const covered = ch.mastered + ch.revisionDue + ch.activeGap;
      const completionPercent = Math.round((covered / Math.max(1, ch.total)) * 100);
      return { ...ch, completionPercent };
    });

    const masteredCount = topicsByStatus.mastered.length;
    const revisionDueCount = topicsByStatus.revision_due.length;
    const activeGapCount = topicsByStatus.active_gap.length;
    const untouchedCount = topicsByStatus.untouched.length;
    const totalTopics = masteredCount + revisionDueCount + activeGapCount + untouchedCount;

    const coveragePercent = Math.round(
      ((masteredCount + revisionDueCount + activeGapCount) / Math.max(1, totalTopics)) * 100
    );
    const masteryPercent = Math.round((masteredCount / Math.max(1, totalTopics)) * 100);

    return {
      masteredCount,
      revisionDueCount,
      activeGapCount,
      untouchedCount,
      totalTopics,
      coveragePercent,
      masteryPercent,
      topicsByStatus,
      chaptersList,
      isRealTelemetry: hasRealTelemetry,
      totalQuestionsAnalyzed,
    };
  }, [subject, quizAttempts, pastSessions, isEnglish]);

  // 3. AI Generated Recommendations based on actual gaps & decay
  const aiRecommendations: AiPlanRecommendation[] = useMemo(() => {
    const recs: AiPlanRecommendation[] = [];

    // Rec 1: High-priority Blindspots from Active Gaps (Sorted by traps & accuracy, top 3)
    const sortedGaps = [...coverageSummary.topicsByStatus.active_gap].sort((a, b) => {
      const aTraps = a.trapTags?.length || 0;
      const bTraps = b.trapTags?.length || 0;
      if (bTraps !== aTraps) return bTraps - aTraps;
      const aAcc = a.accuracy ?? 50;
      const bAcc = b.accuracy ?? 50;
      return aAcc - bAcc;
    });

    sortedGaps.slice(0, 3).forEach((gap, idx) => {
      recs.push({
        id: `ai-rec-gap-${gap.id}`,
        topicName: gap.name,
        chapter: gap.chapter,
        subject: gap.subject,
        urgency: idx === 0 ? "critical" : "high",
        category: "blindspot_remedy",
        reason: gap.reason,
        suggestedDay: idx === 0 ? 0 : (idx % 2), // Today or Tomorrow
        trapTag: gap.trapTags?.[0],
        goalType: "practice",
        actionPayload: {
          topic: gap.name,
          subject: gap.subject,
          question: `Cherry Ma'am, please explain "${gap.name}" on the chalkboard. I stumbled on trap "${gap.trapTags?.[0] || 'concept gap'}".`,
          hint: gap.keyTakeaway,
        },
      });
    });

    // Rec 2: Memory Decay Revision Due
    const topDecays = coverageSummary.topicsByStatus.revision_due;
    if (topDecays.length > 0) {
      const decay = topDecays[0];
      recs.push({
        id: `ai-rec-decay-${decay.id}`,
        topicName: decay.name,
        chapter: decay.chapter,
        subject: decay.subject,
        urgency: "high",
        category: "ebbinghaus_revision",
        reason: decay.reason,
        suggestedDay: 1, // Tomorrow
        retentionScore: decay.retentionPercent,
        goalType: "revision",
        actionPayload: {
          topic: decay.name,
          subject: decay.subject,
          hint: decay.keyTakeaway,
          question: `Cherry Ma'am, give me a quick 3-minute spaced retention booster on ${decay.name}.`,
        },
      });
    }

    // Rec 3: Next Untouched Syllabus Topic
    const topUntouched = coverageSummary.topicsByStatus.untouched;
    if (topUntouched.length > 0) {
      const nextTopic = topUntouched[0];
      recs.push({
        id: `ai-rec-new-${nextTopic.id}`,
        topicName: nextTopic.name,
        chapter: nextTopic.chapter,
        subject: nextTopic.subject,
        urgency: "moderate",
        category: "prerequisite_fix",
        reason: isEnglish
          ? "Next foundational chapter in board exam syllabus queue."
          : "बोर्ड परीक्षा पाठ्यक्रम में अगला महत्वपूर्ण अध्याय।",
        suggestedDay: 2,
        goalType: "learn",
        actionPayload: {
          topic: nextTopic.name,
          subject: nextTopic.subject,
          hint: nextTopic.keyTakeaway,
          question: `Cherry Ma'am, let's start studying "${nextTopic.name}" from ${nextTopic.chapter}.`,
        },
      });
    }

    // Rec 4: Speed Sprint challenge for Mastered Topic
    const topMastered = coverageSummary.topicsByStatus.mastered;
    if (topMastered.length > 0) {
      const sprintTopic = topMastered[0];
      recs.push({
        id: `ai-rec-sprint-${sprintTopic.id}`,
        topicName: sprintTopic.name,
        chapter: sprintTopic.chapter,
        subject: sprintTopic.subject,
        urgency: "moderate",
        category: "speed_drill",
        reason: isEnglish ? "Sharpen solving velocity & automaticity." : "हल करने की गति व दक्षता को 30s तेज़ करें।",
        suggestedDay: 4,
        goalType: "exam_prep",
      });
    }

    return recs;
  }, [coverageSummary, isEnglish]);

  // 4. Action Handlers for Student Custom Tasks & AI Adoption
  const addCustomTask = useCallback(
    (taskData: {
      subject?: string;
      chapter: string;
      topic: string;
      targetDay: number;
      goalType: PlannerGoalType;
      notes?: string;
      trapTag?: string;
      formula?: string;
      contextPayload?: any;
    }) => {
      const taskSubject = taskData.subject || subject;
      const newTask: StudentCustomTask = {
        id: `custom-task-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
        subject: taskSubject,
        chapter: taskData.chapter,
        topic: taskData.topic,
        targetDay: taskData.targetDay,
        goalType: taskData.goalType,
        isDone: false,
        source: "student_custom",
        createdAt: new Date().toISOString(),
        notes: taskData.notes,
        trapTag: taskData.trapTag,
        formula: taskData.formula,
        contextPayload: taskData.contextPayload,
      };

      setCustomTasks((prev) => {
        const updated = [newTask, ...prev];
        saveStudentCustomTasks(subject, numericGrade, updated);
        // If subject differs from active workspace, also cross-persist into that subject's store
        if (taskSubject && taskSubject.trim().toLowerCase() !== subject.trim().toLowerCase()) {
          try {
            const foreignExisting = loadStudentCustomTasks(taskSubject, numericGrade);
            if (!foreignExisting.some((t) => t.id === newTask.id)) {
              saveStudentCustomTasks(taskSubject, numericGrade, [newTask, ...foreignExisting]);
            }
          } catch (_) {}
        }
        return updated;
      });
      return newTask;
    },
    [subject, numericGrade]
  );

  const adoptAiRecommendation = useCallback(
    (rec: AiPlanRecommendation, targetDay?: number) => {
      const day = targetDay !== undefined ? targetDay : rec.suggestedDay;
      const isRemedial = rec.category === "blindspot_remedy" || !!rec.trapTag;
      const newTask: StudentCustomTask = {
        id: `adopted-rec-${Date.now()}-${rec.id}`,
        subject: rec.subject,
        chapter: rec.chapter,
        topic: rec.topicName,
        targetDay: day,
        goalType: rec.goalType,
        isDone: false,
        source: isRemedial ? "quiz_remedial" : "ai_suggested",
        createdAt: new Date().toISOString(),
        notes: rec.trapTag ? `Quiz Trap: ${rec.trapTag} - ${rec.reason}` : rec.reason,
        trapTag: rec.trapTag,
        contextPayload: rec.actionPayload,
      };

      setCustomTasks((prev) => {
        const updated = [newTask, ...prev];
        saveStudentCustomTasks(rec.subject || subject, numericGrade, updated);
        return updated;
      });
      return newTask;
    },
    [subject, numericGrade]
  );

  const removeCustomTask = useCallback(
    (taskId: string) => {
      setCustomTasks((prev) => {
        const updated = prev.filter((t) => t.id !== taskId);
        saveStudentCustomTasks(subject, numericGrade, updated);
        return updated;
      });
    },
    [subject, numericGrade]
  );

  const toggleCustomTask = useCallback(
    (taskId: string) => {
      setCustomTasks((prev) => {
        const updated = prev.map((t) => (t.id === taskId ? { ...t, isDone: !t.isDone } : t));
        saveStudentCustomTasks(subject, numericGrade, updated);
        return updated;
      });
    },
    [subject, numericGrade]
  );

  return {
    coverageSummary,
    aiRecommendations,
    customTasks,
    addCustomTask,
    adoptAiRecommendation,
    removeCustomTask,
    toggleCustomTask,
  };
}
