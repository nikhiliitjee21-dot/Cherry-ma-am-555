import React, { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { ImageCropRotateModal } from "../../../components/ImageCropRotateModal";
import { TaraGuideFloatingVoiceBar } from "./TaraGuideFloatingVoiceBar";
import { ProblemGuideChatProps } from "./types";
import { ProblemGuideHeader } from "../../../components/guide/ProblemGuideHeader";
import { ProblemGuideMessageBubble } from "../../../components/guide/ProblemGuideMessageBubble";
import { ProblemGuideInputBar } from "../../../components/guide/ProblemGuideInputBar";
import { SocraticHintLadder } from "../../../components/guide/SocraticHintLadder";
import { ChapterNumericalsDrawer } from "../../../components/guide/ChapterNumericalsDrawer";
import { RoughWorkScratchpad } from "../../../components/guide/RoughWorkScratchpad";
import { GuideQuickReplyChips } from "../../../components/guide/GuideQuickReplyChips";
import { useProblemGuideChat } from "../../../components/guide/useProblemGuideChat";

export type { ProblemGuideChatProps };

export const ProblemGuideChat: React.FC<ProblemGuideChatProps> = ({
  studentName,
  grade,
  subject = "Mathematics",
  board = "CBSE",
  mediumOfLearning = "Hinglish",
  addToast,
  onClose,
  embedded = false,
  defaultFullScreen = true,
  activeDocument,
  chapters,
  initialTopic,
}) => {
  const [isFullscreen, setIsFullscreen] = useState(defaultFullScreen);
  const [numericalsDrawerOpen, setNumericalsDrawerOpen] = useState(false);
  const [roughWorkOpen, setRoughWorkOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const {
    messages,
    inputText,
    setInputText,
    selectedImage,
    imagePreview,
    isLoading,
    copiedId,
    speakingMessageId,
    taraVoiceModalOpen,
    setTaraVoiceModalOpen,
    activeVoiceReplyContext,
    activeVoiceProblemText,
    rawImageForCrop,
    fileInputRef,
    cameraInputRef,
    chatBottomRef,
    handleGallerySelect,
    handleCameraSelect,
    handleCropComplete,
    handleCropCancel,
    removeAttachedImage,
    handleSendMessage,
    copyToClipboard,
    clearChat,
    handleSpeechPlayback,
    handleStartTaraVoiceDiscussion,
  } = useProblemGuideChat({
    studentName,
    grade,
    subject,
    board,
    mediumOfLearning,
    addToast,
  });

  const isModal = !embedded || isFullscreen;

  const activeChapterTitle =
    initialTopic || (typeof chapters?.[0] === "string" ? chapters[0] : chapters?.[0]?.name);

  const innerChat = (
    <div
      className={`w-full overflow-hidden flex flex-col bg-slate-50 text-slate-800 relative ${
        isFullscreen
          ? "w-full h-full h-[100dvh] max-w-none rounded-none border-0 shadow-none"
          : isModal
          ? "max-w-2xl sm:max-w-3xl lg:max-w-4xl h-[100dvh] sm:h-[95vh] sm:rounded-3xl sm:border sm:border-slate-200/90 shadow-2xl"
          : "h-full rounded-3xl border border-slate-200/90 shadow-lg"
      }`}
    >
      <ProblemGuideHeader
        grade={grade}
        subject={subject}
        onClose={onClose}
        onClearChat={clearChat}
        onSelectSubjectPrompt={handleSendMessage}
        onStartVoice={() => handleStartTaraVoiceDiscussion("")}
        isFullscreen={isFullscreen}
        onToggleFullscreen={() => setIsFullscreen((prev) => !prev)}
        onOpenNumericalsDrawer={() => setNumericalsDrawerOpen(true)}
        activeChapterName={activeChapterTitle}
        onOpenRoughWork={() => setRoughWorkOpen(true)}
      />

      <SocraticHintLadder messages={messages} />

      {/* Chat Messages Body */}
      <div
        className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-4 relative w-full"
        style={{
          backgroundImage: `radial-gradient(rgba(121, 106, 239, 0.08) 0.5px, transparent 0.5px)`,
          backgroundSize: "20px 20px",
        }}
      >
        <div className="max-w-4xl mx-auto w-full space-y-4">
          <AnimatePresence>
            {messages.map((msg, mIdx) => (
              <ProblemGuideMessageBubble
                key={`guide-msg-${mIdx}-${msg.id || mIdx}`}
                msg={msg}
                copiedId={copiedId}
                isSpeaking={speakingMessageId === msg.id}
                onCopy={copyToClipboard}
                onStartTaraVoiceDiscussion={handleStartTaraVoiceDiscussion}
                onToggleSpeak={handleSpeechPlayback}
              />
            ))}
          </AnimatePresence>

          {isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-start"
            >
              <div className="bg-white rounded-2xl rounded-tl-none p-3.5 border border-slate-200/90 shadow-sm flex items-center gap-2.5">
                <div className="w-6 h-6 rounded-full bg-indigo-50 text-[#796AEF] border border-indigo-200 flex items-center justify-center text-xs animate-spin">
                  🧭
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                    Analyzing & Breaking Down Problem...
                    <span className="flex gap-0.5">
                      <span className="w-1 h-1 bg-[#796AEF] rounded-full animate-ping" />
                      <span className="w-1 h-1 bg-[#796AEF] rounded-full animate-ping delay-75" />
                      <span className="w-1 h-1 bg-[#796AEF] rounded-full animate-ping delay-150" />
                    </span>
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono">
                    Extracting Given, To Find & Core Concept...
                  </span>
                </div>
              </div>
            </motion.div>
          )}

          <div ref={chatBottomRef} />
        </div>
      </div>

      {/* Smart Quick-Reply Suggestion Chips */}
      <div className="bg-white/90 border-t border-slate-200/60 shrink-0">
        <div className="max-w-4xl mx-auto w-full px-3 py-1">
          <GuideQuickReplyChips
            lastMessage={messages.length > 0 ? messages[messages.length - 1] : null}
            isLoading={isLoading}
            onSelectPrompt={handleSendMessage}
            onOpenRoughWork={() => setRoughWorkOpen(true)}
            onClearChat={clearChat}
          />
        </div>
      </div>

      <div className="bg-white shrink-0">
        <div className="max-w-4xl mx-auto w-full">
          <ProblemGuideInputBar
            inputText={inputText}
            setInputText={setInputText}
            isLoading={isLoading}
            selectedImage={selectedImage}
            imagePreview={imagePreview}
            onSendMessage={handleSendMessage}
            onGallerySelect={handleGallerySelect}
            onCameraSelect={handleCameraSelect}
            onRemoveAttachedImage={removeAttachedImage}
            fileInputRef={fileInputRef}
            cameraInputRef={cameraInputRef}
          />
        </div>
      </div>

      {/* Non-Blocking Floating Live Voice Bar */}
      {taraVoiceModalOpen && (
        <TaraGuideFloatingVoiceBar
          isOpen={taraVoiceModalOpen}
          onClose={() => setTaraVoiceModalOpen(false)}
          studentName={studentName}
          grade={grade}
          board={board}
          subject={subject}
          problemText={activeVoiceProblemText}
          replyContext={activeVoiceReplyContext}
          autoStart={true}
          onSyncVoiceToChat={(summary) => handleSendMessage(summary)}
        />
      )}
    </div>
  );

  const modals = (
    <>
      {rawImageForCrop && (
        <ImageCropRotateModal
          rawImageSrc={rawImageForCrop}
          onCropComplete={handleCropComplete}
          onCancel={handleCropCancel}
          addToast={addToast}
        />
      )}

      <ChapterNumericalsDrawer
        isOpen={numericalsDrawerOpen}
        onClose={() => setNumericalsDrawerOpen(false)}
        activeSubject={subject}
        activeDocumentName={activeDocument?.filename || activeDocument?.name}
        onSelectProblem={(text) => handleSendMessage(text)}
      />

      <RoughWorkScratchpad
        isOpen={roughWorkOpen}
        onClose={() => setRoughWorkOpen(false)}
        onInsertToChat={(text) => handleSendMessage(text)}
      />
    </>
  );

  if (isModal) {
    const modalWrapper = (
      <div
        ref={containerRef}
        className={
          isFullscreen
            ? "fixed inset-0 z-[999999] bg-slate-50 flex flex-col p-0 overflow-hidden font-sans w-screen h-[100dvh]"
            : "fixed inset-0 z-[999999] bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-0 sm:p-4 overflow-hidden font-sans"
        }
      >
        {innerChat}
        {modals}
      </div>
    );

    if (typeof document !== "undefined") {
      return createPortal(modalWrapper, document.body);
    }
    return modalWrapper;
  }

  return (
    <div
      ref={containerRef}
      className="w-full max-w-4xl mx-auto h-[700px] sm:h-[760px] my-2 font-sans select-none flex flex-col relative"
    >
      {innerChat}
      {modals}
    </div>
  );
};

export default ProblemGuideChat;
