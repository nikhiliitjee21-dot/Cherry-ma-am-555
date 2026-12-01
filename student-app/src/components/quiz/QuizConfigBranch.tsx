/**
 * QuizConfigBranch.tsx
 * Modular router for Quiz Setup states: Battle Arena, Arena Hub Landing, and Solo Config Wizard.
 * Strict < 150 LOC, keeps QuickQuizView ultra-lean (< 250 LOC).
 */
import React from "react";
import { BattleArenaLanding } from "../../features/student/practice-exam/BattleArenaLanding";
import { BattleRoomData } from "../../services/battleRoomService";
import { ArenaHubLandingView } from "./ArenaHubLandingView";
import { QuizConfigView } from "./QuizConfigView";
import { ExtractedTopicItem } from "./quizTypes";
import { QuizTopicSource } from "./QuizTopicSourceToggle";
import { UploadQuizChapterResult } from "../../services/quizDocumentService";

export interface QuizConfigBranchProps {
  quizHubMode: "solo" | "battle";
  isSoloSetupActive: boolean;
  setIsSoloSetupActive: (active: boolean) => void;
  setQuizHubMode: (mode: "solo" | "battle") => void;
  setActiveTab: (tab: "quiz" | "leaderboard") => void;
  selectedSubject: string;
  setSelectedSubject: (subj: string) => void;
  grade: string;
  activeBattleRoom: BattleRoomData | null;
  onEnterLobby: (room: BattleRoomData) => void;
  onToast: (msg: string, type: "info" | "success" | "error") => void;
  extractedTopics: ExtractedTopicItem[];
  selectedTopicIndices: number[];
  handleToggleTopic: (idx: number) => void;
  handleSelectAllTopics: () => void;
  handleSelectDiscussedOnly: () => void;
  handleSelectActiveTopicOnly: () => void;
  numQuestions: number;
  setNumQuestions: (n: number) => void;
  timePerQuestion: number;
  setTimePerQuestion: (s: number) => void;
  examLevel: "Board" | "Competition";
  setExamLevel: (lvl: "Board" | "Competition") => void;
  difficulty: "Easy" | "Medium" | "Hard";
  setDifficulty: (diff: "Easy" | "Medium" | "Hard") => void;
  handleStartQuiz: () => void;
  t: any;
  topicSource?: QuizTopicSource;
  setTopicSource?: (source: QuizTopicSource) => void;
  handleChapterUploaded?: (result: UploadQuizChapterResult) => void;
  uploadedChapterName?: string | null;
  handleClearUploadedChapter?: () => void;
  sessionId?: string | null;
  customTopicChips?: string[];
  onAddCustomTopic?: (topic: string) => void;
  onRemoveCustomTopic?: (topic: string) => void;
  subjectSuggestions?: string[];
  plannerTasksCount?: number;
  activeDayPlan?: any;
}

export const QuizConfigBranch: React.FC<QuizConfigBranchProps> = ({
  quizHubMode,
  isSoloSetupActive,
  setIsSoloSetupActive,
  setQuizHubMode,
  setActiveTab,
  selectedSubject,
  setSelectedSubject,
  grade,
  activeBattleRoom,
  onEnterLobby,
  onToast,
  extractedTopics,
  selectedTopicIndices,
  handleToggleTopic,
  handleSelectAllTopics,
  handleSelectDiscussedOnly,
  handleSelectActiveTopicOnly,
  numQuestions,
  setNumQuestions,
  timePerQuestion,
  setTimePerQuestion,
  examLevel,
  setExamLevel,
  difficulty,
  setDifficulty,
  handleStartQuiz,
  t,
  topicSource,
  setTopicSource,
  handleChapterUploaded,
  uploadedChapterName,
  handleClearUploadedChapter,
  sessionId,
  customTopicChips = [],
  onAddCustomTopic,
  onRemoveCustomTopic,
  subjectSuggestions = [],
  plannerTasksCount = 0,
  activeDayPlan
}) => {
  if (quizHubMode === "battle") {
    return (
      <div className="space-y-3.5 animate-fade-in">
        <BattleArenaLanding
          currentSubject={selectedSubject}
          currentGrade={grade}
          studentName="You"
          activeBattleRoom={activeBattleRoom}
          onEnterLobby={onEnterLobby}
          onToast={onToast}
        />
      </div>
    );
  }

  if (!isSoloSetupActive) {
    return (
      <ArenaHubLandingView
        currentSubject={selectedSubject}
        grade={grade}
        onSelectMode={(mode) => {
          if (mode === "solo-setup") {
            setIsSoloSetupActive(true);
            setQuizHubMode("solo");
            setActiveTab("quiz");
          } else if (mode === "battle") {
            setQuizHubMode("battle");
            setActiveTab("quiz");
            setIsSoloSetupActive(false);
          } else if (mode === "leaderboard") {
            setActiveTab("leaderboard");
            setIsSoloSetupActive(false);
          }
        }}
      />
    );
  }

  return (
    <QuizConfigView
      selectedSubject={selectedSubject}
      setSelectedSubject={setSelectedSubject}
      grade={grade}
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
      totalDurationFormatted={`${Math.round((numQuestions * timePerQuestion) / 60)}m`}
      handleStartQuiz={handleStartQuiz}
      t={t}
      topicSource={topicSource}
      onSourceChange={setTopicSource}
      onChapterUploaded={handleChapterUploaded}
      uploadedChapterName={uploadedChapterName}
      onClearUploadedChapter={handleClearUploadedChapter}
      sessionId={sessionId}
      onToast={onToast}
      onBackToHub={() => setIsSoloSetupActive(false)}
      customTopicChips={customTopicChips}
      onAddCustomTopic={onAddCustomTopic}
      onRemoveCustomTopic={onRemoveCustomTopic}
      subjectSuggestions={subjectSuggestions}
      plannerTasksCount={plannerTasksCount}
      activeDayPlan={activeDayPlan}
    />
  );
};
