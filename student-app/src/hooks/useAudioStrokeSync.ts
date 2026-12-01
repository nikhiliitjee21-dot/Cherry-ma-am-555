import { useRef, useCallback, useState, useEffect } from 'react';
import { UKEL_AUDIO } from '../constants/ukelBoardTheme';

export interface UseAudioStrokeSyncOptions {
  audioMode?: 'native_session' | 'standalone_tts'; // 'native_session': Cherry Ma'am real Web Audio (mute robot TTS); 'standalone_tts': fallback browser TTS
  onWordBoundary?: (charIndex: number, word: string) => void;
  onSentenceComplete?: () => void;
  defaultSpeakingRateWpm?: number; // default: 135 wpm (typical clear teacher cadence)
  getAudioClock?: () => {
    currentTime: number;
    playedTimeSeconds: number;
    bufferedAheadSeconds: number;
    totalQueuedSeconds: number;
    isAudioActive: boolean;
  };
  externalSpeechVolume?: number; // 0 to 1 smoothed RMS volume from live session
}

export interface AudioSyncMetrics {
  isSpeaking: boolean;
  currentSpeechEnergy: number; // 0 to 1 RMS energy
  spokenCharProgress: number;  // 0 to 100%
}

/**
 * Audio-Visual Voice + Pen Synchronizer Hook
 * Connects TTS audio playback / Web Audio hardware clocks with notebook handwriting strokes.
 */
export function useAudioStrokeSync(options: UseAudioStrokeSyncOptions = {}) {
  const {
    audioMode = 'native_session',
    onWordBoundary,
    onSentenceComplete,
    defaultSpeakingRateWpm = 135,
    getAudioClock,
    externalSpeechVolume,
  } = options;

  const [metrics, setMetrics] = useState<AudioSyncMetrics>({
    isSpeaking: false,
    currentSpeechEnergy: 0,
    spokenCharProgress: 0,
  });

  // Hardware clock & RMS energy binding in native session
  useEffect(() => {
    if (audioMode !== 'native_session') return;

    let animId: number;
    const updateFromHardwareClock = () => {
      if (getAudioClock) {
        const clock = getAudioClock();
        setMetrics((prev) => {
          const isAct = clock.isAudioActive;
          const energy = externalSpeechVolume ?? (isAct ? 0.7 : 0);
          if (prev.isSpeaking !== isAct || Math.abs(prev.currentSpeechEnergy - energy) > 0.1) {
            return {
              ...prev,
              isSpeaking: isAct,
              currentSpeechEnergy: energy,
            };
          }
          return prev;
        });
      } else if (externalSpeechVolume !== undefined) {
        const isSpeaking = externalSpeechVolume > 0.05;
        setMetrics((prev) => ({
          ...prev,
          isSpeaking,
          currentSpeechEnergy: externalSpeechVolume,
        }));
      }
      animId = requestAnimationFrame(updateFromHardwareClock);
    };

    animId = requestAnimationFrame(updateFromHardwareClock);
    return () => cancelAnimationFrame(animId);
  }, [audioMode, externalSpeechVolume, getAudioClock]);

  const chimeAudioRef = useRef<HTMLAudioElement | null>(null);
  const activeUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animFrameRef = useRef<number | null>(null);

  // Initialize chime audio element
  useEffect(() => {
    const audio = new Audio(UKEL_AUDIO.stepCompletionChime);
    audio.volume = 0.4;
    chimeAudioRef.current = audio;

    return () => {
      audio.pause();
      chimeAudioRef.current = null;
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  /**
   * Plays subtle step-completion chime
   */
  const playStepChime = useCallback(() => {
    if (chimeAudioRef.current) {
      try {
        chimeAudioRef.current.currentTime = 0;
        chimeAudioRef.current.play().catch((err) => {
          console.debug('[AudioStrokeSync] Chime autoplay held by browser policy:', err);
        });
      } catch (e) {
        console.debug('[AudioStrokeSync] Error playing chime:', e);
      }
    }
  }, []);

  /**
   * Calculates ideal character delay based on punctuation and speaking rate
   */
  const computeNaturalCharDelay = useCallback(
    (char: string, nextChar?: string): number => {
      // Natural pauses for Indian classroom teaching rhythm
      if (char === '.' || char === '?' || char === '!') {
        return 420; // Sentence end pause
      }
      if (char === ',' || char === ';' || char === ':') {
        return 220; // Phrase pause
      }
      if (char === '\n') {
        return 250; // Newline pause
      }
      if (char === ' ') {
        return 75;  // Space pause
      }
      // Mathematical symbols cadence
      if (char === '=' || char === '+' || char === '-' || char === '*' || char === '/') {
        return 120;
      }
      // Standard letters (average ~135 WPM = ~27ms per char)
      const baseMs = Math.round((60 * 1000) / (defaultSpeakingRateWpm * 5));
      return Math.max(20, Math.min(60, baseMs));
    },
    [defaultSpeakingRateWpm]
  );

  /**
   * Synchronize speech synthesis with handwriting for a given text
   */
  const speakWithStrokeSync = useCallback(
    (
      text: string,
      onProgressChar?: (charIndex: number) => void
    ): Promise<void> => {
      // In native_session mode, Cherry Ma'am's real voice is already streamed via Web Audio / PCM!
      // Do NOT invoke browser speech synthesis to prevent double audio clash.
      if (audioMode === 'native_session') {
        setMetrics((prev) => ({ ...prev, isSpeaking: true }));
        return Promise.resolve();
      }

      return new Promise<void>((resolve) => {
        if (!('speechSynthesis' in window)) {
          console.warn('[AudioStrokeSync] SpeechSynthesis not supported in this browser');
          resolve();
          return;
        }

        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        activeUtteranceRef.current = utterance;

        utterance.rate = 0.95; // Slightly slower, clear educator pace
        utterance.pitch = 1.05;

        // Try to pick Hindi/English (Indian English / Hinglish voice)
        const voices = window.speechSynthesis.getVoices();
        const preferredVoice =
          voices.find((v) => v.lang === 'en-IN' || v.lang === 'hi-IN') ||
          voices.find((v) => v.lang.startsWith('en')) ||
          null;

        if (preferredVoice) {
          utterance.voice = preferredVoice;
        }

        setMetrics((prev) => ({ ...prev, isSpeaking: true }));

        utterance.onboundary = (event) => {
          if (event.name === 'word') {
            const charIdx = event.charIndex;
            const word = text.slice(charIdx).split(/\s+/)[0] || '';
            const progress = text.length > 0 ? (charIdx / text.length) * 100 : 0;

            setMetrics((prev) => ({
              ...prev,
              spokenCharProgress: Math.round(progress),
              currentSpeechEnergy: 0.6 + Math.random() * 0.3,
            }));

            onWordBoundary?.(charIdx, word);
            onProgressChar?.(charIdx);
          }
        };

        utterance.onend = () => {
          setMetrics({
            isSpeaking: false,
            currentSpeechEnergy: 0,
            spokenCharProgress: 100,
          });
          activeUtteranceRef.current = null;
          onSentenceComplete?.();
          resolve();
        };

        utterance.onerror = (err) => {
          console.debug('[AudioStrokeSync] Speech utterance error:', err);
          setMetrics({
            isSpeaking: false,
            currentSpeechEnergy: 0,
            spokenCharProgress: 100,
          });
          activeUtteranceRef.current = null;
          resolve();
        };

        window.speechSynthesis.speak(utterance);
      });
    },
    [audioMode, onSentenceComplete, onWordBoundary]
  );

  /**
   * Stop active speech immediately (for student interruption)
   */
  const stopSpeech = useCallback(() => {
    if (activeUtteranceRef.current && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      activeUtteranceRef.current = null;
    }
    setMetrics({
      isSpeaking: false,
      currentSpeechEnergy: 0,
      spokenCharProgress: 0,
    });
  }, []);

  return {
    metrics,
    playStepChime,
    computeNaturalCharDelay,
    speakWithStrokeSync,
    stopSpeech,
  };
}
