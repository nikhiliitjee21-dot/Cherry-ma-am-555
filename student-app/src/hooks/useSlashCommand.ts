import { useState, useCallback } from "react";
import { SlashCommandResponse, SlashInsightOutput, ChapterSourceItem, ConceptInfographicData } from "../types";
import { apiFetch } from "../utils/apiConfig";
import { getActiveApiKey } from "../utils/geminiKeyStorage";

export interface UseSlashCommandOptions {
  subject?: string;
  grade?: string;
  sources?: ChapterSourceItem[];
  onOpenInfographic?: (topic: string, rawText?: string, options?: any) => void;
  addToast?: (msg: string, type?: "success" | "error" | "info") => void;
}

export function useSlashCommand(options: UseSlashCommandOptions = {}) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentInsight, setCurrentInsight] = useState<SlashInsightOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const executeCommand = useCallback(
    async (
      input: string,
      customOptions?: { topic?: string; command?: "insight" | "infographic"; sources?: ChapterSourceItem[] }
    ): Promise<SlashCommandResponse | null> => {
      const activeKey = getActiveApiKey();
      const sources = customOptions?.sources || options.sources || [];
      const topic = customOptions?.topic;
      const command = customOptions?.command;

      setIsProcessing(true);
      setError(null);

      // Sanitize sources to avoid excessive network payloads
      const sanitizedSources = sources.map((s, idx) => {
        if (s.type === "image" && idx >= 4) {
          return { id: s.id, name: s.name, type: s.type, text: s.text || s.name };
        }
        return s;
      });

      try {
        const response = await apiFetch("/api/chat/slash-command", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(activeKey ? { "x-gemini-api-key": activeKey } : {}),
          },
          body: JSON.stringify({
            text: input,
            command,
            topic,
            subject: options.subject || "Science",
            grade: options.grade || "Class 10",
            sources: sanitizedSources.length > 0 ? sanitizedSources : undefined,
          }),
        });

        if (!response.ok) {
          const errData = await response.json().catch(() => ({}));
          throw new Error(errData?.error || `Server responded with status ${response.status}`);
        }

        const json = await response.json();
        const data: SlashCommandResponse = json.data;

        if (data.command === "insight") {
          setCurrentInsight(data);
          options.addToast?.(`Insights distilled for ${data.topic}!`, "success");
        } else if (data.command === "infographic") {
          if (options.onOpenInfographic) {
            options.onOpenInfographic(data.topic, undefined, {
              infographicData: data.posterData,
            });
          }
        }

        setIsProcessing(false);
        return data;
      } catch (err: any) {
        console.error("[useSlashCommand] Error executing slash command:", err);
        setError(err?.message || "Failed to process slash command");
        setIsProcessing(false);
        options.addToast?.(err?.message || "Error running command", "error");
        return null;
      }
    },
    [options]
  );

  const clearInsight = useCallback(() => {
    setCurrentInsight(null);
    setError(null);
  }, []);

  return {
    isProcessing,
    currentInsight,
    error,
    executeCommand,
    clearInsight,
  };
}

export default useSlashCommand;
