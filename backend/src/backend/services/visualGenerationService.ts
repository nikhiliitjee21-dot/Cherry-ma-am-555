/**
 * visualGenerationService.ts
 * High-fidelity 3D scientific visual generation service using Gemini Image API (gemini-3.1-flash-lite-image).
 * Adheres strictly to < 300 LOC, mobile-first performance, and Socratic dark-theme aesthetics.
 */
import { getAiClient, resolveApiKey } from "../config/gemini";

export interface VisualGenerationParams {
  topicId?: string;
  topicTitle: string;
  subject?: string;
  aspectRatio?: "1:1" | "4:3" | "16:9" | "3:4";
  customPrompt?: string;
  forceRefresh?: boolean;
  reqOrKey?: any;
}

export interface VisualGenerationResult {
  success: boolean;
  imageUrl?: string;
  promptUsed?: string;
  cached: boolean;
  error?: string;
  isQuota?: boolean;
}

// In-memory cache for generated scientific diagrams (keyed by topic + aspect ratio)
const visualCache = new Map<string, { imageUrl: string; timestamp: number }>();
const MAX_CACHE_ITEMS = 50;

/**
 * Normalizes topic keys for caching
 */
function getCacheKey(topic: string, aspectRatio: string): string {
  return `${topic.toLowerCase().replace(/[^a-z0-9]/g, "_").slice(0, 40)}_${aspectRatio}`;
}

/**
 * Curates a photorealistic 3D scientific diagram prompt tailored for the dark chalkboard classroom aesthetic
 */
export function buildScientificVisualPrompt(topicTitle: string, subject = "Science"): string {
  const cleanTopic = topicTitle.trim() || "Scientific Physics Law";
  return (
    `Photorealistic 3D scientific visualization of ${cleanTopic} in ${subject}. ` +
    `Deep dark blackboard and cosmic emerald-slate background (#0A1B16), ` +
    `isometric laboratory render, glowing trajectory paths with amber (#FCD34D) and mint emerald (#34D399) laser vectors, ` +
    `clean physical apparatus and volumetric particles, cinematic studio edge lighting, high-end 3D octane render style, ` +
    `absolutely no text, no alphabets, no letters, no labels, no watermark, pure visual physical model.`
  );
}

/**
 * Generates or retrieves a cached 3D scientific diagram using gemini-3.1-flash-lite-image
 */
export async function generateScientificVisual(
  params: VisualGenerationParams
): Promise<VisualGenerationResult> {
  const {
    topicTitle,
    subject = "Science",
    aspectRatio = "1:1",
    forceRefresh = false,
    customPrompt,
    reqOrKey,
  } = params;

  const cacheKey = getCacheKey(topicTitle, aspectRatio);

  // 1. Check in-memory cache if refresh not requested
  if (!forceRefresh && visualCache.has(cacheKey)) {
    const cachedEntry = visualCache.get(cacheKey)!;
    return {
      success: true,
      imageUrl: cachedEntry.imageUrl,
      promptUsed: "Cached in memory",
      cached: true,
    };
  }

  // 2. Resolve API key
  const apiKey = resolveApiKey(reqOrKey);
  if (!apiKey) {
    return {
      success: false,
      cached: false,
      error: "GEMINI_API_KEY is not configured on the server.",
    };
  }

  const prompt = customPrompt || buildScientificVisualPrompt(topicTitle, subject);
  const client = getAiClient(apiKey);

  try {
    const response = await client.models.generateContent({
      model: "gemini-3.1-flash-lite-image",
      contents: {
        parts: [
          {
            text: prompt,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio,
        },
      },
    });

    const candidate = response.candidates?.[0];
    if (!candidate || !candidate.content?.parts) {
      throw new Error("No image content candidate received from Gemini Image API.");
    }

    let generatedImageUrl = "";
    for (const part of candidate.content.parts) {
      if (part.inlineData && part.inlineData.data) {
        const mime = part.inlineData.mimeType || "image/png";
        generatedImageUrl = `data:${mime};base64,${part.inlineData.data}`;
        break;
      }
    }

    if (!generatedImageUrl) {
      throw new Error("Gemini Image API did not return valid inlineData.");
    }

    // Cache the successful image
    if (visualCache.size >= MAX_CACHE_ITEMS) {
      const oldestKey = visualCache.keys().next().value;
      if (oldestKey) visualCache.delete(oldestKey);
    }
    visualCache.set(cacheKey, { imageUrl: generatedImageUrl, timestamp: Date.now() });

    return {
      success: true,
      imageUrl: generatedImageUrl,
      promptUsed: prompt,
      cached: false,
    };
  } catch (err: any) {
    const errMsg = err?.message || String(err);
    const isQuota =
      errMsg.includes("429") ||
      errMsg.toUpperCase().includes("RESOURCE_EXHAUSTED") ||
      errMsg.toLowerCase().includes("quota");

    console.error(`[VisualGenerationService] Generation failed for "${topicTitle}":`, errMsg);

    return {
      success: false,
      cached: false,
      error: errMsg,
      isQuota,
    };
  }
}

/**
 * Check if a cached visual exists for a topic
 */
export function getCachedVisual(topicTitle: string, aspectRatio = "1:1"): string | null {
  const cacheKey = getCacheKey(topicTitle, aspectRatio);
  const entry = visualCache.get(cacheKey);
  return entry ? entry.imageUrl : null;
}
