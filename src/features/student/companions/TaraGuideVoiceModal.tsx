import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  X,
  Mic,
  MicOff,
  Volume2,
  Bot,
  PhoneOff,
  PhoneCall,
  Sparkles,
} from "lucide-react";
import { TaraGuideVoiceModalProps } from "./types";
import { useTaraGuideLiveSession } from "../../../hooks/useTaraGuideLiveSession";

export type { TaraGuideVoiceModalProps };

export const TaraGuideVoiceModal: React.FC<TaraGuideVoiceModalProps> = ({
  isOpen,
  onClose,
  studentName = "Student",
  grade = "Class 10",
  board = "CBSE",
  subject = "Science",
  problemText = "Let's discuss this problem step-by-step.",
  replyContext = "",
  autoStart = true,
}) => {
  const [toastMsg, setToastMsg] = useState<{ text: string; type: "info" | "success" | "error" } | null>(null);

  const showToast = (text: string, type: "info" | "success" | "error") => {
    setToastMsg({ text, type });
    setTimeout(() => {
      setToastMsg((prev) => (prev?.text === text ? null : prev));
    }, 3500);
  };

  const {
    state,
    userVolume,
    taraVolume,
    userTranscript,
    taraTranscript,
    isMuted,
    toggleMute,
    connect,
    disconnect,
  } = useTaraGuideLiveSession({
    studentName,
    grade,
    board,
    subject,
    problemText,
    replyContext,
    onToast: showToast,
  });

  useEffect(() => {
    if (isOpen && autoStart && state === "disconnected") {
      const timer = setTimeout(() => {
        connect();
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen, autoStart]);

  if (!isOpen) return null;

  const handleClose = () => {
    disconnect();
    onClose();
  };

  const isSpeaking = state === "speaking";
  const isListening = state === "listening";
  const isConnecting = state === "connecting";
  const isIdle = state === "idle";

  // Dynamic visualizer pulse scaling
  const taraScale = Math.min(1.8, 1 + taraVolume * 10);
  const userScale = Math.min(1.6, 1 + userVolume * 12);

  const modalContent = (
    <div className="fixed inset-0 z-[999999] bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-hidden font-sans">
      <div className="bg-white rounded-3xl max-w-md sm:max-w-lg w-full border border-slate-200/90 shadow-2xl overflow-hidden flex flex-col max-h-[92vh] text-slate-900 relative">
        {/* Header */}
        <div className="px-5 py-3.5 bg-gradient-to-r from-indigo-700 via-[#796AEF] to-indigo-600 text-white flex items-center justify-between shrink-0 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/20 border border-white/30 text-white flex items-center justify-center text-lg">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-sm font-bold flex items-center gap-1.5">
                <span>Tara Ma'am 1-on-1 Voice Guide</span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-full bg-white/20 text-white font-bold">LIVE</span>
              </h3>
              <p className="text-[11px] text-indigo-100">{grade} • {subject} • Socratic Voice</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
            title="Close voice discussion"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Toast alert banner */}
        {toastMsg && (
          <div className={`px-4 py-2 text-xs font-medium text-center shrink-0 ${
            toastMsg.type === "error" ? "bg-rose-50 text-rose-700 border-b border-rose-200" :
            toastMsg.type === "success" ? "bg-emerald-50 text-emerald-700 border-b border-emerald-200" :
            "bg-indigo-50 text-indigo-700 border-b border-indigo-200"
          }`}>
            {toastMsg.text}
          </div>
        )}

        {/* Visual Pulse Orb Arena */}
        <div className="p-6 sm:p-8 flex flex-col items-center justify-center gap-5 bg-gradient-to-b from-slate-50 to-white flex-1 overflow-y-auto">
          <div className="relative flex items-center justify-center py-4">
            {/* Outer pulsating audio aura */}
            {isSpeaking && (
              <div
                className="absolute rounded-full bg-indigo-500/20 transition-transform duration-100 ease-out"
                style={{
                  width: `${140 * taraScale}px`,
                  height: `${140 * taraScale}px`,
                }}
              />
            )}
            {isListening && (
              <div
                className="absolute rounded-full bg-emerald-500/20 transition-transform duration-100 ease-out"
                style={{
                  width: `${130 * userScale}px`,
                  height: `${130 * userScale}px`,
                }}
              />
            )}

            {/* Core Orb */}
            <div
              className={`w-24 h-24 sm:w-28 sm:h-28 rounded-full flex items-center justify-center transition-all shadow-xl relative z-10 ${
                isSpeaking
                  ? "bg-[#796AEF] text-white ring-4 ring-indigo-300 shadow-indigo-500/30"
                  : isListening
                  ? "bg-emerald-600 text-white ring-4 ring-emerald-300 shadow-emerald-500/30"
                  : isConnecting
                  ? "bg-amber-500 text-white animate-pulse shadow-amber-500/20"
                  : "bg-slate-100 text-slate-700 border border-slate-200"
              }`}
            >
              {isSpeaking ? (
                <Volume2 className="w-10 h-10 animate-pulse" />
              ) : isListening ? (
                <Mic className="w-10 h-10 animate-bounce" />
              ) : isConnecting ? (
                <Sparkles className="w-10 h-10 animate-spin" />
              ) : (
                <Bot className="w-10 h-10 text-slate-600" />
              )}
            </div>
          </div>

          <div className="text-center space-y-1">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-600 block">
              {isSpeaking
                ? "🎙️ Tara Ma'am is speaking..."
                : isListening
                ? "👂 Listening to you (Socratic Audio)..."
                : isConnecting
                ? "⚡ Connecting to Gemini Live..."
                : isIdle
                ? "🟢 Tara is online. Speak whenever you're ready!"
                : "🔴 Tap Reconnect to resume."}
            </span>
            <span className="text-[11px] text-slate-400 block font-sans">
              Natural spoken Hinglish/English step-by-step guidance
            </span>
          </div>

          {/* Real-Time Live Transcript Cards */}
          <div className="w-full space-y-2.5 max-h-44 overflow-y-auto">
            {taraTranscript.text && (
              <div className="p-3 rounded-2xl bg-indigo-50/70 border border-indigo-200/80 text-xs text-indigo-950 leading-relaxed text-left shadow-2xs">
                <span className="font-bold text-[#796AEF] block text-[11px] mb-0.5">
                  Tara Ma'am:
                </span>
                {taraTranscript.text}
              </div>
            )}

            {userTranscript.text && (
              <div className="p-2.5 rounded-2xl bg-slate-100 border border-slate-200 text-xs text-slate-800 leading-relaxed text-left shadow-2xs">
                <span className="font-bold text-slate-600 block text-[11px] mb-0.5">
                  You ({studentName}):
                </span>
                {userTranscript.text}
              </div>
            )}

            {!taraTranscript.text && !userTranscript.text && (
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-500 text-center">
                Preparing Socratic voice discussion for your numerical step...
              </div>
            )}
          </div>

          {/* Interactive Controls Bar */}
          <div className="w-full pt-2 flex items-center justify-center gap-3">
            {state === "disconnected" ? (
              <button
                type="button"
                onClick={connect}
                className="px-5 py-2.5 rounded-2xl bg-[#796AEF] hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-2 shadow-md cursor-pointer active:scale-95 transition-all"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Start Live Voice</span>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={toggleMute}
                  className={`p-3 rounded-2xl border transition-all cursor-pointer ${
                    isMuted
                      ? "bg-amber-50 text-amber-700 border-amber-300"
                      : "bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200"
                  }`}
                  title={isMuted ? "Unmute microphone" : "Mute microphone"}
                >
                  {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                </button>

                <button
                  type="button"
                  onClick={handleClose}
                  className="px-5 py-3 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center gap-2 shadow-md cursor-pointer active:scale-95 transition-all"
                >
                  <PhoneOff className="w-4 h-4" />
                  <span>End Discussion</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  if (typeof document !== "undefined") {
    return createPortal(modalContent, document.body);
  }
  return modalContent;
};

export default TaraGuideVoiceModal;
