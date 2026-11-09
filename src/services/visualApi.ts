/**
 * visualApi.ts
 * Dedicated Client REST Service for Gemini 3D scientific visual generation.
 * Strict < 80 LOC, 100% modular, uses centralized apiFetch.
 */
import { apiFetch } from "../utils/apiConfig";

export interface GenerateVisualPayload {
  topicTitle: string;
  topicId?: string;
  subject?: string;
  aspectRatio?: "1:1" | "4:3" | "16:9" | "3:4";
  forceRefresh?: boolean;
  customPrompt?: string;
}

export interface GenerateVisualResponse {
  success: boolean;
  topicTitle?: string;
  topicId?: string;
  imageUrl?: string;
  cached?: boolean;
  promptUsed?: string;
  error?: string;
  isQuota?: boolean;
}

export async function requestScientificVisual(
  payload: GenerateVisualPayload
): Promise<GenerateVisualResponse> {
  try {
    const res = await apiFetch("/api/visual/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data: GenerateVisualResponse = await res.json().catch(() => ({
      success: false,
      error: `Server responded with ${res.status}`,
    }));

    if (!res.ok) {
      return {
        success: false,
        error: data.error || `Generation failed (HTTP ${res.status})`,
        isQuota: res.status === 429 || Boolean(data.isQuota),
      };
    }

    return data;
  } catch (err: any) {
    console.error("[VisualApi] Request failed:", err);
    return {
      success: false,
      error: err?.message || "Failed to reach visual generation server",
    };
  }
}

export async function checkCachedVisual(
  topicTitle: string,
  aspectRatio = "1:1"
): Promise<{ cached: boolean; imageUrl: string | null }> {
  try {
    const encodedTopic = encodeURIComponent(topicTitle);
    const res = await apiFetch(`/api/visual/cache?topicTitle=${encodedTopic}&aspectRatio=${aspectRatio}`);
    if (!res.ok) return { cached: false, imageUrl: null };
    return await res.json();
  } catch {
    return { cached: false, imageUrl: null };
  }
}
