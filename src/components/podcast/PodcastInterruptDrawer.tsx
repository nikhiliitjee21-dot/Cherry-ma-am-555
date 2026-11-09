/**
 * PodcastInterruptDrawer.tsx
 * Interactive Doubt Drawer for NotebookLM-style "Join the Conversation"
 * Domain: Student Audio Overview Player
 */
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Mic,
  MicOff,
  Send,
  X,
  Sparkles,
  Play,
  Pause,
  RotateCcw,
  Loader2,
  Volume2,
  VolumeX,
  CheckCircle2,
} from "lucide-react";
import { PodcastSegment, PodcastInterruptionTurn } from "../../types";
import { askPodcastDoubt } from "../../services/podcastService";

export interface PodcastInterruptDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onResumePodcast: () => void;
  onDoubtAnswered?: (turn: PodcastInterruptionTurn) => void;
  currentSegment?: PodcastSegment;
  mentorName?: string;
  topicTitle?: string;
  hostPair?: string;
  language?: string;
}

export const PodcastInterruptDrawer: React.FC<PodcastInterruptDrawerProps> = ({
  isOpen,
  onClose,
  onResumePodcast,
  onDoubtAnswered,
  currentSegment,
  mentorName = "Cherry Ma'am",
  topicTitle = "Physics",
  hostPair = "cherry_riya",
  language = "Hinglish",
}) => {
  const [doubtText, setDoubtText] = useState<string>("");
  const [isListening, setIsListening] = useState<boolean>(false);
  const [speechSupported, setSpeechSupported] = useState<boolean>(true);
  const [isResolving, setIsResolving] = useState<boolean>(false);
  const [resolvedAnswer, setResolvedAnswer] = useState<{
    question: string;
    answerText: string;
    audioBase64?: string;
    mimeType?: string;
    durationSec?: number;
  } | null>(null);

  const [isPlayingAnswerAudio, setIsPlayingAnswerAudio] = useState<boolean>(false);

  const recognitionRef = useRef<any>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const audioPlayerRef = useRef<HTMLAudioElement | null>(null);

  // Initialize SpeechRecognition on mount
  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setSpeechSupported(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = "en-IN";

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event: any) => {
        let transcript = "";
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          transcript += event.results[i][0].transcript;
        }
        if (transcript.trim()) {
          setDoubtText(transcript);
        }
      };

      recognition.onerror = (err: any) => {
        console.warn("[PodcastInterruptDrawer] Speech recognition error:", err);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    } catch (e) {
      console.warn("[PodcastInterruptDrawer] Speech recognition init failed:", e);
      setSpeechSupported(false);
    }

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch (_) {}
      }
      stopAnswerAudio();
    };
  }, []);

  const stopAnswerAudio = () => {
    if (audioPlayerRef.current) {
      try {
        audioPlayerRef.current.pause();
        audioPlayerRef.current.currentTime = 0;
      } catch (_) {}
      audioPlayerRef.current = null;
    }
    setIsPlayingAnswerAudio(false);
  };

  // Reset state when opened or closed
  useEffect(() => {
    if (isOpen) {
      setDoubtText("");
      setIsListening(false);
      setResolvedAnswer(null);
      setIsResolving(false);
      stopAnswerAudio();
      setTimeout(() => {
        inputRef.current?.focus();
      }, 150);
    } else {
      if (recognitionRef.current && isListening) {
        try {
          recognitionRef.current.stop();
        } catch (_) {}
      }
      stopAnswerAudio();
    }
  }, [isOpen]);

  const toggleVoiceInput = () => {
    if (!recognitionRef.current) return;
    if (isListening) {
      try {
        recognitionRef.current.stop();
      } catch (_) {}
      setIsListening(false);
    } else {
      try {
        setDoubtText("");
        recognitionRef.current.start();
      } catch (err) {
        console.warn("[PodcastInterruptDrawer] Mic start failed:", err);
      }
    }
  };

  const handleQuickChip = (prompt: string) => {
    setDoubtText(prompt);
    inputRef.current?.focus();
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const clean = doubtText.trim();
    if (!clean || isResolving) return;

    if (recognitionRef.current && isListening) {
      try {
        recognitionRef.current.stop();
      } catch (_) {}
      setIsListening(false);
    }

    setIsResolving(true);
    stopAnswerAudio();

    try {
      const res = await askPodcastDoubt({
        topic: topicTitle,
        currentTurnText: currentSegment?.text,
        doubtText: clean,
        mentorName,
        hostPair,
        language,
      });

      const answerData = {
        question: clean,
        answerText: res.answerText,
        audioBase64: res.audioBase64,
        mimeType: res.mimeType || "audio/wav",
        durationSec: res.durationSec,
      };

      setResolvedAnswer(answerData);

      // Record to history turn
      const newTurn: PodcastInterruptionTurn = {
        id: `turn_${Date.now()}`,
        question: clean,
        answer: res.answerText,
        speaker: "student",
        timestamp: Date.now(),
        audioUrl: res.audioBase64 ? `data:${res.mimeType || "audio/wav"};base64,${res.audioBase64}` : undefined,
      };
      onDoubtAnswered?.(newTurn);

      // Auto-play mentor's synthesized voice response if audio is present
      if (res.audioBase64) {
        try {
          const audio = new Audio(`data:${res.mimeType || "audio/wav"};base64,${res.audioBase64}`);
          audioPlayerRef.current = audio;
          audio.onplay = () => setIsPlayingAnswerAudio(true);
          audio.onended = () => setIsPlayingAnswerAudio(false);
          audio.onerror = () => setIsPlayingAnswerAudio(false);
          audio.play().catch((playErr) => {
            console.warn("[PodcastInterruptDrawer] Autoplay audio notice:", playErr);
          });
        } catch (audioErr) {
          console.warn("[PodcastInterruptDrawer] Audio instantiation failed:", audioErr);
        }
      }
    } catch (err) {
      console.error("[PodcastInterruptDrawer] Doubt submission failed:", err);
    } finally {
      setIsResolving(false);
    }
  };

  const toggleAnswerAudioPlayback = () => {
    if (!resolvedAnswer?.audioBase64) return;
    if (isPlayingAnswerAudio) {
      stopAnswerAudio();
    } else {
      try {
        const audio = new Audio(`data:${resolvedAnswer.mimeType || "audio/wav"};base64,${resolvedAnswer.audioBase64}`);
        audioPlayerRef.current = audio;
        audio.onplay = () => setIsPlayingAnswerAudio(true);
        audio.onended = () => setIsPlayingAnswerAudio(false);
        audio.onerror = () => setIsPlayingAnswerAudio(false);
        audio.play().catch(() => setIsPlayingAnswerAudio(false));
      } catch (_) {}
    }
  };

  const handleResumeAndClose = () => {
    stopAnswerAudio();
    onResumePodcast();
  };

  const quickPrompts = [
    { label: "💡 Explain with real-life analogy", text: "Can you explain this with a simple real-life analogy?" },
    { label: "⚠️ What's the exam trap here?", text: "What is the most common exam trap or mistake students make in this concept?" },
    { label: "🔄 Repeat this point simply", text: "Can you re-explain this exact point in simpler words?" },
    { label: "📐 How to use in numericals?", text: "How do I apply this concept when solving exam numericals?" },
  ];

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        id="podcast-interrupt-drawer-backdrop"
        className="absolute inset-0 z-40 bg-slate-950/60 backdrop-blur-xs flex flex-col justify-end"
      >
        <motion.div
          id="podcast-interrupt-drawer-panel"
          initial={{ y: "100%", opacity: 0.8 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "100%", opacity: 0 }}
          transition={{ type: "spring", damping: 28, stiffness: 320 }}
          className="bg-white rounded-t-3xl border-t border-slate-200 shadow-2xl p-4 sm:p-5 max-h-[90%] flex flex-col space-y-3.5 overflow-y-auto"
        >
          {/* TOP DRAWER BAR */}
          <div className="flex items-center justify-between pb-1 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center font-bold text-base shadow-2xs">
                ✋
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 leading-tight">
                  Join the Conversation
                </h4>
                <p className="text-[10px] text-slate-500 font-medium">
                  {resolvedAnswer ? `${mentorName}'s In-Character Explanation` : `Ask ${mentorName} a doubt right now`}
                </p>
              </div>
            </div>

            <button
              id="close-interrupt-drawer-btn"
              type="button"
              onClick={handleResumeAndClose}
              className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition cursor-pointer"
              title="Close & Resume"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* VIEW 1: RESOLVING / THINKING STATE */}
          {isResolving && (
            <div className="py-8 px-4 flex flex-col items-center justify-center text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 shadow-sm">
                <Loader2 className="w-6 h-6 animate-spin text-[#796AEF]" />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-bold text-slate-900">
                  {mentorName} is formulating the answer...
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Analyzing current podcast context & synthesizing natural audio voice
                </p>
              </div>
            </div>
          )}

          {/* VIEW 2: RESOLVED ANSWER CARD WITH VOICE PLAYBACK */}
          {!isResolving && resolvedAnswer && (
            <div className="space-y-3">
              {/* STUDENT QUESTION RECAP */}
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[11px] flex items-start gap-2">
                <span className="font-bold text-slate-500 shrink-0 mt-0.2">You asked:</span>
                <p className="font-medium text-slate-800 italic">
                  "{resolvedAnswer.question}"
                </p>
              </div>

              {/* MENTOR ANSWER BUBBLE */}
              <div className="p-3.5 rounded-2xl bg-gradient-to-br from-indigo-50/80 via-purple-50/50 to-indigo-50/80 border border-indigo-200/90 shadow-2xs space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-white border border-indigo-200 flex items-center justify-center text-sm shadow-2xs">
                      👩‍🏫
                    </div>
                    <div>
                      <span className="text-xs font-extrabold text-indigo-950 block leading-tight">
                        {mentorName}
                      </span>
                      <span className="text-[9.5px] text-[#796AEF] font-semibold">
                        Master Teacher Audio
                      </span>
                    </div>
                  </div>

                  {resolvedAnswer.audioBase64 && (
                    <button
                      type="button"
                      onClick={toggleAnswerAudioPlayback}
                      className="px-2.5 py-1 rounded-xl bg-white hover:bg-indigo-50 text-[#796AEF] border border-indigo-200 font-bold text-[10.5px] flex items-center gap-1 shadow-2xs transition cursor-pointer"
                    >
                      {isPlayingAnswerAudio ? (
                        <>
                          <Pause className="w-3 h-3 fill-current" />
                          <span>Stop Voice</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-3 h-3" />
                          <span>Play Voice</span>
                        </>
                      )}
                    </button>
                  )}
                </div>

                <p className="text-slate-800 text-xs sm:text-sm font-medium leading-relaxed">
                  {resolvedAnswer.answerText}
                </p>

                {isPlayingAnswerAudio && (
                  <div className="flex items-center gap-1.5 pt-1 text-[10px] text-[#796AEF] font-semibold animate-pulse">
                    <span className="w-2 h-2 rounded-full bg-[#796AEF]" />
                    <span>Speaking in-character audio...</span>
                  </div>
                )}
              </div>

              {/* ACTIONS AFTER ANSWER: RESUME PODCAST */}
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setResolvedAnswer(null)}
                  className="py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Ask Another Doubt</span>
                </button>

                <button
                  type="button"
                  onClick={handleResumeAndClose}
                  id="resume-podcast-after-answer-btn"
                  className="py-2 px-4 rounded-xl bg-[#796AEF] hover:bg-indigo-700 text-white font-extrabold text-xs flex items-center gap-1.5 transition shadow-md shadow-indigo-100 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Resume Podcast (पॉडकास्ट जारी रखें)</span>
                </button>
              </div>
            </div>
          )}

          {/* VIEW 3: INITIAL INPUT FORM */}
          {!isResolving && !resolvedAnswer && (
            <>
              {/* CURRENT CONTEXT PILL */}
              {currentSegment && (
                <div className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200/80 text-[11px] flex items-start gap-2">
                  <span className="text-amber-700 shrink-0 font-bold mt-0.5">Paused at:</span>
                  <p className="text-amber-950 font-medium line-clamp-2 italic">
                    "{currentSegment.text}"
                  </p>
                </div>
              )}

              {/* VOICE & TEXT INPUT AREA */}
              <form onSubmit={handleSubmit} className="space-y-2.5">
                <div className="relative flex items-center">
                  <input
                    ref={inputRef}
                    type="text"
                    value={doubtText}
                    onChange={(e) => setDoubtText(e.target.value)}
                    placeholder={
                      isListening
                        ? "Listening... Speak your question now..."
                        : `Ask ${mentorName} anything about this topic...`
                    }
                    disabled={isResolving}
                    className={`w-full py-3 pl-3.5 pr-22 text-xs sm:text-sm bg-slate-50 border rounded-2xl outline-hidden transition ${
                      isListening
                        ? "border-amber-400 ring-2 ring-amber-100 bg-amber-50/30"
                        : "border-slate-200 focus:border-[#796AEF] focus:ring-2 focus:ring-indigo-100"
                    }`}
                  />

                  <div className="absolute right-1.5 flex items-center gap-1">
                    {speechSupported && (
                      <button
                        type="button"
                        onClick={toggleVoiceInput}
                        disabled={isResolving}
                        id="podcast-mic-trigger-btn"
                        title={isListening ? "Stop Listening" : "Speak your doubt"}
                        className={`p-2 rounded-xl transition cursor-pointer ${
                          isListening
                            ? "bg-rose-500 text-white animate-pulse shadow-md shadow-rose-200"
                            : "bg-slate-200/80 hover:bg-amber-100 text-slate-700 hover:text-amber-900"
                        }`}
                      >
                        {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                      </button>
                    )}

                    <button
                      type="submit"
                      disabled={!doubtText.trim() || isResolving}
                      id="podcast-send-doubt-btn"
                      title="Ask Doubt"
                      className="p-2 rounded-xl bg-[#796AEF] hover:bg-indigo-700 disabled:opacity-40 text-white transition shadow-sm cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {isListening && (
                  <p className="text-[10.5px] text-amber-800 font-medium flex items-center gap-1 animate-pulse px-1">
                    <span className="w-2 h-2 rounded-full bg-amber-500" />
                    Listening to your voice... Tap mic again when finished.
                  </p>
                )}
              </form>

              {/* QUICK PROMPT CHIPS */}
              <div className="space-y-1.5 pt-1">
                <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-[#796AEF]" /> Quick 1-Tap Questions:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {quickPrompts.map((chip, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleQuickChip(chip.text)}
                      className="py-1.5 px-2.5 rounded-xl bg-slate-50 hover:bg-indigo-50/70 border border-slate-200/80 hover:border-indigo-200 text-slate-700 hover:text-[#796AEF] text-left text-[11px] font-medium transition cursor-pointer flex items-center justify-between"
                    >
                      <span>{chip.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* BOTTOM ACTIONS: RESUME OR CANCEL */}
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={handleResumeAndClose}
                  id="resume-podcast-from-drawer-btn"
                  className="py-2 px-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Resume Podcast (पॉडकास्ट जारी रखें)</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSubmit()}
                  disabled={!doubtText.trim() || isResolving}
                  className="py-2 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-extrabold text-xs flex items-center gap-1.5 transition shadow-sm disabled:opacity-40 cursor-pointer"
                >
                  <span>Ask {mentorName}</span>
                  <Sparkles className="w-3.5 h-3.5" />
                </button>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
