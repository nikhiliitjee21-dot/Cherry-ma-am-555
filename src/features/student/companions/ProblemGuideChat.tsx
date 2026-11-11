import React, { useRef, useState } from "react";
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

  const activeChapterTitle =
    initialTopic || (typeof chapters?.[0] === "string" ? chapters[0] : chapters?.[0]?.name);

  const innerChat = (
    <div className="flex-1 w-full h-full min-h-0 overflow-hidden flex flex-col bg-slate-50 text-slate-800 relative">
      <ProblemGuideHeader
        grade={grade}
        subject={subject}
        onClose={onClose}
        onClearChat={clearChat}
        onSelectSubjectPrompt={handleSendMessage}
        onStartVoice={() => handleStartTaraVoiceDiscussion("")}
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

      <div className="bg-white shrink-0 pb-[max(0.6rem,env(safe-area-inset-bottom))]">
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

  if (embedded) {
    return (
      <div
        ref={containerRef}
        className="w-full max-w-4xl mx-auto h-[700px] sm:h-[760px] my-2 font-sans select-none flex flex-col relative rounded-3xl border border-slate-200/90 shadow-lg overflow-hidden"
      >
        {innerChat}
        {modals}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="flex-1 w-full h-full min-h-0 flex flex-col bg-slate-50 text-slate-800 overflow-hidden font-sans relative"
    >
      {innerChat}
      {modals}
    </div>
  );
};

export default ProblemGuideChat;
