import { useState, useCallback, useRef } from "react";
import { ConceptInfographicData, ChapterSourceItem } from "../types";
import { DistillationStep } from "./useVisualCheatSheet";
import { apiFetch } from "../utils/apiConfig";
import { getActiveApiKey } from "../utils/geminiKeyStorage";
import { generateUniversalFallback, adaptUniversalToLegacy } from "../utils/distillationEngine";

export interface UseInfographicModalControllerParams {
  studentDetails?: {
    name?: string;
    grade?: string;
    subject?: string;
    board?: string;
    mediumOfLearning?: string;
  };
  addToast?: (msg: string, type?: "success" | "error" | "info") => void;
}

export function useInfographicModalController({
  studentDetails,
  addToast,
}: UseInfographicModalControllerParams) {
  const [isInfographicModalOpen, setIsInfographicModalOpen] = useState(false);
  const [activeInfographicData, setActiveInfographicData] = useState<ConceptInfographicData | null>(null);
  const [isInfographicLoading, setIsInfographicLoading] = useState(false);
  const [loadingTopic, setLoadingTopic] = useState("");
  const [distillationStep, setDistillationStep] = useState<DistillationStep>("idle");
  const [generationError, setGenerationError] = useState<string | null>(null);
  const [activeSources, setActiveSources] = useState<ChapterSourceItem[]>([]);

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

  const openInfographicModal = useCallback((data: ConceptInfographicData) => {
    clearTimers();
    setIsInfographicLoading(false);
    setDistillationStep("idle");
    setActiveInfographicData(data);
    setIsInfographicModalOpen(true);
  }, [clearTimers]);

  const closeInfographicModal = useCallback(() => {
    clearTimers();
    setIsInfographicModalOpen(false);
    setIsInfographicLoading(false);
    setDistillationStep("idle");
    setGenerationError(null);
  }, [clearTimers]);

  const handleOpenInfographic = useCallback(
    async (topic: string, rawText?: string, options?: any) => {
      // 1. If pre-generated infographic data is passed, open immediately
      if (options?.infographicData) {
        openInfographicModal(options.infographicData);
        return;
      }

      const sourcesList: ChapterSourceItem[] = Array.isArray(options?.sources) ? options.sources : [];
      let cleanTopic = (topic || "").trim();
      if (!cleanTopic && sourcesList.length > 0) {
        cleanTopic = sourcesList[0].name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ").trim();
      }

      if (!cleanTopic && sourcesList.length === 0) {
        addToast?.("Please specify a topic or add sources for the cheat sheet.", "info");
        return;
      }

      // CRITICAL: Always reset previous data so it opens a 100% fresh new page!
      setActiveInfographicData(null);
      setActiveSources(sourcesList);
      setLoadingTopic(cleanTopic || "Consolidated Knowledge Base");
      setIsInfographicLoading(true);
      setIsInfographicModalOpen(true);
      setGenerationError(null);
      setDistillationStep("analyzing");
      clearTimers();

      const hasFiles = sourcesList.some((s) => s.fileBase64 && s.fileBase64.length > 50) || Boolean(options?.fileBase64);
      const safetyTimeoutMs = hasFiles ? 75000 : 30000;

      // Progressive distillation step timers
      if (hasFiles) {
        stepTimerRef.current.push(
          setTimeout(() => setDistillationStep("latex_synthesis"), 2500),
          setTimeout(() => setDistillationStep("traps_mnemonics"), 6000),
          setTimeout(() => setDistillationStep("finalizing"), 11000)
        );
      } else {
        stepTimerRef.current.push(
          setTimeout(() => setDistillationStep("latex_synthesis"), 1800),
          setTimeout(() => setDistillationStep("traps_mnemonics"), 4200),
          setTimeout(() => setDistillationStep("finalizing"), 6800)
        );
      }

      const activeKey = getActiveApiKey();
      const controller = new AbortController();
      abortControllerRef.current = controller;
      // Safety timeout to prevent infinite hang while allowing document multimodal parsing
      const timeoutId = setTimeout(() => {
        try {
          controller.abort();
        } catch (_) {}
      }, safetyTimeoutMs);

      try {
        const response = await apiFetch("/api/generate-concept-infographic", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(activeKey ? { "x-gemini-api-key": activeKey } : {}),
          },
          signal: controller.signal,
          body: JSON.stringify({
            topic: cleanTopic || "Consolidated Knowledge Base",
            topicTitle: cleanTopic || "Consolidated Knowledge Base",
            subject: options?.insight?.subject || studentDetails?.subject || "Science",
            grade: options?.insight?.grade || studentDetails?.grade || "Class 10",
            chapter: options?.insight?.chapter || cleanTopic || "Consolidated Knowledge Base",
            board: studentDetails?.board || "CBSE",
            boardContent: rawText || "",
            insight: options?.insight,
            fileBase64: options?.fileBase64,
            fileMimeType: options?.fileMimeType,
            fileName: options?.fileName,
            sources: sourcesList.map((s) => ({
              id: s.id,
              name: s.name,
              type: s.type,
              mimeType: s.mimeType,
              fileBase64: s.fileBase64,
              text: s.text,
              sizeBytes: s.sizeBytes,
            })),
          }),
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
          const errData = await response.json().catch(() => ({}));
          throw new Error(errData?.error || `Server responded with ${response.status}`);
        }

        const json = await response.json();
        const data: ConceptInfographicData = json.data || json;

        clearTimers();
        setDistillationStep("finalizing");
        setActiveInfographicData(data);
        setIsInfographicLoading(false);
        setDistillationStep("idle");
        addToast?.(`Visual Cheat Sheet for "${cleanTopic || "Sources"}" generated! ✨`, "success");
      } catch (err: any) {
        clearTimeout(timeoutId);
        clearTimers();
        console.warn("[useInfographicModalController] Activating resilient local cheat sheet synthesizer:", err?.message);

        try {
          const fallbackUniversal = generateUniversalFallback(
            cleanTopic || "High-Yield Concept",
            studentDetails?.subject || "Science",
            studentDetails?.grade || "Class 10",
            rawText || ""
          );
          const fallbackData = adaptUniversalToLegacy(fallbackUniversal);

          clearTimers();
          setDistillationStep("finalizing");
          setActiveInfographicData(fallbackData);
          setIsInfographicLoading(false);
          setDistillationStep("idle");
          addToast?.(`Visual Cheat Sheet for "${cleanTopic || "Sources"}" ready! ✨`, "info");
        } catch (fallbackErr: any) {
          console.error("[useInfographicModalController] Local synthesis failed:", fallbackErr);
          const friendlyMsg = err?.message || "Failed to generate visual cheat sheet.";
          setGenerationError(friendlyMsg);
          setIsInfographicLoading(false);
          setDistillationStep("idle");
          addToast?.(friendlyMsg, "error");
        }
      }
    },
    [studentDetails, addToast, clearTimers, openInfographicModal]
  );

  const handleRegenerateCurrent = useCallback(() => {
    const currentTopic =
      activeInfographicData?.mainTitle ||
      activeInfographicData?.topic ||
      loadingTopic;
    if (currentTopic) {
      handleOpenInfographic(currentTopic, undefined, {
        sources: activeSources && activeSources.length > 0 ? activeSources : undefined,
      });
    }
  }, [activeInfographicData, loadingTopic, activeSources, handleOpenInfographic]);

  return {
    isInfographicModalOpen,
    setIsInfographicModalOpen,
    activeInfographicData,
    setActiveInfographicData,
    isInfographicLoading,
    loadingTopic,
    distillationStep,
    generationError,
    activeSources,
    openInfographicModal,
    closeInfographicModal,
    handleOpenInfographic,
    handleRegenerateCurrent,
  };
}

export type InfographicModalControllerType = ReturnType<typeof useInfographicModalController>;
