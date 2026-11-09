/**
 * magicStudioApi.ts
 * Client service client for Magic Studio transformations and presets.
 * Adheres strictly to < 300 LOC cap and clean error handling.
 */
import { MagicStudioPresetMeta, MagicStudioRequest, MagicStudioResult } from "../types/magicStudio";

export async function fetchMagicStudioPresets(): Promise<MagicStudioPresetMeta[]> {
  try {
    const res = await fetch("/api/magic-studio/presets");
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const data = await res.json();
    return data.presets || [];
  } catch (err) {
    console.warn("[MagicStudioApi] Failed to fetch presets, using offline defaults:", err);
    return [];
  }
}

export async function requestMagicStudioTransform(
  request: MagicStudioRequest,
  apiKey?: string
): Promise<MagicStudioResult> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json"
  };
  if (apiKey) {
    headers["x-gemini-api-key"] = apiKey;
  }

  const res = await fetch("/api/magic-studio/transform", {
    method: "POST",
    headers,
    body: JSON.stringify(request)
  });

  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    throw new Error(errBody.error || `Transformation failed with status ${res.status}`);
  }

  const data = await res.json();
  if (!data.success || !data.result) {
    throw new Error(data.error || "Invalid response from transformation server");
  }

  return data.result as MagicStudioResult;
}
