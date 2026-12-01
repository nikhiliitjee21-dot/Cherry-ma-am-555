/**
 * QuickQuizView.tsx
 * Ultra-Lean Orchestrator for Interactive & Battle Quizzes
 * Domain: Student Practice & Exam Arena
 */
import React, { useState, useMemo, useEffect } from "react";
import { RefreshCw } from "lucide-react";
import { BattleRoomData } from "../../../services/battleRoomService";
import { BattleRoomLobbyModal } from "./BattleRoomLobbyModal";
import { getTranslations } from "../../../utils/i18n";
import { QuickQuizViewProps } from "../../../components/quiz/quizTypes";
import { useQuizSetupTopics } from "../../../components/quiz/useQuizSetupTopics";
import { useQuizBattleSync } from "../../../components/quiz/useQuizBattleSync";
import { useQuizEngine } from "../../../components/quiz/useQuizEngine";
import { QuizConfigBranch } from "../../../components/quiz/QuizConfigBranch";
import { QuizActiveQuestionView } from "../../../components/quiz/QuizActiveQuestionView";
import { QuizResultView } from "../../../components/quiz/QuizResultView";
import { QuizLeaderboard } from "../../../components/quiz/QuizLeaderboard";
import { StudentCustomTask } from "../../../components/account/planner/plannerCoverageTypes";
import {
  saveStudentCustomTasks,
  loadStudentCustomTasks,
  getTodayDayIndex,
} from "../../../components/account/planner/plannerUtils";
import {
  dispatchQuizRemedialAdded,
  subscribeToStudyPlanLaunchQuiz,
  consumePendingStudyPlanLaunchQuiz,
  dispatchNavigateToStudyPlan,
  StudyPlanLaunchQuizPayload,
} from "../../../services/events/studyPlanQuizEventBus";

export { QuizLeaderboard } from "../../../components/quiz/QuizLeaderboard";

export const QuickQuizView: React.FC<QuickQuizViewProps> = ({
  subject = "Mathematics",
  grade = "Class 10",
  state,
  onInjectPrompt,
  onToast,
  topics = [],
  activeTopicIndex = 0,
  customBoardContent = "",
  topicBoardsContent = {},
  sessionId = null,
  mediumOfLearning = "hinglish",
  onViewModeChange,
  backToHubTrigger
}) => {
  const t = useMemo(() => getTranslations(mediumOfLearning), [mediumOfLearning]);

  const [activeTab, setActiveTab] = useState<"quiz" | "leaderboard">("quiz");
  const [isConfiguring, setIsConfiguring] = useState(true);
  const [isSoloSetupActive, setIsSoloSetupActive] = useState(false);
  const [numQuestions, setNumQuestions] = useState<number>(5);
  const [timePerQuestion, setTimePerQuestion] = useState<number>(30);
  const [examLevel, setExamLevel] = useState<"Board" | "Competition">("Board");
  const [difficulty, setDifficulty] = useState<"Easy" | "Medium" | "Hard">("Medium");
  const [quizHubMode, setQuizHubMode] = useState<"solo" | "battle">("solo");
  const [isBattleLobbyOpen, setIsBattleLobbyOpen] = useState(false);
  const [activeBattleRoom, setActiveBattleRoom] = useState<BattleRoomData | null>(null);
  const [leaderboardRefreshTrigger, setLeaderboardRefreshTrigger] = useState(0);
  const [isWeakSyncedToPlan, setIsWeakSyncedToPlan] = useState(false);
  const [activeTaskContext, setActiveTaskContext] = useState<{
    topic?: string;
    taskTitle?: string;
    trapTag?: string;
    subject?: string;
  } | null>(null);

  useEffect(() => {
    if (!backToHubTrigger) return;
    setActiveTab("quiz"); setQuizHubMode("solo"); setIsSoloSetupActive(false); setIsConfiguring(true);
  }, [backToHubTrigger]);

  useEffect(() => {
    if (!onViewModeChange) return;
    if (activeTab === "leaderboard") onViewModeChange("leaderboard");
    else if (quizHubMode === "battle") onViewModeChange("battle");
    else if (isSoloSetupActive || !isConfiguring) onViewModeChange("solo");
    else onViewModeChange("hub");
  }, [activeTab, quizHubMode, isSoloSetupActive, isConfiguring, onViewModeChange]);

  // Lifted real-time multiplayer battle scoring & feedback states
  const [battleScore, setBattleScore] = useState<number>(0);
  const [speedBonusTotal, setSpeedBonusTotal] = useState<number>(0);
  const [scorePopup, setScorePopup] = useState<{
    points: number; speedBonus: number; streakBonus: number; streak: number;
  } | null>(null);

  const {
    selectedSubject,
    setSelectedSubject,
    extractedTopics,
    selectedTopicIndices,
    handleToggleTopic,
    handleSelectAllTopics,
    handleSelectActiveTopicOnly,
    handleSelectDiscussedOnly,
    selectedTopicTitles,
    compiledDiscussedNotes,
    topicSource,
    setTopicSource,
    uploadedChapterName,
    uploadedMarkdown,
    handleChapterUploaded,
    handleClearUploadedChapter,
    customTopicChips,
    handleAddCustomTopic,
    handleRemoveCustomTopic,
    subjectSuggestions,
    plannerTasksCount,
    activeDayPlan
  } = useQuizSetupTopics({
    subject,
    grade,
    topics,
    activeTopicIndex,
    topicBoardsContent,
    customBoardContent,
    onToast
  });

  const {
    questions,
    loading,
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
    handleManualNext,
    microCategoryData,
    conceptualStrengths,
    conceptualGrowthAreas,
    groupBlindspots
  } = useQuizEngine({
    selectedSubject,
    grade,
    examLevel,
    activeTopicIndex,
    topics,
    selectedTopicTitles,
    selectedTopicIndices,
    compiledDiscussedNotes,
    customBoardContent,
    topicBoardsContent,
    timePerQuestion,
    difficulty,
    sessionId,
    onToast,
    activeBattleRoom,
    battleScore,
    setBattleScore,
    speedBonusTotal,
    setSpeedBonusTotal,
    setScorePopup,
    onAttemptSaved: () => setLeaderboardRefreshTrigger(prev => prev + 1),
    uploadedMarkdown: topicSource === "upload" ? uploadedMarkdown : null,
    uploadedChapterName: topicSource === "upload" ? uploadedChapterName : null
  });

  const {
    rankedBattleParticipants
  } = useQuizBattleSync({
    activeBattleRoom,
    isQuizCompleted,
    questions,
    currentQuestionIndex,
    answersHistory,
    battleScore,
    setBattleScore,
    speedBonusTotal,
    setSpeedBonusTotal,
    scorePopup,
    setScorePopup
  });

  // Seamless router bridge: catch and launch quizzes triggered from Study Plan / Syllabus Coverage
  useEffect(() => {
    const handleLaunchFromStudyPlan = (payload: StudyPlanLaunchQuizPayload) => {
      setActiveTab("quiz");
      setQuizHubMode("solo");
      setIsSoloSetupActive(true);

      setActiveTaskContext({
        topic: payload.topic,
        taskTitle: payload.taskTitle || payload.topic,
        trapTag: payload.trapTag,
        subject: payload.subject,
      });

      if (payload.subject && payload.subject !== selectedSubject) {
        setSelectedSubject(payload.subject);
      }

      if (payload.topic) {
        handleAddCustomTopic(payload.topic);
      }

      if (payload.autoStart) {
        setIsConfiguring(false);
        setIsWeakSyncedToPlan(false);
        const targeted = payload.topic ? [payload.topic] : [];
        const traps = payload.trapTag ? [payload.trapTag] : [];
        loadQuiz(numQuestions, targeted, traps);
      }
    };

    // 1. Consume any pending cross-route payload that fired before mounting
    const pending = consumePendingStudyPlanLaunchQuiz();
    if (pending) {
      handleLaunchFromStudyPlan(pending);
    }

    // 2. Subscribe to real-time events while mounted
    const unsubscribe = subscribeToStudyPlanLaunchQuiz((payload) => {
      consumePendingStudyPlanLaunchQuiz();
      handleLaunchFromStudyPlan(payload);
    });

    return () => {
      unsubscribe();
    };
  }, [selectedSubject, setSelectedSubject, handleAddCustomTopic, loadQuiz, numQuestions]);

  const handleStartQuiz = async () => {
    setActiveTaskContext(null);
    setIsWeakSyncedToPlan(false);
    setIsConfiguring(false);
    await loadQuiz(numQuestions);
  };

  const handleVoiceQuizRequest = () => {
    if (!questions[currentQuestionIndex]) return;
    const q = questions[currentQuestionIndex];
    const chapterRef = uploadedChapterName ? ` from our uploaded chapter "${uploadedChapterName}"` : "";
    onInjectPrompt(
      `Cherry Ma'am, please read this question${chapterRef} and help me think through the intuition without giving the final option directly: "${q.question}"`
    );
    onToast("Asked Cherry Ma'am to guide you on this question! 🎙️", "success");
  };

  const handleReviewWithCherryMaam = () => {
    const chapterRef = uploadedChapterName ? ` from our uploaded chapter "${uploadedChapterName}"` : "";
    const acc = Math.round((answersHistory.filter(a => a.isCorrect).length / Math.max(1, questions.length)) * 100);
    const weakItems = answersHistory.filter(a => !a.isCorrect);
    const traps = Array.from(new Set(weakItems.map(w => w.trapTag).filter(Boolean)));
    const trapText = traps.length > 0 ? ` Specifically, I struggled with these traps: ${traps.join(", ")}.` : "";
    onInjectPrompt(`Cherry Ma'am, please review my recent quiz performance${chapterRef} in ${selectedSubject}. My accuracy was ${acc}%.${trapText} Please write step-by-step visual proofs on the blackboard and show me how to conquer these traps!`);
    onToast("Sent detailed diagnostic review request to Cherry Ma'am! 👩‍🏫✨", "success");
  };

  const handleSyncWeakToStudyPlan = () => {
    const weakItems = answersHistory.filter((a) => !a.isCorrect);
    if (weakItems.length === 0) {
      onToast("No weak concepts found! You achieved 100% accuracy! 🌟", "info");
      return;
    }
    try {
      const existing = loadStudentCustomTasks(selectedSubject, grade);
      const todayDay = getTodayDayIndex();

      const newRemedialTasks: StudentCustomTask[] = weakItems.map((item, idx) => {
        const topicName = item.conceptTested || "Tricky Concept Drill";
        const chapterName = uploadedChapterName || `${selectedSubject} Core`;

        return {
          id: `remedial-quiz-${Date.now()}-${item.questionIndex || idx}`,
          subject: selectedSubject,
          chapter: chapterName,
          topic: topicName,
          targetDay: todayDay,
          goalType: "practice",
          isDone: false,
          source: "quiz_remedial",
          createdAt: new Date().toISOString(),
          notes: item.chosenDistractorReason
            ? `Quiz Trap: ${item.chosenDistractorReason}`
            : `Remediate error in ${topicName} (Trap: ${item.trapTag || "Conceptual Trap"})`,
          trapTag: item.trapTag,
          contextPayload: {
            topic: topicName,
            subject: selectedSubject,
            question: item.question,
            answer: item.correctAnswerText || item.explanation,
            hint: item.chosenDistractorReason || item.trapTag,
          },
        };
      });

      saveStudentCustomTasks(selectedSubject, grade, [...newRemedialTasks, ...existing]);
      setIsWeakSyncedToPlan(true);
      dispatchQuizRemedialAdded({
        subject: selectedSubject,
        tasksCount: weakItems.length,
        concepts: weakItems.map(w => w.conceptTested).filter(Boolean) as string[],
      });
      onToast(
        `Added ${weakItems.length} remedial task${
          weakItems.length > 1 ? "s" : ""
        } to today's ${selectedSubject} Study Plan! 📅🎯`,
        "success"
      );
    } catch (_) {
      setIsWeakSyncedToPlan(true);
      onToast("Synced weak concepts to your study plan! 📅", "success");
    }
  };

  const handleStartTrapBreakerReTest = async () => {
    const weakItems = answersHistory.filter(a => !a.isCorrect);
    if (weakItems.length === 0) {
      onToast("No mistakes to re-test! Excellent work!", "info");
      return;
    }
    setIsWeakSyncedToPlan(false);
    const weakConcepts = Array.from(new Set(weakItems.map(w => w.conceptTested).filter(Boolean))) as string[];
    const traps = Array.from(new Set(weakItems.map(w => w.trapTag).filter(Boolean))) as string[];
    const count = Math.min(5, Math.max(3, weakItems.length));
    setActiveTaskContext({
      topic: weakConcepts[0] || "Remedial Concepts",
      taskTitle: `Retest Trap: ${traps[0] ? `[${traps[0]}]` : weakConcepts[0]}`,
      trapTag: traps[0],
      subject: selectedSubject,
    });
    onToast(`Starting ${count}-Question Trap-Breaker Re-Test for: ${weakConcepts.slice(0, 2).join(", ")}! ⚡🎯`, "success");
    await loadQuiz(count, weakConcepts, traps);
  };

  const handleAskCherryQuestion = (q: any, idx: number) => {
    const chapterRef = uploadedChapterName ? ` from uploaded chapter "${uploadedChapterName}"` : "";
    onInjectPrompt(`Cherry Ma'am, please explain Question ${idx + 1}${chapterRef} in ${selectedSubject}: "${q.question}". The correct answer is "${q.options[q.correctAnswer]}". Please draw step-by-step visual proofs and derivations on the blackboard and explain common traps!`);
    onToast(`Sent Question ${idx + 1} to Cherry Ma'am on Blackboard! 👩‍🏫📝`, "success");
  };

  const currentQuestion = questions[currentQuestionIndex];

  const isHubMode = isConfiguring && !isSoloSetupActive && quizHubMode === "solo" && activeTab === "quiz";

  return (
    <div
      className={
        isHubMode
          ? "w-full select-none text-left"
          : "bg-white rounded-3xl border border-[#EFF1F5] shadow-xs overflow-hidden flex flex-col min-h-[420px] select-none text-left"
      }
    >
      <div
        className={
          isHubMode
            ? "w-full"
            : "p-3 sm:p-4 md:p-6 flex-1 flex flex-col justify-between"
        }
      >
        {activeTab === "leaderboard" ? (
          <QuizLeaderboard
            subject={selectedSubject}
            grade={grade}
            refreshTrigger={leaderboardRefreshTrigger}
            currentSessionId={sessionId || undefined}
            onBackToHub={() => { setActiveTab("quiz"); setQuizHubMode("solo"); setIsSoloSetupActive(false); }}
          />
        ) : loading ? (
          <div className="flex-1 flex flex-col items-center justify-center py-12 space-y-4">
            <RefreshCw className="w-8 h-8 text-[#796AEF] animate-spin" />
            <div className="text-center space-y-1">
              <h4 className="text-sm font-bold text-[#1E293B]">{t.craftingQuiz}</h4>
              <p className="text-xs text-[#4A4E5A]">{t.analyzingChalkboard}</p>
            </div>
          </div>
        ) : isConfiguring ? (
          <QuizConfigBranch
            quizHubMode={quizHubMode}
            isSoloSetupActive={isSoloSetupActive}
            setIsSoloSetupActive={setIsSoloSetupActive}
            setQuizHubMode={setQuizHubMode}
            setActiveTab={setActiveTab}
            selectedSubject={selectedSubject}
            setSelectedSubject={setSelectedSubject}
            grade={grade}
            activeBattleRoom={activeBattleRoom}
            onEnterLobby={(room) => {
              setActiveBattleRoom(room);
              setIsBattleLobbyOpen(true);
            }}
            onToast={onToast}
            extractedTopics={extractedTopics}
            selectedTopicIndices={selectedTopicIndices}
            handleToggleTopic={handleToggleTopic}
            handleSelectAllTopics={handleSelectAllTopics}
            handleSelectDiscussedOnly={handleSelectDiscussedOnly}
            handleSelectActiveTopicOnly={handleSelectActiveTopicOnly}
            numQuestions={numQuestions}
            setNumQuestions={setNumQuestions}
            timePerQuestion={timePerQuestion}
            setTimePerQuestion={setTimePerQuestion}
            examLevel={examLevel}
            setExamLevel={setExamLevel}
            difficulty={difficulty}
            setDifficulty={setDifficulty}
            handleStartQuiz={handleStartQuiz}
            t={t}
            topicSource={topicSource}
            setTopicSource={setTopicSource}
            handleChapterUploaded={handleChapterUploaded}
            uploadedChapterName={uploadedChapterName}
            handleClearUploadedChapter={handleClearUploadedChapter}
            sessionId={sessionId}
            customTopicChips={customTopicChips}
            onAddCustomTopic={handleAddCustomTopic}
            onRemoveCustomTopic={handleRemoveCustomTopic}
            subjectSuggestions={subjectSuggestions}
            plannerTasksCount={plannerTasksCount}
            activeDayPlan={activeDayPlan}
          />
        ) : !isQuizCompleted && currentQuestion ? (
          <QuizActiveQuestionView
            activeBattleRoom={activeBattleRoom}
            rankedBattleParticipants={rankedBattleParticipants}
            questions={questions}
            currentQuestionIndex={currentQuestionIndex}
            scorePopup={scorePopup}
            timePerQuestion={timePerQuestion}
            timeLeft={timeLeft}
            currentQuestion={currentQuestion}
            selectedOption={selectedOption}
            handleSelectOption={(idx) => setSelectedOption(idx)}
            handleManualNext={handleManualNext}
            handleVoiceQuizRequest={handleVoiceQuizRequest}
            confidence={confidence}
            setConfidence={setConfidence}
            numericalAnswer={numericalAnswer}
            setNumericalAnswer={setNumericalAnswer}
            activeTaskContext={activeTaskContext}
          />
        ) : (
          <QuizResultView
            activeBattleRoom={activeBattleRoom}
            selectedSubject={selectedSubject}
            rankedBattleParticipants={rankedBattleParticipants}
            questions={questions}
            answersHistory={answersHistory}
            battleScore={battleScore}
            speedBonusTotal={speedBonusTotal}
            streak={streak}
            groupBlindspots={groupBlindspots}
            handleReviewWithCherryMaam={handleReviewWithCherryMaam}
            handleReturnToSetup={() => {
              setActiveTaskContext(null);
              setIsWeakSyncedToPlan(false);
              setIsConfiguring(true);
              setIsSoloSetupActive(false);
            }}
            microCategoryData={microCategoryData}
            conceptualStrengths={conceptualStrengths}
            conceptualGrowthAreas={conceptualGrowthAreas}
            isSavingToDb={isSavingToDb}
            dbStatus={dbStatus}
            onSyncWeakToStudyPlan={handleSyncWeakToStudyPlan}
            onStartTrapBreakerReTest={handleStartTrapBreakerReTest}
            onAskCherryQuestion={handleAskCherryQuestion}
            isWeakSyncedToPlan={isWeakSyncedToPlan}
            onReturnToStudyPlan={() => {
              dispatchNavigateToStudyPlan(selectedSubject);
            }}
            activeTaskContext={activeTaskContext}
          />
        )}
      </div>

      <BattleRoomLobbyModal
        isOpen={isBattleLobbyOpen}
        room={activeBattleRoom}
        currentStudentName="You"
        onClose={() => setIsBattleLobbyOpen(false)}
        onStartQuiz={async () => {
          setIsBattleLobbyOpen(false);
          setIsConfiguring(false);
          await loadQuiz(numQuestions);
        }}
        onToast={onToast}
      />
    </div>
  );
};

export default QuickQuizView;
