import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PhoneOff, PhoneCall, AlertCircle } from "lucide-react";
import { useKiaraLiveSession } from "../../../hooks/useKiaraLiveSession";
import { GuidedBoxBreathingModal } from "../../../components/GuidedBoxBreathingModal";
import { VoiceModalHeader } from "../../../components/counselor/voice/VoiceModalHeader";
import { VoiceEmotionSensorCard } from "../../../components/counselor/voice/VoiceEmotionSensorCard";
import { VoiceOrbVisualizer } from "../../../components/counselor/voice/VoiceOrbVisualizer";
import { VoiceTopicGuidanceGrid } from "../../../components/counselor/voice/VoiceTopicGuidanceGrid";
import { useVoiceSentiment } from "../../../components/counselor/voice/useVoiceSentiment";
import { KiaraLiveVoiceModalProps } from "./types";

export type { KiaraLiveVoiceModalProps };

export const KiaraLiveVoiceModal: React.FC<KiaraLiveVoiceModalProps> = ({
  isOpen,
  onClose,
  studentName = "",
  grade = "Class 10",
  board = "CBSE",
  subject = "Mathematics",
  lowestMetric = { name: "Accuracy", score: 45, icon: "🎯" },
  performanceData,
  initialDiscussionTopic,
  autoStart,
}) => {
  const [toastMessage, setToastMessage] = useState<{
    text: string;
    type: "info" | "success" | "error";
  } | null>(null);

  const handleToast = (text: string, type: "info" | "success" | "error") => {
    setToastMessage({ text, type });
    setTimeout(() => {
      setToastMessage((prev) => (prev?.text === text ? null : prev));
    }, 4000);
  };

  const [showBreathingModal, setShowBreathingModal] = useState<boolean>(false);

  const {
    state,
    userVolume,
    kiaraVolume,
    userTranscript,
    kiaraTranscript,
    connect,
    disconnect,
    sendTopicPrompt,
  } = useKiaraLiveSession({
    onToast: handleToast,
    studentName,
    grade,
    board,
    subject,
    performanceData,
    initialTopicPrompt: initialDiscussionTopic,
  });

  const { detectedSentiment } = useVoiceSentiment(userTranscript.text);

  useEffect(() => {
    if (isOpen && autoStart && state === "disconnected") {
      const timer = setTimeout(() => {
        connect(initialDiscussionTopic);
      }, 350);
      return () => clearTimeout(timer);
    }
  }, [isOpen, autoStart]);

  if (!isOpen) return null;

  const isActive = state !== "disconnected" && state !== "connecting" && state !== "error";
  const userVolScale = Math.min(2.2, 1 + userVolume * 15);
  const kiaraVolScale = Math.min(2.2, 1 + kiaraVolume * 15);

  const handleClose = () => {
    disconnect();
    onClose();
  };

  return (
    <AnimatePresence>
      <div key="kiara-live-voice-backdrop" className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-fade-in font-sans">
        <div className="relative w-full max-w-xl bg-white border border-slate-200/90 rounded-3xl overflow-hidden shadow-2xl text-slate-900 flex flex-col max-h-[92vh]">
          <VoiceModalHeader
            studentName={studentName}
            grade={grade}
            board={board}
            lowestMetric={lowestMetric}
            onClose={handleClose}
          />

          <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3.5 overflow-y-auto relative bg-slate-50/70">
            <AnimatePresence>
              {toastMessage && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="bg-indigo-50 border border-indigo-200 p-2.5 rounded-xl flex items-center space-x-2 text-xs text-indigo-900 shadow-xs font-medium"
                >
                  <AlertCircle className="w-4 h-4 text-indigo-600 shrink-0" />
                  <span className="flex-1 text-left">{toastMessage.text}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Session Status Bar */}
            <div className="bg-white border border-slate-200 rounded-2xl px-4 py-2 flex items-center justify-between text-left shadow-xs">
              <div className="flex items-center gap-2.5">
                <span
                  className={`w-3 h-3 rounded-full ${
                    state === "speaking"
                      ? "bg-[#796AEF] animate-bounce shadow-[0_0_8px_rgba(121,106,239,0.7)]"
                      : state === "listening"
                      ? "bg-emerald-500 animate-ping shadow-[0_0_8px_rgba(16,185,129,0.7)]"
                      : isActive
                      ? "bg-emerald-500"
                      : "bg-slate-400"
                  }`}
                />
                <span className="text-xs font-mono font-bold text-slate-700 uppercase tracking-wide">
                  {state === "disconnected" && "Offline • Click Start Call to speak with Kiara"}
                  {state === "connecting" && "Establishing Live Audio Stream..."}
                  {state === "idle" && "Ready • Speak directly into your Mic"}
                  {state === "listening" && "Listening to your voice..."}
                  {state === "speaking" && "Kiara is speaking..."}
                  {state === "error" && "Connection error"}
                </span>
              </div>
              <span className="text-[10px] font-mono text-[#796AEF] font-bold uppercase tracking-wider hidden sm:inline bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded-md">
                Gemini Audio Live
              </span>
            </div>

            <VoiceEmotionSensorCard
              detectedSentiment={detectedSentiment}
              onOpenBreathingModal={() => setShowBreathingModal(true)}
            />

            <VoiceOrbVisualizer
              state={state}
              isActive={isActive}
              userVolScale={userVolScale}
              kiaraVolScale={kiaraVolScale}
            />

            {/* Live Caption / Transcript Box */}
            {(userTranscript.text || kiaraTranscript.text) && (
              <div className="bg-white border border-slate-200 rounded-2xl p-3.5 text-left space-y-1.5 max-h-28 overflow-y-auto shadow-xs">
                {userTranscript.text && (
                  <p className="text-xs text-slate-700 font-sans leading-snug">
                    <strong className="text-indigo-600 font-mono">You:</strong> {userTranscript.text}
                  </p>
                )}
                {kiaraTranscript.text && (
                  <p className="text-xs text-slate-800 font-sans leading-snug">
                    <strong className="text-[#796AEF] font-mono">Kiara:</strong> {kiaraTranscript.text}
                  </p>
                )}
              </div>
            )}

            {/* Active Topic Banner */}
            {initialDiscussionTopic && (
              <div className="bg-indigo-50/85 border border-indigo-200 rounded-2xl p-3 text-left shadow-xs space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-indigo-600 animate-ping shrink-0" />
                    <span className="text-[10px] font-mono font-black text-indigo-700 uppercase tracking-wider">
                      Live Chat Discussion Topic 🎙️
                    </span>
                  </div>
                  <span className="text-[9px] bg-white text-indigo-700 border border-indigo-200 px-2 py-0.5 rounded-md font-sans font-bold shadow-2xs">
                    Reply Synced
                  </span>
                </div>
                <p className="text-xs text-slate-800 font-sans font-medium line-clamp-2 italic">
                  "{initialDiscussionTopic.replace(/^Kiara, aapne chat me mujhe ye advice di: "/, "").replace(/\. Mujhe is baare me aapse live voice me discuss karna hai.*$/, "")}"
                </p>
              </div>
            )}

            {/* Guidance Pills */}
            <VoiceTopicGuidanceGrid
              isActive={isActive}
              performanceData={performanceData}
              lowestMetric={lowestMetric}
              grade={grade}
              subject={subject}
              onSendTopicPrompt={sendTopicPrompt}
            />

            {/* Call Action Controls */}
            <div className="pt-2 border-t border-slate-200 flex flex-col items-center justify-center space-y-2">
              {isActive ? (
                <button
                  type="button"
                  onClick={disconnect}
                  className="w-full bg-rose-600 hover:bg-rose-700 text-white font-mono text-xs font-bold py-3.5 rounded-2xl flex items-center justify-center space-x-2 transition-all shadow-md shadow-rose-200 active:scale-[0.98] cursor-pointer"
                >
                  <PhoneOff className="w-4 h-4 stroke-[2.5]" />
                  <span>END VOICE CALL WITH KIARA</span>
                </button>
              ) : (
                <button
                  type="button"
                  disabled={state === "connecting"}
                  onClick={() => connect(initialDiscussionTopic)}
                  className="w-full bg-[#796AEF] hover:bg-[#6857e6] text-white font-mono text-xs sm:text-sm font-bold py-3.5 rounded-2xl flex items-center justify-center space-x-2 transition-all shadow-md shadow-indigo-200 hover:shadow-lg hover:shadow-indigo-300 active:scale-[0.98] cursor-pointer disabled:opacity-50"
                >
                  <PhoneCall className="w-4 h-4 stroke-[2.5]" />
                  <span>
                    {initialDiscussionTopic
                      ? "START LIVE DISCUSSION WITH KIARA 🎙️"
                      : "START LIVE CALL WITH KIARA 🌸"}
                  </span>
                </button>
              )}

              <p className="text-[9.5px] font-mono text-slate-500 text-center font-medium">
                🔒 Confidential & encrypted voice counseling • Powered by Gemini Live API
              </p>
            </div>
          </div>
        </div>

        <GuidedBoxBreathingModal
          isOpen={showBreathingModal}
          onClose={() => setShowBreathingModal(false)}
          studentName={studentName}
          triggerReason={detectedSentiment.label}
          onStartVoiceCall={(prompt) => {
            if (!isActive) {
              connect(prompt);
            } else {
              sendTopicPrompt(prompt);
            }
          }}
        />
      </div>
    </AnimatePresence>
  );
};

export default KiaraLiveVoiceModal;
