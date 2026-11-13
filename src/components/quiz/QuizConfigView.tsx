import React, { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ExtractedTopicItem } from "./quizTypes";
import { QuizConfigTopicSelector } from "./QuizConfigTopicSelector";
import { QuizSubjectSelector } from "./QuizSubjectSelector";
import { QuizParameterDeck } from "./QuizParameterDeck";
import { QuizStepIndicator, QuizWizardStep } from "./QuizStepIndicator";
import { QuizTopicSource } from "./QuizTopicSourceToggle";
import { UploadQuizChapterResult } from "../../services/quizDocumentService";

interface QuizConfigViewProps {
  selectedSubject: string;
  setSelectedSubject: (subj: string) => void;
  grade: string;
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
  totalDurationFormatted: string;
  handleStartQuiz: () => void;
  t: any;
  topicSource?: QuizTopicSource;
  onSourceChange?: (source: QuizTopicSource) => void;
  onChapterUploaded?: (result: UploadQuizChapterResult) => void;
  uploadedChapterName?: string | null;
  onClearUploadedChapter?: () => void;
  sessionId?: string | null;
  onToast?: (text: string, type: "success" | "info" | "error") => void;
  onBackToHub?: () => void;
  customTopicChips?: string[];
  onAddCustomTopic?: (topic: string) => void;
  onRemoveCustomTopic?: (topic: string) => void;
  subjectSuggestions?: string[];
  plannerTasksCount?: number;
  activeDayPlan?: any;
}

export const QuizConfigView: React.FC<QuizConfigViewProps> = ({
  selectedSubject,
  setSelectedSubject,
  grade,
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
  totalDurationFormatted,
  handleStartQuiz,
  t,
  topicSource,
  onSourceChange,
  onChapterUploaded,
  uploadedChapterName,
  onClearUploadedChapter,
  sessionId,
  onToast,
  onBackToHub,
  customTopicChips = [],
  onAddCustomTopic,
  onRemoveCustomTopic,
  subjectSuggestions = [],
  plannerTasksCount = 0,
  activeDayPlan
}) => {
  const [currentStep, setCurrentStep] = useState<QuizWizardStep>(1);

  const canNavigateToStep = (step: QuizWizardStep): boolean => {
    if (step === 1) return true;
    if (step === 2) return Boolean(selectedSubject);
    if (step === 3) return selectedTopicIndices.length > 0;
    return false;
  };

  return (
    <div className="space-y-3.5 py-1 animate-fade-in text-[#1E293B]">
      {/* 1. Progressive 3-Step Indicator Header */}
      <QuizStepIndicator
        currentStep={currentStep}
        onSelectStep={setCurrentStep}
        canNavigateToStep={canNavigateToStep}
      />

      {/* STEP 1: Subject & Syllabus Selection */}
      {currentStep === 1 && (
        <div className="space-y-3 animate-fade-in">
          <QuizSubjectSelector
            selectedSubject={selectedSubject}
            setSelectedSubject={setSelectedSubject}
            grade={grade}
            totalTopics={extractedTopics.length}
            selectedCount={selectedTopicIndices.length}
          />

          <button
            type="button"
            onClick={() => setCurrentStep(2)}
            className="w-full min-h-[48px] py-3 px-4 rounded-xl bg-[#796AEF] hover:bg-[#6858E0] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer active:scale-[0.99]"
          >
            <span>Continue to Topics ({extractedTopics.length} Available)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* STEP 2: Topics Selection */}
      {currentStep === 2 && (
        <div className="space-y-3 animate-fade-in">
          <QuizConfigTopicSelector
            extractedTopics={extractedTopics}
            selectedTopicIndices={selectedTopicIndices}
            handleToggleTopic={handleToggleTopic}
            handleSelectAllTopics={handleSelectAllTopics}
            handleSelectDiscussedOnly={handleSelectDiscussedOnly}
            handleSelectActiveTopicOnly={handleSelectActiveTopicOnly}
            selectedSubject={selectedSubject}
            topicSource={topicSource}
            onSourceChange={onSourceChange}
            onChapterUploaded={onChapterUploaded}
            uploadedChapterName={uploadedChapterName}
            onClearUploadedChapter={onClearUploadedChapter}
            sessionId={sessionId}
            onToast={onToast}
            customTopicChips={customTopicChips}
            onAddCustomTopic={onAddCustomTopic}
            onRemoveCustomTopic={onRemoveCustomTopic}
            subjectSuggestions={subjectSuggestions}
            plannerTasksCount={plannerTasksCount}
            activeDayPlan={activeDayPlan}
          />

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              onClick={() => setCurrentStep(1)}
              className="min-h-[46px] py-2.5 px-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer active:scale-[0.99]"
            >
              <ArrowLeft className="w-4 h-4 text-slate-500" />
              <span>Back to Subject</span>
            </button>

            <button
              type="button"
              disabled={selectedTopicIndices.length === 0}
              onClick={() => setCurrentStep(3)}
              className={`min-h-[46px] py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-xs ${
                selectedTopicIndices.length > 0
                  ? "bg-[#796AEF] hover:bg-[#6858E0] text-white cursor-pointer active:scale-[0.99]"
                  : "bg-slate-200 text-slate-400 cursor-not-allowed opacity-60"
              }`}
            >
              <span>
                {topicSource === "upload" && selectedTopicIndices.length === 0
                  ? "Upload Chapter First"
                  : "Next: Parameters"}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: Parameters & Launch Deck */}
      {currentStep === 3 && (
        <div className="space-y-3 animate-fade-in">
          <button
            type="button"
            onClick={() => setCurrentStep(2)}
            className="w-full min-h-[42px] py-2 px-3 rounded-xl border border-slate-200/80 bg-white hover:bg-slate-50 text-slate-600 text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-slate-500" />
            <span>Change Topics ({selectedTopicIndices.length} Selected)</span>
          </button>

          <QuizParameterDeck
            numQuestions={numQuestions}
            setNumQuestions={setNumQuestions}
            timePerQuestion={timePerQuestion}
            setTimePerQuestion={setTimePerQuestion}
            examLevel={examLevel}
            setExamLevel={setExamLevel}
            difficulty={difficulty}
            setDifficulty={setDifficulty}
            totalDurationFormatted={totalDurationFormatted}
            selectedTopicsCount={selectedTopicIndices.length}
            handleStartQuiz={handleStartQuiz}
            t={t}
            selectedSubject={selectedSubject}
          />
        </div>
      )}
    </div>
  );
};
