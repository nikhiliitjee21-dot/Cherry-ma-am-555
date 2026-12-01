/**
 * Utility functions for text cleaning, clipboard copying, and speech synthesis
 */

export const cleanHomeworkText = (text: string): string => {
  if (!text) return text;
  const lines = text.split("\n");
  let inWorkingSection = false;

  const cleanedLines = lines.map((line) => {
    const trimmed = line.trim();
    if (trimmed.includes("Step-by-Step") || trimmed.includes("Answer:") || trimmed.includes("Given Data")) {
      inWorkingSection = true;
    } else if (trimmed.includes("Final Answer:") || trimmed.includes("Tip for Notebook:")) {
      inWorkingSection = false;
    }

    if (inWorkingSection || /^\s*(?:\d+[\.\)]|Step\s*\d+\:?)\s+(?!Question|Answer|Tip|Subject)/i.test(line)) {
      return line.replace(/^\s*(?:\d+[\.\)]|Step\s*\d+\:?)\s+(?!Question|Answer|Tip|Subject)/i, "");
    }
    return line;
  });

  return cleanedLines.join("\n");
};

export const fallbackCopyText = (text: string) => {
  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
  } catch (_) {}
};

export const copyHomeworkSolution = (
  text: string,
  msgId: string,
  onCopied: (id: string) => void,
  addToast: (msg: string, type: "success" | "error" | "info") => void
) => {
  const textWithoutSteps = cleanHomeworkText(text);
  const cleanText = textWithoutSteps
    .replace(/```xml[\s\S]*?```/gi, "")
    .replace(/```svg[\s\S]*?```/gi, "")
    .replace(/\$\$/g, "")
    .replace(/\\\[|\\\]/g, "");

  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(cleanText).catch(() => {
        fallbackCopyText(cleanText);
      });
    } else {
      fallbackCopyText(cleanText);
    }
    onCopied(msgId);
    addToast("Copied to clipboard! Ready to write in notebook 📋", "success");
    setTimeout(() => onCopied(""), 2500);
  } catch {
    fallbackCopyText(cleanText);
    onCopied(msgId);
    addToast("Copied to clipboard! 📋", "success");
    setTimeout(() => onCopied(""), 2500);
  }
};
