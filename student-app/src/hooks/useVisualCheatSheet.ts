import { useState, useCallback, useRef } from "react";
import { ConceptInfographicData, ExtractedChapterInsights, ChapterSourceItem } from "../types";
import { apiFetch } from "../utils/apiConfig";
import { getActiveApiKey } from "../utils/geminiKeyStorage";
import { generateUniversalFallback, adaptUniversalToLegacy } from "../utils/distillationEngine";

export type DistillationStep =
  | "idle"
  | "analyzing"
  | "latex_synthesis"
  | "traps_mnemonics"
  | "finalizing";

export interface GenerateCheatSheetParams {
  topic: string;
  subject?: string;
  grade?: string;
  chapter?: string;
  board?: string;
  boardContent?: string;
  notes?: string;
  sessionId?: string | null;
  fileBase64?: string;
  fileMimeType?: string;
  fileName?: string;
  sources?: ChapterSourceItem[];
  insight?: any;
}

export function useVisualCheatSheet() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [distillationStep, setDistillationStep] = useState<DistillationStep>("idle");
  const [activeInfographic, setActiveInfographic] = useState<ConceptInfographicData | null>(null);
  const [chapterInsights, setChapterInsights] = useState<ExtractedChapterInsights | null>(null);
  const [error, setError] = useState<string | null>(null);
  const stepTimerRef = useRef<NodeJS.Timeout[]>([]);
  const abortControllerRef = useRef<AbortController | null>(null);

  const clearTimers = useCallback(() => {
    stepTimerRef.current.forEach(clearTimeout);
    stepTimerRef.current = [];
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
  }, []);

  const generateCheatSheet = useCallback(
    async (params: GenerateCheatSheetParams): Promise<ConceptInfographicData | null> => {
      let cleanTopic = (params.topic || "").trim();
      if (!cleanTopic && params.sources && params.sources.length > 0) {
        cleanTopic = params.sources[0].name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ").trim();
      }
      if (!cleanTopic && !params.sources?.length) {
        setError("Please enter a topic or upload chapter sources for the cheat sheet.");
        return null;
      }

      setIsGenerating(true);
      setError(null);
      setDistillationStep("analyzing");
      clearTimers();

      // Progressive visual feedback indicators
      stepTimerRef.current.push(
        setTimeout(() => setDistillationStep("latex_synthesis"), 1800),
        setTimeout(() => setDistillationStep("traps_mnemonics"), 4200),
        setTimeout(() => setDistillationStep("finalizing"), 6800)
      );

      const activeKey = getActiveApiKey();
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      const controller = new AbortController();
      abortControllerRef.current = controller;
      const timeoutId = setTimeout(() => controller.abort(), 120000);

      try {
        const sanitizedSources = Array.isArray(params.sources)
          ? params.sources.map((s, idx) => {
              if (s.type === "image" && idx >= 4) {
                return { id: s.id, name: s.name, type: s.type, text: s.text || s.name };
              }
              return s;
            })
          : params.sources;

        const response = await apiFetch("/api/generate-concept-infographic", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(activeKey ? { "x-gemini-api-key": activeKey } : {}),
          },
          body: JSON.stringify({
            topic: cleanTopic || "Consolidated Knowledge Base",
            topicTitle: cleanTopic || "Consolidated Knowledge Base",
            subject: params.subject || "Science",
            grade: params.grade || "Class 10",
            chapter: params.chapter || cleanTopic,
            board: params.board || "CBSE",
            boardContent: params.boardContent || params.notes || "",
            sessionId: params.sessionId || undefined,
            fileBase64: params.fileBase64,
            fileMimeType: params.fileMimeType,
            fileName: params.fileName,
            sources: sanitizedSources,
            insight: params.insight,
          }),
          signal: controller.signal,
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
          const errData = await response.json().catch(() => ({}));
          throw new Error(errData?.error || `Server responded with ${response.status}`);
        }

        const json = await response.json();
        const data: ConceptInfographicData = json.data || json;
        if (json.chapterInsights) {
          setChapterInsights(json.chapterInsights);
        } else if (data.chapterInsights) {
          setChapterInsights(data.chapterInsights);
        }

        clearTimers();
        setDistillationStep("finalizing");
        setActiveInfographic(data);
        setIsGenerating(false);
        setDistillationStep("idle");
        return data;
      } catch (err: any) {
        clearTimeout(timeoutId);
        if (abortControllerRef.current === controller) {
          abortControllerRef.current = null;
        }
        clearTimers();
        console.warn("[useVisualCheatSheet] Activating resilient local synthesis on error:", err?.message);
        try {
          const fallbackUniversal = generateUniversalFallback(
            cleanTopic || "High-Yield Concept",
            params.subject || "Science",
            params.grade || "Class 10",
            params.boardContent || params.notes || ""
          );
          const fallbackData = adaptUniversalToLegacy(fallbackUniversal);
          setActiveInfographic(fallbackData);
          setIsGenerating(false);
          setDistillationStep("idle");
          return fallbackData;
        } catch (synthErr) {
          console.error("[useVisualCheatSheet] Local synthesis failed:", synthErr);
        }

        const isAbort = err?.name === "AbortError" || err?.message?.toLowerCase().includes("aborted");
        const isNetwork = err?.message?.toLowerCase().includes("failed to fetch") || err?.name === "TypeError";
        const userMsg = isAbort
          ? "Analysis timed out. Please try uploading a smaller PDF or entering the topic name directly."
          : isNetwork
          ? "Network connection interrupted. Please re-try or use a more compact chapter document."
          : (err?.message || "Failed to generate cheat sheet. Please try again.");

        setError(userMsg);
        setIsGenerating(false);
        setDistillationStep("idle");
        return null;
      }
    },
    [clearTimers]
  );

  const clearCheatSheet = useCallback(() => {
    clearTimers();
    setActiveInfographic(null);
    setChapterInsights(null);
    setError(null);
    setIsGenerating(false);
    setDistillationStep("idle");
  }, [clearTimers]);

  return {
    isGenerating,
    distillationStep,
    activeInfographic,
    setActiveInfographic,
    chapterInsights,
    setChapterInsights,
    error,
    generateCheatSheet,
    clearCheatSheet,
  };
}
