/**
 * useMagicStudio.ts
 * React hook orchestrating image uploads, 10-preset selection, and instantaneous cached transformations.
 * Adheres strictly to < 300 LOC cap and mobile-first ergonomics.
 */
import { useState, useCallback } from "react";
import { MagicStudioPresetId, MagicStudioResult } from "../../../types/magicStudio";
import { requestMagicStudioTransform } from "../../../services/magicStudioApi";

interface UseMagicStudioProps {
  topicHint?: string;
  classGrade?: string;
  subject?: string;
  addToast?: (msg: string, type: "success" | "error" | "info") => void;
}

export function useMagicStudio({
  topicHint = "",
  classGrade = "Class 10-12",
  subject = "Science",
  addToast
}: UseMagicStudioProps = {}) {
  const [images, setImages] = useState<string[]>([]);
  const [activePreset, setActivePreset] = useState<MagicStudioPresetId>("sticky");
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resultsMap, setResultsMap] = useState<Record<string, MagicStudioResult>>({});

  const addImageBase64 = useCallback((base64: string) => {
    setImages((prev) => {
      if (prev.length >= 10) {
        addToast?.("Maximum 10 pages/documents allowed per topic", "info");
        return prev;
      }
      return [...prev, base64];
    });
  }, [addToast]);

function compressImageFile(file: File, maxDim = 1600, quality = 0.85): Promise<string> {
  return new Promise((resolve) => {
    try {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.fillStyle = "#FFFFFF";
          ctx.fillRect(0, 0, width, height);
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL("image/jpeg", quality));
        } else {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result as string);
          reader.readAsDataURL(file);
        }
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.readAsDataURL(file);
      };
      img.src = url;
    } catch {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.readAsDataURL(file);
    }
  });
}

  const addImageFile = useCallback(async (file: File) => {
    const isImage = file.type.startsWith("image/");
    const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");

    if (!isImage && !isPdf) {
      addToast?.("Please upload an image (PNG/JPEG) or PDF document 📄", "error");
      return;
    }

    if (isImage) {
      try {
        const compressed = await compressImageFile(file);
        addImageBase64(compressed);
      } catch {
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === "string") {
            addImageBase64(reader.result);
          }
        };
        reader.readAsDataURL(file);
      }
    } else {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          addImageBase64(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  }, [addImageBase64, addToast]);

  const removeImage = useCallback((index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const clearImages = useCallback(() => {
    setImages([]);
    setResultsMap({});
    setError(null);
  }, []);

  const triggerTransform = useCallback(
    async (presetToRun?: MagicStudioPresetId) => {
      const presetId = presetToRun || activePreset;
      if (presetToRun) setActivePreset(presetToRun);

      if (images.length === 0) {
        addToast?.("Please upload at least 1 page photo first! 📸", "info");
        return;
      }

      // If already cached in state, instant switch
      if (resultsMap[presetId]) {
        return;
      }

      setIsGenerating(true);
      setError(null);

      try {
        const result = await requestMagicStudioTransform({
          presetId,
          images,
          topicHint,
          classGrade,
          subject
        });

        setResultsMap((prev) => ({ ...prev, [presetId]: result }));
        addToast?.(`✨ ${result.topicTitle || "Study Aid"} ready!`, "success");
      } catch (err: any) {
        const msg = err?.message || "Failed to generate study transform";
        setError(msg);
        addToast?.(`Error: ${msg}`, "error");
      } finally {
        setIsGenerating(false);
      }
    },
    [activePreset, images, topicHint, classGrade, subject, resultsMap, addToast]
  );

  const activeResult: MagicStudioResult | null = resultsMap[activePreset] || null;

  return {
    images,
    addImageBase64,
    addImageFile,
    removeImage,
    clearImages,
    activePreset,
    setActivePreset,
    isGenerating,
    error,
    resultsMap,
    activeResult,
    triggerTransform
  };
}
