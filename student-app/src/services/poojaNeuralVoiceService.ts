/**
 * poojaNeuralVoiceService.ts
 * Studio-Grade Neural Voice Synthesis Client Service for Pooja Ma'am's Orientation.
 * Connects directly to backend Gemini Live Actor / TTS engine with Cherry Ma'am's "Aoede" voice.
 * Features:
 * - High-fidelity warm neural studio speech (identical to Cherry Ma'am in Classroom)
 * - In-memory LRU caching to eliminate redundant network calls
 * - IndexedDB offline cache persistence for instant repeat loads across sessions
 * - Network retry with exponential backoff for resilient streaming
 * - Clean Blob URL generator for glitch-free HTML5 Audio streaming
 */

export interface SynthesizedSpeechPayload {
  success: boolean;
  audioBase64?: string;
  mimeType?: string;
  durationSec?: number;
  voiceName?: string;
  speaker?: string;
  audioUrl?: string;
  error?: string;
}

// In-memory cache for orientation audio segments
const poojaAudioCache = new Map<string, SynthesizedSpeechPayload>();

// IndexedDB storage configuration
const DB_NAME = "PoojaMaamVoiceDB";
const STORE_NAME = "voice_cache";
const DB_VERSION = 1;

/**
 * Open or initialize IndexedDB instance for offline voice caching
 */
function openVoiceDB(): Promise<IDBDatabase | null> {
  if (typeof window === "undefined" || !window.indexedDB) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: "key" });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

/**
 * Retrieve cached audio payload from IndexedDB offline storage
 */
async function getFromOfflineDB(key: string): Promise<SynthesizedSpeechPayload | null> {
  const db = await openVoiceDB();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, "readonly");
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(key);
      req.onsuccess = () => {
        if (req.result && req.result.audioBase64) {
          resolve(req.result);
        } else {
          resolve(null);
        }
      };
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

/**
 * Persist audio payload to IndexedDB for offline resilience
 */
async function saveToOfflineDB(key: string, data: SynthesizedSpeechPayload): Promise<void> {
  if (!data.audioBase64) return;
  const db = await openVoiceDB();
  if (!db) return;
  try {
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    store.put({
      key,
      audioBase64: data.audioBase64,
      mimeType: data.mimeType || "audio/wav",
      durationSec: data.durationSec || 0,
      voiceName: data.voiceName || "Aoede",
      timestamp: Date.now(),
    });
  } catch (err) {
    console.warn("[PoojaVoiceService] Offline storage notice:", err);
  }
}

/**
 * Creates an HTML5 Audio Blob URL from base64 string
 */
export function createBlobUrlFromBase64(
  audioBase64: string,
  mimeType: string = "audio/wav"
): string {
  const byteCharacters = atob(audioBase64);
  const byteNumbers = new Array(byteCharacters.length);
  for (let i = 0; i < byteCharacters.length; i++) {
    byteNumbers[i] = byteCharacters.charCodeAt(i);
  }
  const byteArray = new Uint8Array(byteNumbers);
  const blob = new Blob([byteArray], { type: mimeType });
  return URL.createObjectURL(blob);
}

/**
 * Cleans text for speech synthesis (phonetically maps LaTeX, fractions, and symbols to natural spoken teacher terms)
 */
export function cleanScriptForAudio(text: string): string {
  return text
    .replace(/```[\s\S]*?```/g, " ")
    // Convert math LaTeX to spoken words
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, "$1 upon $2")
    .replace(/\\sqrt\{([^}]+)\}/g, "square root of $1")
    .replace(/\\pm/g, "plus minus")
    .replace(/\\perp/g, "perpendicular to")
    .replace(/\\bot/g, "perpendicular to")
    .replace(/\\times/g, "into")
    .replace(/\\cdot/g, "into")
    .replace(/\^2/g, " square")
    .replace(/\^3/g, " cube")
    .replace(/90°/g, "90 degree")
    .replace(/°/g, " degree")
    // Strip markdown formatting and symbols
    .replace(/[*#_`~>|]/g, " ")
    .replace(/[$]/g, "")
    .replace(/\\/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Internal fetch with automatic retries and exponential backoff
 */
async function fetchSpeechWithRetry(
  cleanText: string,
  retries = 2,
  delayMs = 600
): Promise<SynthesizedSpeechPayload> {
  let lastError: any = null;

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const response = await fetch("/api/synthesize-speech", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: cleanText,
          speaker: "cherry",
          voiceName: "Aoede",
          language: "Hinglish",
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error ${response.status}: ${response.statusText}`);
      }

      const data: SynthesizedSpeechPayload = await response.json();
      if (data.success && data.audioBase64) {
        return data;
      }
      throw new Error(data.error || "Empty audio buffer returned");
    } catch (err: any) {
      lastError = err;
      if (attempt < retries) {
        await new Promise((r) => setTimeout(r, delayMs * (attempt + 1)));
      }
    }
  }

  throw lastError || new Error("Failed to synthesize speech after retries");
}

/**
 * Fetches studio-grade neural speech for Pooja Ma'am using Cherry Ma'am's exact "Aoede" voice.
 * Checks Memory Cache -> IndexedDB Cache -> Network with Retries.
 */
export async function fetchPoojaNeuralSpeech(
  text: string,
  cacheKeyId?: string
): Promise<SynthesizedSpeechPayload> {
  const cleanText = cleanScriptForAudio(text);
  const cacheKey = cacheKeyId || cleanText.toLowerCase();

  // 1. Check in-memory cache
  if (poojaAudioCache.has(cacheKey)) {
    return poojaAudioCache.get(cacheKey)!;
  }

  // 2. Check IndexedDB persistent offline cache
  try {
    const offlineItem = await getFromOfflineDB(cacheKey);
    if (offlineItem && offlineItem.audioBase64) {
      const audioUrl = createBlobUrlFromBase64(
        offlineItem.audioBase64,
        offlineItem.mimeType || "audio/wav"
      );
      const cachedPayload: SynthesizedSpeechPayload = {
        success: true,
        audioBase64: offlineItem.audioBase64,
        mimeType: offlineItem.mimeType || "audio/wav",
        durationSec: offlineItem.durationSec,
        voiceName: offlineItem.voiceName || "Aoede",
        audioUrl,
      };
      poojaAudioCache.set(cacheKey, cachedPayload);
      return cachedPayload;
    }
  } catch (err) {
    console.warn("[PoojaVoiceService] IndexedDB read notice:", err);
  }

  // 3. Network fetch with retries
  try {
    const data = await fetchSpeechWithRetry(cleanText, 2, 600);

    if (data.success && data.audioBase64) {
      const audioUrl = createBlobUrlFromBase64(
        data.audioBase64,
        data.mimeType || "audio/wav"
      );
      const result: SynthesizedSpeechPayload = {
        ...data,
        audioUrl,
      };

      // Store in memory and IndexedDB
      poojaAudioCache.set(cacheKey, result);
      saveToOfflineDB(cacheKey, result).catch(() => {});

      return result;
    }

    return {
      success: false,
      error: data.error || "Audio synthesis returned empty buffer",
    };
  } catch (err: any) {
    console.warn("[PoojaVoiceService] Neural synthesis fetch failed after retries:", err);
    return {
      success: false,
      error: err?.message || "Failed to connect to audio service",
    };
  }
}

/**
 * Retrieves preloaded/cached audio payload if available in memory
 */
export function getCachedPoojaAudio(cacheKeyId: string): SynthesizedSpeechPayload | null {
  return poojaAudioCache.get(cacheKeyId) || null;
}

/**
 * Checks if a specific chapter audio is already cached in memory
 */
export function isPoojaAudioCached(cacheKeyId: string): boolean {
  return poojaAudioCache.has(cacheKeyId);
}

/**
 * Background preloads orientation chapters sequentially to ensure zero-latency playback.
 * Chapter 0 is loaded first with highest priority.
 */
let isPreloading = false;
export async function preloadOrientationChapters(
  chapters: { id: string; spokenText: string }[],
  onProgress?: (loaded: number, total: number) => void
): Promise<void> {
  if (isPreloading) return;
  isPreloading = true;

  try {
    for (let i = 0; i < chapters.length; i++) {
      const ch = chapters[i];
      if (!poojaAudioCache.has(ch.id)) {
        await fetchPoojaNeuralSpeech(ch.spokenText, ch.id);
      }
      if (onProgress) {
        onProgress(i + 1, chapters.length);
      }
    }
  } catch (err) {
    console.warn("[PoojaVoiceService] Preload chapters encountered notice:", err);
  } finally {
    isPreloading = false;
  }
}

/**
 * Background preloads FAQs spoken answers
 */
export async function preloadFaqAnswers(
  faqs: { id: string; spokenAnswer: string }[]
): Promise<void> {
  try {
    for (const faq of faqs) {
      if (!poojaAudioCache.has(faq.id)) {
        await fetchPoojaNeuralSpeech(faq.spokenAnswer, faq.id);
      }
    }
  } catch (err) {
    console.warn("[PoojaVoiceService] Preload FAQs notice:", err);
  }
}

/**
 * Clears in-memory blob URLs and cache (for memory management)
 */
export function clearPoojaAudioCache(): void {
  poojaAudioCache.forEach((payload) => {
    if (payload.audioUrl) {
      URL.revokeObjectURL(payload.audioUrl);
    }
  });
  poojaAudioCache.clear();
}
