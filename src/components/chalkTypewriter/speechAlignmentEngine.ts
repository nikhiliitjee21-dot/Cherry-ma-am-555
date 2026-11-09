/**
 * speechAlignmentEngine.ts
 * Adaptive Latency Buffer & Audio Stream Word Synchronization Engine
 * Aligned with Cherry-Ma-am-3 speech-to-chalkboard alignment.
 *
 * Computes the character index in currentTarget matching the last spoken phrase or term
 * in the real-time audio stream (latestSpeech) within a safe forward search window,
 * strictly bounded by the active sub-beat target boundary to prevent forward-leaking.
 *
 * Strict < 100 LOC, 100% modular.
 */

import { HINGLISH_SYNONYMS } from "./hinglishDict";
import { AudioPlaybackClockSnapshot } from "../../hooks/live-session/playbackClock";

export function findSpeechAlignmentIndex(
  currentTarget: string,
  currentIndex: number,
  latestSpeech?: string,
  maxAllowedTargetIndex?: number,
  audioClock?: AudioPlaybackClockSnapshot | null
): number | null {
  if (!latestSpeech || !latestSpeech.trim() || !currentTarget || !currentTarget.trim()) {
    return null;
  }

  // Grounded in physical audio: if hardware clock indicates audio is not vibrating speakers, do not snap!
  if (audioClock && !audioClock.isAudioActive) {
    return null;
  }

  // Clean and normalize speech text
  const cleanSpeech = latestSpeech
    .replace(/[#*`_~$\-\[\]():,?!]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();

  const speechWords = cleanSpeech.split(" ").filter((w) => w.length > 2);
  if (speechWords.length === 0) return null;

  const cleanTarget = currentTarget.toLowerCase();
  const searchStart = Math.max(0, currentIndex - 25);
  const boundaryCeiling = typeof maxAllowedTargetIndex === "number"
    ? maxAllowedTargetIndex
    : currentTarget.length;

  // Hardware Audio Clock Alignment:
  // If Web Audio hardware buffer is holding unplayed audio (> 0.8s), clamp search window
  // to prevent snapping to words that haven't physically come out of the device speakers yet!
  const bufferLagPenalty = audioClock && audioClock.bufferedAheadSeconds > 0.8
    ? Math.min(28, Math.round((audioClock.bufferedAheadSeconds - 0.8) * 14))
    : 0;

  const maxSearchRange = Math.min(currentIndex + Math.max(18, 55 - bufferLagPenalty), boundaryCeiling);
  const singleWordSearchRange = Math.min(currentIndex + Math.max(12, 35 - bufferLagPenalty), boundaryCeiling);

  // 1. Try matching a phrase of the last 2 to 4 words from speech
  for (let windowSize = Math.min(4, speechWords.length); windowSize >= 2; windowSize--) {
    const phrase = speechWords.slice(-windowSize).join(" ");
    if (phrase.length < 5) continue;
    const matchIdx = cleanTarget.indexOf(phrase, searchStart);
    if (matchIdx !== -1 && matchIdx + phrase.length <= maxSearchRange) {
      return matchIdx + phrase.length;
    }
  }

  // 2. Check individual key vocabulary or bilingual synonyms (tighter search horizon)
  for (let i = speechWords.length - 1; i >= Math.max(0, speechWords.length - 3); i--) {
    const word = speechWords[i];
    if (word.length >= 4) {
      const matchIdx = cleanTarget.indexOf(word, searchStart);
      if (matchIdx !== -1 && matchIdx + word.length <= singleWordSearchRange) {
        return matchIdx + word.length;
      }

      // Check bilingual synonym matches
      for (const [engTerm, synList] of Object.entries(HINGLISH_SYNONYMS)) {
        if (synList.includes(word)) {
          const engMatchIdx = cleanTarget.indexOf(engTerm, searchStart);
          if (engMatchIdx !== -1 && engMatchIdx + engTerm.length <= singleWordSearchRange) {
            return engMatchIdx + engTerm.length;
          }
        }
      }
    }
  }

  return null;
}
