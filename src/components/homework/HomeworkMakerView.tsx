import React from "react";
import { createPortal } from "react-dom";
import { RefreshCw } from "lucide-react";
import { ImageCropRotateModal } from "../ImageCropRotateModal";
import { HomeworkMakerProps } from "./homeworkTypes";
import { useHomeworkChat } from "./useHomeworkChat";
import { HomeworkHeader } from "./HomeworkHeader";
import { HomeworkMessageBubble } from "./HomeworkMessageBubble";
import { HomeworkInputBar } from "./HomeworkInputBar";

export const HomeworkMakerView: React.FC<HomeworkMakerProps> = (props) => {
  const {
    studentName,
    grade,
    board = "CBSE",
    addToast,
    onClose,
  } = props;

  const {
    messages,
    inputText,
    setInputText,
    selectedImage,
    imagePreview,
    homeworkFormat,
    setHomeworkFormat,
    isLoading,
    copiedId,
    speakingMessageId,
    showMenu,
    setShowMenu,
    rawImageForCrop,
    setRawImageForCrop,
    fileInputRef,
    cameraInputRef,
    chatBottomRef,
    containerRef,
    handleGallerySelect,
    handleCameraSelect,
    handleCropComplete,
    handleCropCancel,
    removeAttachedImage,
    handleSendMessage,
    copyToClipboard,
    handleSpeechPlayback,
    clearChat,
  } = useHomeworkChat(props);

  const chatContent = (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-[999999] bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-0 sm:p-4 overflow-hidden font-sans"
    >
      <div className="w-full max-w-md sm:max-w-lg h-[100dvh] sm:h-[92vh] sm:rounded-3xl sm:border sm:border-slate-200/90 shadow-2xl overflow-hidden flex flex-col bg-slate-50 text-slate-800 relative">
        {/* Header */}
        <HomeworkHeader
          grade={grade}
          board={board}
          subject={props.subject}
          onClose={onClose}
          showMenu={showMenu}
          setShowMenu={setShowMenu}
          onClearChat={clearChat}
        />

        {/* Chat Messages Canvas */}
        <div 
          className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3.5 text-left relative bg-slate-50"
          style={{
            backgroundImage: `radial-gradient(rgba(121, 106, 239, 0.08) 0.5px, transparent 0.5px)`,
            backgroundSize: '20px 20px',
          }}
        >
          {/* Security / Quality Header Badge */}
          <div className="flex justify-center my-1">
            <span className="bg-indigo-50/90 border border-indigo-100 text-indigo-800 text-[10px] font-sans font-medium px-3 py-1 rounded-full shadow-2xs uppercase tracking-wider text-center max-w-md">
              🔒 Powered by **Cherry AI Homework Engine** • Ready for school copy
            </span>
          </div>

          {messages.map((msg) => (
            <HomeworkMessageBubble
              key={msg.id}
              msg={msg}
              studentName={studentName}
              copiedId={copiedId}
              speakingMessageId={speakingMessageId}
              onCopy={copyToClipboard}
              onSpeech={handleSpeechPlayback}
            />
          ))}

          {/* Loading Indicator */}
          {isLoading && (
            <div className="flex items-center justify-start my-2">
              <div className="bg-white border border-slate-200/90 rounded-2xl rounded-tl-none p-3 px-4 flex items-center space-x-2 text-xs text-slate-800 shadow-sm">
                <RefreshCw className="w-4 h-4 text-[#796AEF] animate-spin" />
                <span className="font-semibold text-[#796AEF] animate-pulse">
                  Cherry Homework Maker is writing school copy solution...
                </span>
              </div>
            </div>
          )}

          <div ref={chatBottomRef} />
        </div>

        {/* Input Bar */}
        <HomeworkInputBar
          imagePreview={imagePreview}
          selectedImage={selectedImage}
          homeworkFormat={homeworkFormat}
          setHomeworkFormat={setHomeworkFormat}
          inputText={inputText}
          setInputText={setInputText}
          isLoading={isLoading}
          onSendMessage={() => handleSendMessage()}
          onOpenCrop={(src) => setRawImageForCrop(src)}
          onRemoveAttachedImage={removeAttachedImage}
          fileInputRef={fileInputRef}
          cameraInputRef={cameraInputRef}
          onGallerySelect={handleGallerySelect}
          onCameraSelect={handleCameraSelect}
          onHintClick={() => addToast("Pro tip: You can paste math equations or textbook photos! 📐", "info")}
        />
      </div>

      {/* Image Crop & Rotate Modal Overlay */}
      {rawImageForCrop && (
        <ImageCropRotateModal
          rawImageSrc={rawImageForCrop}
          onCropComplete={handleCropComplete}
          onCancel={handleCropCancel}
          addToast={addToast}
        />
      )}
    </div>
  );

  if (typeof document !== "undefined") {
    return createPortal(chatContent, document.body);
  }
  return chatContent;
};
