/**
 * useTopicAutoDetect.ts
 * Manages topic state and triggers AI-assisted chapter title detection
 * from uploaded documents, ignoring raw camera/scanner filenames.
 * Adheres strictly to < 300 LOC cap and mobile ergonomics.
 */
import { useState, useCallback } from "react";
import { ChapterSourceItem } from "../../../types";
import { apiFetch } from "../../../utils/apiConfig";

export const isCameraOrJunkFilename = (name: string): boolean => {
  const clean = name.replace(/\.[^/.]+$/, "").trim();
  return (
    /^(IMG|IMAGE|SCAN|DOC|WA|PXL|DSC|PHOTO|FILE|WP|NOTES|NOTE|ASSIGNMENT|HOMEWORK|REVISION|TEST|PAPER|CHAPTER|LECTURE|PAGE|CH)[-_0-9A-Z]*/i.test(clean) ||
    /^[0-9\s_.-]+$/.test(clean) ||
    clean.length < 4 ||
    !/\s/.test(clean)
  );
};

export function useTopicAutoDetect(subject = "Science", initialTopic = "") {
  const [customTopic, setCustomTopic] = useState(initialTopic || "");
  const [isDetectingTopic, setIsDetectingTopic] = useState(false);

  const autoDetectTopicFromSources = useCallback(
    (newSources: ChapterSourceItem[]) => {
      if (!newSources || newSources.length === 0) return;
      const firstSrc = newSources[0];
      const cleanName = firstSrc.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ").trim();

      // If document or image has contents, trigger smart title detection
      if (firstSrc.fileBase64 || firstSrc.text) {
        setIsDetectingTopic(true);
        apiFetch("/api/detect-topic", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fileBase64: firstSrc.fileBase64,
            mimeType: firstSrc.mimeType,
            text: firstSrc.text,
            filename: firstSrc.name,
            subject,
          }),
        })
          .then((res) => res.json())
          .then((data) => {
            if (data?.success && data?.topic && !isCameraOrJunkFilename(data.topic)) {
              setCustomTopic(data.topic);
            } else if (!isCameraOrJunkFilename(firstSrc.name)) {
              setCustomTopic(cleanName);
            } else {
              setCustomTopic((prev) => (!prev ? `${subject} Chapter Concept` : prev));
            }
          })
          .catch(() => {
            if (!isCameraOrJunkFilename(firstSrc.name)) {
              setCustomTopic(cleanName);
            } else {
              setCustomTopic((prev) => (!prev ? `${subject} Chapter Concept` : prev));
            }
          })
          .finally(() => setIsDetectingTopic(false));
      } else if (!isCameraOrJunkFilename(firstSrc.name)) {
        setCustomTopic((prev) => (!prev || isCameraOrJunkFilename(prev) ? cleanName : prev));
      }
    },
    [subject]
  );

  return {
    customTopic,
    setCustomTopic,
    isDetectingTopic,
    autoDetectTopicFromSources,
  };
}
