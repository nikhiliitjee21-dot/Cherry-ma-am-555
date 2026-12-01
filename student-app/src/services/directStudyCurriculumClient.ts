/**
 * directStudyCurriculumClient.ts
 * Client service to request rich Socratic chalkboard curriculum for Direct Study topics.
 * Strict < 150 LOC, 100% modular.
 */
import { apiFetch } from "../utils/apiConfig";
import { buildDirectStudyMarkdown } from "./directStudyCurriculumBuilder";

export interface GenerateDirectStudyClientPayload {
  topicTitle: string;
  grade?: string;
  board?: string;
  subject?: string;
  medium?: string;
  sessionId?: string;
}

export interface GenerateDirectStudyClientResult {
  success: boolean;
  filename: string;
  detectedTitle?: string;
  detectedChapter?: string;
  mimeType: string;
  markdown: string;
  mode: "explain";
  detectedSubject: string;
  sessionId?: string;
  error?: string;
}

export async function generateDirectStudyCurriculumClient(
  payload: GenerateDirectStudyClientPayload,
  timeoutMs = 60000
): Promise<GenerateDirectStudyClientResult> {
  const cleanTitle = (payload.topicTitle || "").trim();
  const effectiveSub = payload.subject || "Science & Math";

  if (!cleanTitle) {
    return {
      success: false,
      filename: "Direct Lecture.md",
      mimeType: "text/markdown",
      markdown: "",
      mode: "explain",
      detectedSubject: effectiveSub,
      error: "Topic title cannot be empty.",
    };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await apiFetch("/api/direct-study/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      signal: controller.signal,
      body: JSON.stringify({
        topicTitle: cleanTitle,
        grade: payload.grade || "Class 10",
        board: payload.board || "CBSE",
        subject: effectiveSub,
        medium: payload.medium || "Hinglish",
        sessionId: payload.sessionId,
      }),
    });

    clearTimeout(timer);

    if (!res.ok) {
      let errMsg = `Server returned HTTP ${res.status}`;
      try {
        const errJson = await res.json();
        if (errJson?.error) errMsg = errJson.error;
      } catch (_) {}
      throw new Error(errMsg);
    }

    const data = await res.json();
    if (!data || !data.success) {
      throw new Error(data?.error || "Failed to generate direct study curriculum.");
    }

    return {
      success: true,
      filename: data.filename || `${cleanTitle}.md`,
      detectedTitle: data.detectedTitle || cleanTitle,
      detectedChapter: data.detectedChapter || cleanTitle,
      mimeType: "text/markdown",
      markdown: data.markdown || "",
      mode: "explain",
      detectedSubject: data.detectedSubject || effectiveSub,
      sessionId: data.sessionId || payload.sessionId,
    };
  } catch (err: any) {
    clearTimeout(timer);
    console.warn("[Direct Study Client] Fetch failed, applying client fallback:", err?.message || err);

    // Reliable domain-accurate fallback so student is never blocked even if offline
    const fallbackMarkdown = buildDirectStudyMarkdown({
      topicTitle: cleanTitle,
      subject: effectiveSub,
      grade: payload.grade || "Class 10",
      board: payload.board || "CBSE",
    });

    return {
      success: true,
      filename: `${cleanTitle}.md`,
      detectedTitle: cleanTitle,
      detectedChapter: cleanTitle,
      mimeType: "text/markdown",
      markdown: fallbackMarkdown,
      mode: "explain",
      detectedSubject: effectiveSub,
      sessionId: payload.sessionId,
    };
  }
}
