/** useQuizEngine.ts - Core question loader, ticking timer, scoring engine & persistence hook */
import { useState, useEffect, useMemo, useRef } from "react";
import { updateParticipantBattleProgress } from "../../services/battleRoomService";
import { auth } from "../../lib/firebase";
import { apiFetch } from "../../utils/apiConfig";
import { dispatchQuizCompletedTaskSync } from "../../services/events/studyPlanQuizEventBus";
import { QuizQuestion, QuizAnswerHistoryItem, QUIZ_POOL, UseQuizEngineProps } from "./quizTypes";
import {
  computeMicroCategoryData,
  computeConceptualStrengths,
  computeConceptualGrowthAreas,
  computeGroupBlindspots,
  recordQuizAttempt,
  enrichBattleQuestions
} from "./quizAnalytics";

export function useQuizEngine(props: UseQuizEngineProps) {
  const {
    selectedSubject, grade, examLevel, activeTopicIndex, topics,
    selectedTopicTitles, selectedTopicIndices, compiledDiscussedNotes,
    customBoardContent, topicBoardsContent, timePerQuestion, difficulty,
    sessionId, onToast, activeBattleRoom, battleScore, setBattleScore,
    speedBonusTotal, setSpeedBonusTotal, setScorePopup, onAttemptSaved,
    uploadedMarkdown, uploadedChapterName
  } = props;
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [quizSource, setQuizSource] = useState<"present_topic" | "document" | "fallback" | "static">("static");
  const [docName, setDocName] = useState("");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [confidence, setConfidence] = useState<"sure" | "guess">("sure");
  const [numericalAnswer, setNumericalAnswer] = useState<string>("");
  const questionStartTimeRef = useRef<number>(Date.now());
  const [isQuizCompleted, setIsQuizCompleted] = useState(false);
  const [streak, setStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState<number>(30);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const [answersHistory, setAnswersHistory] = useState<QuizAnswerHistoryItem[]>([]);
  const [isSavingToDb, setIsSavingToDb] = useState(false);
  const [dbStatus, setDbStatus] = useState<"idle" | "saved" | "failed">("idle");

  useEffect(() => {
    questionStartTimeRef.current = Date.now();
    setConfidence("sure");
    setNumericalAnswer("");
  }, [currentQuestionIndex]);

  // Auto-sync synchronized questions from activeBattleRoom to eliminate peer desync
  useEffect(() => {
    if (activeBattleRoom?.questions && activeBattleRoom.questions.length > 0) {
      const enriched = enrichBattleQuestions(activeBattleRoom.questions, difficulty);
      setQuestions(enriched);
      setQuizSource("document");
      setDocName(activeBattleRoom.title || "Battle Room");
      setLoading(false);
      setCurrentQuestionIndex(0);
      setSelectedOption(null);
      setIsQuizCompleted(false);
      setTimeLeft(timePerQuestion > 0 ? timePerQuestion : (activeBattleRoom.timePerQuestion || 30));
    }
  }, [activeBattleRoom?.roomId, activeBattleRoom?.questions]);

  const loadQuiz = async (
    chosenCount: number,
    targetedConcepts?: string[],
    trapTags?: string[]
  ) => {
    setLoading(true);
    setAnswersHistory([]);
    setDbStatus("idle");
    setBattleScore(0);
    setSpeedBonusTotal(0);
    setScorePopup(null);

    // Guaranteed synchronized question check: Consume activeBattleRoom questions with zero desync
    if (activeBattleRoom?.questions && activeBattleRoom.questions.length > 0) {
      const enriched = enrichBattleQuestions(activeBattleRoom.questions, difficulty);
      setQuestions(enriched);
      setQuizSource("document");
      setDocName(activeBattleRoom.title || "Battle Room");
      setLoading(false);
      setCurrentQuestionIndex(0);
      setSelectedOption(null);
      setIsQuizCompleted(false);
      setTimeLeft(timePerQuestion > 0 ? timePerQuestion : (activeBattleRoom.timePerQuestion || 30));
      return;
    }

    const abortCtrl = new AbortController();
    const timeoutId = setTimeout(() => abortCtrl.abort(), 22000);
    try {
      const response = await apiFetch("/api/generate-quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: abortCtrl.signal,
        body: JSON.stringify({
          subject: selectedSubject,
          grade: grade || "Class 10",
          examLevel,
          activeTopicIndex,
          topics,
          selectedTopics: selectedTopicTitles,
          selectedTopicIndices,
          discussedContent: { formulas: compiledDiscussedNotes.formulas, notesMap: compiledDiscussedNotes.notesMap, customBoardContent },
          customBoardContent,
          topicBoardsContent,
          count: chosenCount,
          timePerQuestion,
          difficulty,
          sessionId,
          uploadedMarkdown,
          uploadedChapterName,
          trapBreakerConcepts: targetedConcepts || [],
          trapTags: trapTags || []
        })
      });
      clearTimeout(timeoutId);

      if (!response.ok) throw new Error("Failed to generate custom quiz");
      const data = await response.json();
      if (data && data.success && data.questions && data.questions.length > 0) {
        const enriched = data.questions.map((q: any) => ({
          ...q,
          conceptTested: q.conceptTested || q.concept || "Chalkboard Concept",
          theoryTested: q.theoryTested || "Theoretical core understanding",
          calculationFormula: q.calculationFormula || "Conceptual application - no custom calculation steps needed",
          cognitiveCategory: q.cognitiveCategory || "Conceptual Application",
          difficulty: q.difficulty || difficulty || "Medium"
        }));
        setQuestions(enriched);
        setQuizSource(data.source);
        setDocName(data.documentName || uploadedChapterName || "");
        const isTrapBreaker = (targetedConcepts && targetedConcepts.length > 0) || (trapTags && trapTags.length > 0);
        onToast(
          isTrapBreaker
            ? `Generated Trap-Breaker Quiz (${chosenCount} Qs) targeting ${targetedConcepts?.slice(0, 2).join(", ") || 'weak areas'}! 🎯🧠`
            : data.source === "document" || uploadedChapterName
            ? `Generated quiz (${chosenCount} Qs) grounded in "${data.documentName || uploadedChapterName || 'uploaded notes'}"! 📖✨`
            : data.source === "present_topic"
            ? `Generated Live Quiz (${chosenCount} Qs) from selected chalkboard topics! ⚡📝`
            : `Generated practice quiz for ${selectedSubject} (${grade || "Class 10"})! 📝`,
          "success"
        );
      } else {
        throw new Error("Invalid questions returned");
      }
    } catch (err: any) {
      clearTimeout(timeoutId);
      console.warn("Dynamic quiz generation fallback:", err);
      const isTimeout = err?.name === "AbortError";
      const normalized = Object.keys(QUIZ_POOL).find(k => k.toLowerCase() === selectedSubject.toLowerCase()) || "General";
      const fullFallback = QUIZ_POOL[normalized] || QUIZ_POOL.General;
      const fallbackQuestions = Array.from({ length: chosenCount }, (_, idx) => {
        const template = fullFallback[idx % fullFallback.length];
        return { ...template, id: `${template.id}_fallback_${idx}` };
      });
      setQuestions(fallbackQuestions);
      setQuizSource("static");
      onToast(isTimeout ? `Network delay. Loaded ${selectedSubject} practice questions! 📚` : `Loaded ${selectedSubject} practice questions! 📚`, "info");
    } finally {
      setLoading(false);
      setCurrentQuestionIndex(0);
      setSelectedOption(null);
      setIsQuizCompleted(false);
      setTimeLeft(timePerQuestion > 0 ? timePerQuestion : 0);
    }
  };

  useEffect(() => {
    if (loading || isQuizCompleted || questions.length === 0 || timePerQuestion === 0) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [loading, isQuizCompleted, questions, timePerQuestion]);

  useEffect(() => {
    if (!loading && !isQuizCompleted && questions.length > 0 && timePerQuestion > 0 && timeLeft === 0) {
      onToast("Samay Samapt! Auto-advancing to next question... ⏰", "info");
      processAnswerAndAdvance(selectedOption !== null ? selectedOption : -1);
    }
  }, [timeLeft, loading, isQuizCompleted, questions, timePerQuestion]);

  const processAnswerAndAdvance = (chosenIdx: number) => {
    const currentQ = questions[currentQuestionIndex];
    if (!currentQ) return;

    let actualChosenIdx = chosenIdx;

    // Check if numerical answer was provided
    if (currentQ.questionType === "numerical" && numericalAnswer.trim()) {
      const parsedNum = parseFloat(numericalAnswer.trim());
      const correctStr = currentQ.options[currentQ.correctAnswer] || String(currentQ.correctAnswer);
      const expectedNum = parseFloat(correctStr);
      if (!isNaN(parsedNum) && !isNaN(expectedNum)) {
        const isNear = Math.abs(parsedNum - expectedNum) <= Math.max(0.1, Math.abs(expectedNum) * 0.02);
        actualChosenIdx = isNear ? currentQ.correctAnswer : -1;
      }
    }

    const isCorrect = actualChosenIdx === currentQ.correctAnswer;
    const timeSpentSeconds = Math.max(1, Math.round((Date.now() - questionStartTimeRef.current) / 1000));
    const idealTimeSeconds = currentQ.idealTimeSeconds || currentQ.metadata?.idealTimeSeconds || 60;
    const isFast = timeSpentSeconds <= idealTimeSeconds;

    let pointsEarned = 0;
    let speedBonus = 0;
    let streakBonus = 0;
    let nextStreak = streak;

    if (isCorrect) {
      nextStreak = streak + 1;
      setStreak(nextStreak);
      speedBonus = timePerQuestion > 0 ? Math.max(0, Math.round((timeLeft / (timePerQuestion || 1)) * 50)) : 0;
      streakBonus = nextStreak >= 3 ? 25 : nextStreak >= 2 ? 10 : 0;
      pointsEarned = 100 + speedBonus + streakBonus;

      setBattleScore(prev => prev + pointsEarned);
      setSpeedBonusTotal(prev => prev + speedBonus);
      setScorePopup({ points: pointsEarned, speedBonus, streakBonus, streak: nextStreak });
      setTimeout(() => setScorePopup(null), 2500);
    } else {
      setStreak(0);
      setScorePopup(null);
    }

    // Option distractor reasoning
    let chosenDistractorReason: string | undefined;
    if (!isCorrect && actualChosenIdx >= 0) {
      const distractor = (currentQ.distractorLogics || currentQ.metadata?.optionDistractors)?.find(
        (d: any) => d.optionIndex === actualChosenIdx
      );
      chosenDistractorReason = distractor?.logic || "Misconception in formula application or calculation check";
    }

    // 4-Quadrant telemetry classification
    let quadrant: "mastery" | "speed_gap" | "silly_mistake" | "concept_gap";
    if (isCorrect) {
      quadrant = isFast ? "mastery" : "speed_gap";
    } else {
      quadrant = (confidence === "guess" || isFast) ? "silly_mistake" : "concept_gap";
    }

    const updatedHistory: QuizAnswerHistoryItem[] = [
      ...answersHistory,
      {
        questionIndex: currentQuestionIndex,
        selectedOption: actualChosenIdx,
        isCorrect,
        conceptTested: currentQ.conceptTested || "Topic Mastery",
        theoryTested: currentQ.theoryTested || "Theoretical Core",
        calculationFormula: currentQ.calculationFormula || "None",
        cognitiveCategory: currentQ.cognitiveCategory || "Theoretical Core",
        difficulty: currentQ.difficulty || "Medium",
        timeSpentSeconds,
        idealTimeSeconds,
        trapTag: currentQ.trapTag || currentQ.metadata?.trapTag || "Conceptual_Recall",
        cognitiveSkill: currentQ.cognitiveSkill || currentQ.metadata?.cognitiveSkill || "Conceptual_Understanding",
        chosenDistractorReason,
        confidence,
        quadrant
      }
    ];
    setAnswersHistory(updatedHistory);

    const nextIndex = currentQuestionIndex + 1;
    const isFinished = nextIndex >= questions.length;

    if (activeBattleRoom) {
      const myUid = auth.currentUser?.uid || "my_uid";
      const totalPts = battleScore + pointsEarned;
      const correctCnt = updatedHistory.filter(h => h.isCorrect).length;
      const acc = Math.round((correctCnt / (updatedHistory.length || 1)) * 100);
      updateParticipantBattleProgress(activeBattleRoom.roomId, myUid, {
        score: totalPts,
        correctCount: correctCnt,
        currentQuestionIndex: isFinished ? questions.length : nextIndex,
        accuracy: acc,
        speedBonusTotal: speedBonusTotal + speedBonus
      });
    }

    if (!isFinished) {
      setCurrentQuestionIndex(nextIndex);
      setSelectedOption(null);
      setTimeLeft(timePerQuestion);
    } else {
      setIsQuizCompleted(true);
      const finalScore = updatedHistory.filter(h => h.isCorrect).length;
      saveQuizAttempt(finalScore, updatedHistory);

      const totalQs = Math.max(1, questions.length);
      const accuracy = Math.round((finalScore / totalQs) * 100);
      const passed = accuracy >= 60;
      const testedConcepts = Array.from(
        new Set(updatedHistory.map(h => h.conceptTested).filter(Boolean))
      ) as string[];
      const primaryTopic =
        (selectedTopicTitles && selectedTopicTitles.length > 0)
          ? selectedTopicTitles[0]
          : (testedConcepts[0] || docName || selectedSubject);

      dispatchQuizCompletedTaskSync({
        subject: selectedSubject,
        topic: primaryTopic,
        accuracy,
        passed,
        score: finalScore,
        totalQuestions: questions.length,
        concepts: testedConcepts
      });
    }
  };

  const handleManualNext = () => {
    processAnswerAndAdvance(selectedOption !== null ? selectedOption : -1);
  };

  const saveQuizAttempt = async (finalScore: number, finalHistory: QuizAnswerHistoryItem[]) => {
    setIsSavingToDb(true);
    const success = await recordQuizAttempt({
      finalScore,
      finalHistory,
      questionsLength: questions.length,
      quizSource,
      docName,
      selectedSubject,
      grade,
      selectedTopics: selectedTopicTitles,
      onAttemptSaved
    });
    setDbStatus(success ? "saved" : "failed");
    setIsSavingToDb(false);
  };

  const microCategoryData = useMemo(() => computeMicroCategoryData(questions, answersHistory), [questions, answersHistory, isQuizCompleted]);
  const conceptualStrengths = useMemo(() => computeConceptualStrengths(answersHistory), [answersHistory]);
  const conceptualGrowthAreas = useMemo(() => computeConceptualGrowthAreas(answersHistory, questions), [answersHistory, questions]);
  const groupBlindspots = useMemo(() => computeGroupBlindspots(answersHistory, questions), [answersHistory, questions]);

  return {
    questions,
    setQuestions,
    loading,
    setLoading,
    quizSource,
    docName,
    currentQuestionIndex,
    selectedOption,
    setSelectedOption,
    confidence,
    setConfidence,
    numericalAnswer,
    setNumericalAnswer,
    isQuizCompleted,
    streak,
    timeLeft,
    answersHistory,
    isSavingToDb,
    dbStatus,
    loadQuiz,
    processAnswerAndAdvance,
    handleManualNext,
    microCategoryData,
    conceptualStrengths,
    conceptualGrowthAreas,
    groupBlindspots
  };
}
