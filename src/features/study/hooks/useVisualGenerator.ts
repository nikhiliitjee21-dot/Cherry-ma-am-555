/**
 * useVisualGenerator.ts
 * Custom hook to orchestrate on-demand 3D scientific visual generation,
 * caching in localStorage, and state transitions. Strict < 140 LOC.
 */
import { useState, useEffect, useCallback } from "react";
import { requestScientificVisual, checkCachedVisual } from "../../../services/visualApi";

export interface UseVisualGeneratorProps {
  topicTitle: string;
  subject?: string;
  aspectRatio?: "1:1" | "4:3" | "16:9" | "3:4";
  autoCheckCache?: boolean;
}

export function useVisualGenerator({
  topicTitle,
  subject = "Science",
  aspectRatio = "1:1",
  autoCheckCache = true,
}: UseVisualGeneratorProps) {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isCached, setIsCached] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isQuota, setIsQuota] = useState(false);

  const storageKey = `cherry_visual_${topicTitle.toLowerCase().replace(/[^a-z0-9]/g, "_")}_${aspectRatio}`;

  // Load from local storage or check backend cache on mount/topic change
  useEffect(() => {
    if (!topicTitle.trim()) {
      setImageUrl(null);
      return;
    }

    try {
      const stored = localStorage.getItem(storageKey);
      if (stored && stored.startsWith("data:image")) {
        setImageUrl(stored);
        setIsCached(true);
        return;
      }
    } catch {
      // LocalStorage access fallback
    }

    if (autoCheckCache) {
      checkCachedVisual(topicTitle, aspectRatio).then((res) => {
        if (res.cached && res.imageUrl) {
          setImageUrl(res.imageUrl);
          setIsCached(true);
          try {
            localStorage.setItem(storageKey, res.imageUrl);
          } catch {}
        }
      });
    }
  }, [topicTitle, aspectRatio, storageKey, autoCheckCache]);

  const generateVisual = useCallback(
    async (forceRefresh = false) => {
      if (!topicTitle.trim()) {
        setError("Topic title is required to generate a visual model.");
        return null;
      }

      setIsGenerating(true);
      setError(null);
      setIsQuota(false);

      const res = await requestScientificVisual({
        topicTitle,
        subject,
        aspectRatio,
        forceRefresh,
      });

      setIsGenerating(false);

      if (res.success && res.imageUrl) {
        setImageUrl(res.imageUrl);
        setIsCached(Boolean(res.cached));
        try {
          localStorage.setItem(storageKey, res.imageUrl);
        } catch {}
        return res.imageUrl;
      }

      setError(res.error || "Failed to generate visual.");
      setIsQuota(Boolean(res.isQuota));
      return null;
    },
    [topicTitle, subject, aspectRatio, storageKey]
  );

  const clearVisual = useCallback(() => {
    setImageUrl(null);
    setIsCached(false);
    setError(null);
    try {
      localStorage.removeItem(storageKey);
    } catch {}
  }, [storageKey]);

  return {
    imageUrl,
    isGenerating,
    isCached,
    error,
    isQuota,
    generateVisual,
    clearVisual,
  };
}
