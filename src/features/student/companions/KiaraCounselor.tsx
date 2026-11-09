import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { GuidedBoxBreathingModal } from "../../../components/GuidedBoxBreathingModal";
import { SmartAdaptiveRoutine } from "../../../components/SmartAdaptiveRoutine";
import { MnemonicStudio } from "../../../components/MnemonicStudio";
import {
  PerformanceAnalytics,
  SentimentInfo,
  ChatMessage,
  KiaraCounselorProps,
} from "./types";
import { CounselorHeader } from "../../../components/counselor/CounselorHeader";
import { CounselorTabsBar, CounselorTabType } from "../../../components/counselor/CounselorTabsBar";
import { CounselorChatFeed } from "../../../components/counselor/CounselorChatFeed";
import { CounselorInputBar } from "../../../components/counselor/CounselorInputBar";
import { ExamAnxietyTab } from "../../../components/counselor/ExamAnxietyTab";
import { useCounselorState } from "../../../components/counselor/useCounselorState";

export type { PerformanceAnalytics, SentimentInfo, ChatMessage, KiaraCounselorProps };

export const KiaraCounselor: React.FC<KiaraCounselorProps> = ({
  studentName,
  grade,
  subject,
  board = "CBSE",
  mediumOfLearning = "Hinglish",
  analytics,
  onNavigateToClassroom,
  onStartVoiceCall,
  onClose,
  defaultFullScreen = false,
}) => {
  const [activeQuickTab, setActiveQuickTab] = useState<CounselorTabType>("chat");
  const [isFullScreen, setIsFullScreen] = useState<boolean>(defaultFullScreen);

  const {
    messages,
    inputText,
    setInputText,
    isLoading,
    copiedId,
    showBreathingModal,
    setShowBreathingModal,
    breathingTriggerReason,
    setBreathingTriggerReason,
    promptCategory,
    setPromptCategory,
    currentMood,
    chatContainerRef,
    quickPrompts,
    handleSendMessage,
    handleStartLiveDiscussion,
    copyToClipboard,
  } = useCounselorState({
    studentName,
    grade,
    subject,
    board,
    mediumOfLearning,
    analytics,
    onStartVoiceCall,
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isFullScreen) {
        setIsFullScreen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isFullScreen]);

  const counselorContent = (
    <div
      ref={chatContainerRef}
      className="fixed inset-0 z-[999999] w-screen w-full h-[100dvh] h-screen max-w-none max-h-none rounded-none shadow-none border-0 overflow-hidden flex flex-col bg-slate-50 text-slate-800 font-sans"
    >
      <CounselorHeader
        studentName={studentName}
        grade={grade}
        board={board}
        currentMood={currentMood}
        onOpenBreathingModal={() => {
          setBreathingTriggerReason(currentMood.moodLabel || "Stress Relief Reset");
          setShowBreathingModal(true);
        }}
        onStartVoiceCall={onStartVoiceCall}
        onClose={onClose}
      />

      <CounselorTabsBar
        activeQuickTab={activeQuickTab}
        setActiveQuickTab={setActiveQuickTab}
      />

      {/* TAB 1: Counseling & Mindset Chat */}
      {activeQuickTab === "chat" && (
        <div className="flex-1 flex flex-col min-h-0 relative z-10 w-full bg-slate-50">
          <CounselorChatFeed
            chatContainerRef={chatContainerRef}
            messages={messages}
            studentName={studentName}
            copiedId={copiedId}
            isLoading={isLoading}
            onCopy={copyToClipboard}
            onLiveDiscuss={handleStartLiveDiscussion}
            onTriggerBreathing={(lbl) => {
              setBreathingTriggerReason(lbl);
              setShowBreathingModal(true);
            }}
          />

          <CounselorInputBar
            inputText={inputText}
            setInputText={setInputText}
            isLoading={isLoading}
            onSendMessage={handleSendMessage}
            subject={subject}
            promptCategory={promptCategory}
            setPromptCategory={setPromptCategory}
            quickPrompts={quickPrompts}
            onOpenBreathingModal={() => {
              setBreathingTriggerReason(currentMood.moodLabel || "1-Min Stress Relief Reset");
              setShowBreathingModal(true);
            }}
          />
        </div>
      )}

      {/* TAB 2: Smart Adaptive Routine & Pomodoro */}
      {activeQuickTab === "routine" && (
        <div className="flex-1 overflow-y-auto p-3 sm:p-5 bg-gradient-to-b from-[#f8fafc] via-[#f1f5f9] to-[#f8fafc] relative z-10 text-left">
          <div className="max-w-4xl mx-auto">
            <SmartAdaptiveRoutine
              studentName={studentName}
              grade={grade}
              subject={subject}
              board={board}
              onNavigateToClassroom={onNavigateToClassroom}
              onStartVoiceCall={onStartVoiceCall}
              onAskKiaraCustomRoutine={(query) => {
                setActiveQuickTab("chat");
                handleSendMessage(query);
              }}
            />
          </div>
        </div>
      )}

      {/* TAB 3: AI Mnemonic Studio */}
      {activeQuickTab === "mnemonics" && (
        <div className="flex-1 overflow-y-auto p-3 sm:p-5 bg-gradient-to-b from-[#f8fafc] via-[#f1f5f9] to-[#f8fafc] relative z-10 text-left">
          <div className="max-w-4xl mx-auto">
            <MnemonicStudio
              studentName={studentName}
              grade={grade}
              board={board}
              subject={subject}
              onAskKiaraInChat={(query) => {
                setActiveQuickTab("chat");
                handleSendMessage(query);
              }}
              onStartVoiceCall={onStartVoiceCall}
            />
          </div>
        </div>
      )}

      {/* TAB 4: Exam Anxiety Shield */}
      {activeQuickTab === "mindset" && (
        <ExamAnxietyTab
          onOpenBreathingModal={() => {
            setBreathingTriggerReason("Mindset & Exam Phobia Shield");
            setShowBreathingModal(true);
          }}
          onAskKiaraExamStress={() => {
            setActiveQuickTab("chat");
            handleSendMessage(`Kiara, mujhe abhi exam phobia se deal karne ke liye personal counseling chahiye.`);
          }}
        />
      )}

      <GuidedBoxBreathingModal
        isOpen={showBreathingModal}
        onClose={() => setShowBreathingModal(false)}
        studentName={studentName}
        triggerReason={breathingTriggerReason}
        onStartVoiceCall={(prompt) => {
          if (onStartVoiceCall) {
            onStartVoiceCall(prompt);
          } else {
            setActiveQuickTab("chat");
            handleSendMessage(prompt);
          }
        }}
      />
    </div>
  );

  if (typeof document !== "undefined") {
    return createPortal(counselorContent, document.body);
  }
  return counselorContent;
};

export default KiaraCounselor;
