/**
 * youtubeImportClient.ts
 * Client service to parse educational YouTube video lectures and build blackboard curriculum.
 * Strict < 150 LOC, 100% modular.
 */
import { apiFetch } from "../utils/apiConfig";

export interface ParseYouTubeLecturePayload {
  youtubeUrl: string;
  grade?: string;
  board?: string;
  subject?: string;
  medium?: string;
  sessionId?: string;
}

export interface ParseYouTubeLectureResult {
  success: boolean;
  filename?: string;
  detectedTitle?: string;
  detectedChapter?: string;
  mimeType?: string;
  markdown?: string;
  mode?: "explain";
  detectedSubject?: string;
  sessionId?: string;
  videoId?: string;
  error?: string;
}

async function executeParseRequest(
  payload: ParseYouTubeLecturePayload,
  cleanUrl: string,
  timeoutMs = 90000
): Promise<ParseYouTubeLectureResult> {
  const controller = new AbortController();
  const timer = setTimeout(() => {
    controller.abort(new DOMException("YouTube lecture processing timed out after 90 seconds.", "TimeoutError"));
  }, timeoutMs);

  try {
    const res = await apiFetch("/api/parse-youtube", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      signal: controller.signal,
      body: JSON.stringify({
        youtubeUrl: cleanUrl,
        grade: payload.grade || "Class 10",
        board: payload.board || "CBSE",
        subject: payload.subject || "Science & Math",
        medium: payload.medium || "Hinglish",
        sessionId: payload.sessionId,
      }),
    });

    clearTimeout(timer);

    if (!res.ok) {
      let errMsg = `Server returned error (${res.status})`;
      try {
        const errJson = await res.json();
        if (errJson?.error) errMsg = errJson.error;
      } catch (_) {}
      return { success: false, error: errMsg };
    }

    const data = await res.json();
    if (!data || !data.success) {
      return {
        success: false,
        error: data?.error || "Failed to extract YouTube lecture notes.",
      };
    }

    return {
      success: true,
      filename: data.filename || `YouTube: Video Lecture`,
      mimeType: "video/youtube",
      markdown: data.markdown || "",
      mode: "explain",
      detectedSubject: data.detectedSubject,
      sessionId: data.sessionId,
      videoId: data.videoId,
    };
  } catch (err: any) {
    clearTimeout(timer);
    throw err;
  }
}

export async function parseYouTubeLectureClient(
  payload: ParseYouTubeLecturePayload
): Promise<ParseYouTubeLectureResult> {
  const rawUrl = payload.youtubeUrl?.trim() || "";
  const cleanUrl = rawUrl.replace(/^['"]+|['"]+$/g, "").trim();

  if (!cleanUrl) {
    return { success: false, error: "Please provide a valid YouTube video URL." };
  }

  // Attempt 1
  try {
    return await executeParseRequest(payload, cleanUrl);
  } catch (err: any) {
    const isAbort =
      err?.name === "AbortError" ||
      err?.name === "TimeoutError" ||
      err?.message?.includes("aborted") ||
      err?.message?.includes("timed out");

    if (isAbort) {
      console.warn("[YouTube Client] Lecture processing timed out or was cancelled:", err?.message || err);
      return {
        success: false,
        error: "Lecture processing timed out. Please check your network or try a different video link.",
      };
    }

    console.warn("[YouTube Client] Attempt 1 failed with network error, retrying once...", err?.message);
    // Transient retry after 1.2s delay for recoverable network drops
    await new Promise((resolve) => setTimeout(resolve, 1200));

    try {
      return await executeParseRequest(payload, cleanUrl);
    } catch (retryErr: any) {
      console.warn("[YouTube Client] Network failure after retry:", retryErr?.message || retryErr);
      const isRetryTimeout =
        retryErr?.name === "AbortError" ||
        retryErr?.name === "TimeoutError" ||
        retryErr?.message?.includes("aborted") ||
        retryErr?.message?.includes("timed out");
      return {
        success: false,
        error: isRetryTimeout
          ? "Lecture processing timed out. Please check your network and try again."
          : retryErr?.message || "Could not connect to lecture parser. Please check internet connection.",
      };
    }
  }
}
