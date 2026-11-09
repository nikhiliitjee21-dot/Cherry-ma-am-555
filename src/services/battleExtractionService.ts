/**
 * battleExtractionService.ts
 * Client-side service for converting syllabus documents & extracting AI Battle Arena MCQs.
 */
import { apiFetch } from "../utils/apiConfig";

export interface ExtractBattleQuestionsParams {
  title: string;
  subject: string;
  grade: string;
  chapter?: string;
  file?: File | null;
  numQuestions?: number;
  timePerQuestion?: number;
  difficulty?: string;
}

/**
 * Converts a browser File object to a base64 encoded string.
 */
export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      const base64 = dataUrl.split(",")[1] || "";
      resolve(base64);
    };
    reader.onerror = (err) => reject(err);
    reader.readAsDataURL(file);
  });
}

/**
 * Calls /api/battle-room/extract-syllabus to generate synchronized MCQs
 * from an uploaded syllabus PDF/notes document or curriculum chapter.
 */
export async function extractBattleQuestions(
  params: ExtractBattleQuestionsParams
): Promise<any[]> {
  let base64Data: string | undefined;
  let mimeType: string | undefined;
  let filename: string | undefined;

  if (params.file) {
    try {
      base64Data = await fileToBase64(params.file);
      mimeType = params.file.type || "application/pdf";
      filename = params.file.name;
    } catch (readErr) {
      console.warn("[Battle Extraction Service] File read warning:", readErr);
    }
  }

  const payload = {
    title: params.title,
    subject: params.subject,
    grade: params.grade,
    chapter: params.chapter,
    filename,
    mimeType,
    base64Data,
    numQuestions: params.numQuestions || 10,
    timePerQuestion: params.timePerQuestion || 30,
    difficulty: params.difficulty || "Medium",
  };

  const abortCtrl = new AbortController();
  const timeoutId = setTimeout(() => abortCtrl.abort(), 28000);

  try {
    const response = await apiFetch("/api/battle-room/extract-syllabus", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: abortCtrl.signal,
      body: JSON.stringify(payload),
    });
    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`Server returned status ${response.status}`);
    }

    const data = await response.json();
    if (data?.success && Array.isArray(data.questions) && data.questions.length > 0) {
      return data.questions;
    }

    if (Array.isArray(data?.questions) && data.questions.length > 0) {
      return data.questions;
    }

    return [];
  } catch (err: any) {
    clearTimeout(timeoutId);
    console.warn("[Battle Extraction Service] Extract syllabus fallback:", err?.message || err);
    return [];
  }
}
