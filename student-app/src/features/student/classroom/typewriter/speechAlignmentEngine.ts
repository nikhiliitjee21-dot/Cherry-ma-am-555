/**
 * speechAlignmentEngine.ts
 * Real-time Speech-to-Chalkboard Audio Stream Word Synchronization Engine.
 * Computes the character index in currentTarget matching the last completed word
 * or phrase processed in the audio stream within a safe forward search window.
 */
import { HINGLISH_SYNONYMS } from "./hinglishSynonyms";

export function findSpeechAlignmentIndex(
  currentTarget: string,
  currentIndex: number,
  latestSpeech?: string
): number | null {
  if (!latestSpeech || !latestSpeech.trim() || !currentTarget || !currentTarget.trim()) {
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
  const searchStart = Math.max(0, currentIndex - 40);
  const maxSearchRange = currentIndex + 140; // Safe forward window

  // 1. Try matching a phrase of the last 2 to 4 words from speech
  for (let windowSize = Math.min(4, speechWords.length); windowSize >= 2; windowSize--) {
    const phrase = speechWords.slice(-windowSize).join(" ");
    if (phrase.length < 5) continue;
    const matchIdx = cleanTarget.indexOf(phrase, searchStart);
    if (matchIdx !== -1 && matchIdx <= maxSearchRange) {
      return matchIdx + phrase.length;
    }
  }

  // 2. Check individual key vocabulary or synonyms
  for (let i = speechWords.length - 1; i >= Math.max(0, speechWords.length - 3); i--) {
    const word = speechWords[i];
    if (word.length >= 4) {
      const matchIdx = cleanTarget.indexOf(word, searchStart);
      if (matchIdx !== -1 && matchIdx <= maxSearchRange) {
        return matchIdx + word.length;
      }

      // Check bilingual synonym matches
      for (const [engTerm, synList] of Object.entries(HINGLISH_SYNONYMS)) {
        if (synList.includes(word)) {
          const engMatchIdx = cleanTarget.indexOf(engTerm, searchStart);
          if (engMatchIdx !== -1 && engMatchIdx <= maxSearchRange) {
            return engMatchIdx + engTerm.length;
          }
        }
      }
    }
  }

  return null;
}
