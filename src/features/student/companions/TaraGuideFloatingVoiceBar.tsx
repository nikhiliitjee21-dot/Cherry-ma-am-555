import React, { useState, useEffect } from "react";
import {
  Mic,
  MicOff,
  PhoneOff,
  PhoneCall,
  Volume2,
  Sparkles,
  ChevronUp,
  ChevronDown,
  Bot,
  MessageSquare,
} from "lucide-react";
import { useTaraGuideLiveSession, TaraLiveState } from "../../../hooks/useTaraGuideLiveSession";

export interface TaraGuideFloatingVoiceBarProps {
  isOpen: boolean;
  onClose: () => void;
  studentName?: string;
  grade?: string;
  board?: string;
  subject?: string;
  problemText?: string;
  replyContext?: string;
  autoStart?: boolean;
  onSyncVoiceToChat?: (voiceSummary: string) => void;
}

export const TaraGuideFloatingVoiceBar: React.FC<TaraGuideFloatingVoiceBarProps> = ({
  isOpen,
  onClose,
  studentName = "Student",
  grade = "Class 10",
  board = "CBSE",
  subject = "Science",
  problemText = "Let's discuss this problem step-by-step.",
  replyContext = "",
  autoStart = true,
  onSyncVoiceToChat,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [toastMsg, setToastMsg] = useState<{ text: string; type: "info" | "success" | "error" } | null>(null);

  const showToast = (text: string, type: "info" | "success" | "error") => {
    setToastMsg({ text, type });
    setTimeout(() => {
      setToastMsg((prev) => (prev?.text === text ? null : prev));
    }, 3000);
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
      }, 250);
      return () => clearTimeout(timer);
    }
  }, [isOpen, autoStart]);

  if (!isOpen) return null;

  const handleEndCall = () => {
    // If live discussion took place, sync key summary into the chat history
    if (onSyncVoiceToChat && (taraTranscript.text || userTranscript.text)) {
      const summary =
        `[🎙️ Voice Discussion Notes with Tara Ma'am]:\n` +
        (userTranscript.text ? `You asked: "${userTranscript.text}"\n` : "") +
        (taraTranscript.text ? `Tara Ma'am explained: "${taraTranscript.text}"` : "");
      onSyncVoiceToChat(summary);
    }
    disconnect();
    onClose();
  };

  const isSpeaking = state === "speaking";
  const isListening = state === "listening";
  const isConnecting = state === "connecting";
  const isIdle = state === "idle";

  // Visual pulse scale
  const taraScale = Math.min(1.4, 1 + taraVolume * 6);
  const userScale = Math.min(1.4, 1 + userVolume * 8);

  const latestSubtitle =
    taraTranscript.text ||
    userTranscript.text ||
    (isConnecting
      ? "Connecting to Tara Ma'am's live voice..."
      : isSpeaking
      ? "Tara Ma'am is speaking..."
      : isListening
      ? "Listening... Speak your doubt or answer"
      : isIdle
      ? "Tara Ma'am is listening. Speak whenever ready!"
      : "Live Voice Discussion Active");

  return (
    <div className="absolute bottom-20 left-3 right-3 sm:left-auto sm:right-6 sm:w-[420px] z-50 transition-all duration-300 font-sans select-none animate-in fade-in slide-in-from-bottom-4 duration-300">
      {/* Toast Alert Pill */}
      {toastMsg && (
        <div
          className={`mb-2 px-3 py-1 rounded-full text-xs font-semibold text-center shadow-md animate-in fade-in duration-200 ${
            toastMsg.type === "error"
              ? "bg-rose-600 text-white"
              : toastMsg.type === "success"
              ? "bg-emerald-600 text-white"
              : "bg-indigo-600 text-white"
          }`}
        >
          {toastMsg.text}
        </div>
      )}

      {/* Main Floating Card */}
      <div className="bg-slate-900/95 backdrop-blur-md text-white rounded-3xl border border-indigo-400/30 shadow-2xl overflow-hidden flex flex-col transition-all">
        {/* Compact Voice Bar (Always visible) */}
        <div className="px-3.5 py-2.5 flex items-center justify-between gap-2.5">
          {/* Pulsing Avatar / Audio Orb */}
          <div className="relative flex items-center justify-center shrink-0">
            {isSpeaking && (
              <span
                className="absolute w-9 h-9 rounded-full bg-indigo-500/40 animate-ping"
                style={{ transform: `scale(${taraScale})` }}
              />
            )}
            {isListening && (
              <span
                className="absolute w-9 h-9 rounded-full bg-emerald-500/40 animate-ping"
                style={{ transform: `scale(${userScale})` }}
              />
            )}
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shadow-md transition-all relative z-10 ${
                isSpeaking
                  ? "bg-gradient-to-tr from-indigo-600 to-[#796AEF] text-white ring-2 ring-indigo-400"
                  : isListening
                  ? "bg-gradient-to-tr from-emerald-600 to-emerald-400 text-white ring-2 ring-emerald-300"
                  : isConnecting
                  ? "bg-amber-500 text-white animate-pulse"
                  : "bg-slate-800 text-slate-300 border border-slate-700"
              }`}
            >
              {isSpeaking ? (
                <Volume2 className="w-4 h-4 animate-pulse" />
              ) : isListening ? (
                <Mic className="w-4 h-4 animate-bounce" />
              ) : isConnecting ? (
                <Sparkles className="w-4 h-4 animate-spin" />
              ) : (
                <Bot className="w-4 h-4" />
              )}
            </div>
            <span
              className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-slate-900 ${
                state === "disconnected" ? "bg-rose-500" : "bg-emerald-400 animate-pulse"
              }`}
            />
          </div>

          {/* Subtitle & Status Details */}
          <div
            className="flex-1 min-w-0 cursor-pointer text-left"
            onClick={() => setIsExpanded(!isExpanded)}
            title="Click to view live transcript subtitles"
          >
            <div className="flex items-center gap-1.5 leading-none">
              <span className="text-[11px] font-bold text-white tracking-wide truncate">
                Tara Ma'am
              </span>
              <span className="text-[9px] font-mono px-1.5 py-0.2 rounded-full bg-indigo-500/30 text-indigo-300 font-semibold uppercase">
                {isSpeaking ? "Speaking" : isListening ? "Listening" : isConnecting ? "Connecting" : "Live"}
              </span>
            </div>
            <p className="text-[11px] text-slate-300 truncate mt-1 leading-tight font-sans">
              {latestSubtitle}
            </p>
          </div>

          {/* Action Controls */}
          <div className="flex items-center gap-1.5 shrink-0">
            {state !== "disconnected" && (
              <button
                type="button"
                onClick={toggleMute}
                className={`p-2 rounded-xl transition-all cursor-pointer ${
                  isMuted
                    ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                    : "bg-white/10 hover:bg-white/20 text-slate-200"
                }`}
                title={isMuted ? "Unmute microphone" : "Mute microphone"}
              >
                {isMuted ? <MicOff className="w-4 h-4 text-amber-300" /> : <Mic className="w-4 h-4" />}
              </button>
            )}

            <button
              type="button"
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 transition-colors cursor-pointer"
              title={isExpanded ? "Collapse subtitles" : "Expand subtitles"}
            >
              {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
            </button>

            {state === "disconnected" ? (
              <button
                type="button"
                onClick={connect}
                className="px-3 py-1.5 bg-[#796AEF] hover:bg-indigo-600 active:scale-95 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md cursor-pointer transition-all"
                title="Reconnect Voice"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Reconnect</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleEndCall}
                className="p-2 rounded-xl bg-rose-600 hover:bg-rose-700 active:scale-95 text-white transition-all cursor-pointer shadow-md"
                title="End Voice Discussion"
              >
                <PhoneOff className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Expanded Transcript Tray (Only when toggled open) */}
        {isExpanded && (
          <div className="px-4 py-3 bg-slate-950/80 border-t border-slate-800 text-xs space-y-2 max-h-48 overflow-y-auto text-left">
            <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono pb-1 border-b border-slate-800/80">
              <span className="flex items-center gap-1">
                <MessageSquare className="w-3 h-3 text-[#796AEF]" />
                Live Subtitles (रीयल-टाइम आवाज़ संवाद)
              </span>
              <span className="text-emerald-400 font-semibold">● Audio Active</span>
            </div>

            {taraTranscript.text && (
              <div className="p-2.5 rounded-xl bg-indigo-950/60 border border-indigo-500/30 text-indigo-100 leading-relaxed shadow-2xs">
                <span className="text-[10px] font-bold text-[#796AEF] block font-mono">
                  Tara Ma'am:
                </span>
                {taraTranscript.text}
              </div>
            )}

            {userTranscript.text && (
              <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 leading-relaxed shadow-2xs">
                <span className="text-[10px] font-bold text-slate-400 block font-mono">
                  You ({studentName}):
                </span>
                {userTranscript.text}
              </div>
            )}

            {!taraTranscript.text && !userTranscript.text && (
              <p className="text-[11px] text-slate-500 italic text-center py-2">
                Listening to audio... The conversation subtitles will appear here in real-time.
              </p>
            )}

            {(taraTranscript.text || userTranscript.text) && onSyncVoiceToChat && (
              <button
                type="button"
                onClick={() => {
                  const summary =
                    `[🎙️ Voice Discussion Notes with Tara Ma'am]:\n` +
                    (userTranscript.text ? `You asked: "${userTranscript.text}"\n` : "") +
                    (taraTranscript.text ? `Tara Ma'am explained: "${taraTranscript.text}"` : "");
                  onSyncVoiceToChat(summary);
                  showToast("Voice notes added to chat! 📋", "success");
                }}
                className="w-full mt-2 py-1.5 px-3 bg-indigo-600/70 hover:bg-indigo-600 active:scale-95 text-white rounded-xl text-[11px] font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-2xs"
              >
                <span>Pin Notes to Chat 📌</span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TaraGuideFloatingVoiceBar;
