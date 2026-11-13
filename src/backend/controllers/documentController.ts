import { Request, Response } from "express";
import { resolveApiKey, generateContentWithRetry, sendApiError } from "../config/gemini";
import { getOrCreateSession, getSession, setGlobalActiveDocument } from "../state/sessionStore";
import {
  buildDocumentAnalysisPrompt,
  buildDocumentFallbackMarkdown,
} from "../services/documentPromptService";
import { resolveDocumentMetadata } from "../services/documentMetadataService";

/**
 * Handles document upload, Gemini AI multimodal vision extraction,
 * subject/chapter resolution, and session state persistence.
 */
export async function uploadDocumentHandler(req: Request, res: Response) {
  const { filename, mimeType, base64Data, mode, sessionId, files } = req.body;

  // Support both multi-file payload (files array) and legacy single-file payload
  const rawFiles: Array<{ filename?: string; mimeType?: string; base64Data?: string }> =
    Array.isArray(files) && files.length > 0
      ? files
      : base64Data && filename
      ? [{ filename, mimeType, base64Data }]
      : [];

  if (rawFiles.length === 0) {
    return res.status(400).json({ error: "Missing uploaded document or image file in request body." });
  }

  const primaryFile = rawFiles[0];
  const primaryName = primaryFile.filename || filename || "Uploaded Chapter";
  const primaryMime = primaryFile.mimeType || mimeType || "image/jpeg";
  const effectiveFilename = rawFiles.length > 1
    ? (filename || `${primaryName.replace(/\.[^/.]+$/, "")} (+${rawFiles.length - 1} pages)`)
    : primaryName;

  try {
    console.log(`[REST Server] Processing ${rawFiles.length} uploaded file(s): ${effectiveFilename} (${primaryMime}), mode: ${mode || "explain"}`);

    let isTextFile = false;
    let textContent = "";
    const lowerName = primaryName.toLowerCase();
    const lowerMime = primaryMime.toLowerCase();

    const isTextExt = [".txt", ".md", ".markdown", ".json", ".csv", ".html", ".xml", ".js", ".ts", ".tsx", ".jsx"].some((e) => lowerName.endsWith(e));
    if (rawFiles.length === 1 && (lowerMime.startsWith("text/") || lowerMime.includes("json") || lowerMime.includes("javascript") || lowerMime.includes("xml") || isTextExt)) {
      isTextFile = true;
      try {
        textContent = Buffer.from(primaryFile.base64Data || "", "base64").toString("utf-8");
      } catch (errDec) {
        console.error("[REST Server] Failed to decode base64 text file content:", errDec);
        isTextFile = false;
      }
    }

    const isPodcastMode = mode === "podcast" || mode === "audio_overview" || mode === "audio";
    const isPYQMode = mode === "pyq";
    const isSocraticMode = mode === "socratic";
    const isMistakeMode = mode === "mistake";
    const isDoubtMode = mode === "doubt";
    const isCheatSheetMode = mode === "cheatsheet";

    let markdown = "";

    // Fast-path for already formatted markdown / plain text files
    const hasExistingHeaders = textContent && (textContent.includes("# ") || textContent.includes("## "));
    if (isTextFile && hasExistingHeaders && textContent.trim().length > 40) {
      console.log(`[REST Server] Fast-path active for structured text file: ${effectiveFilename}`);
      markdown = textContent.trim();
    } else {
      const payloadParts: any[] = [];
      if (isTextFile) {
        console.log(`[REST Server] Identified as text file. Sending parsed string buffer: ${textContent.length} characters.`);
        payloadParts.push({
          text: `The syllabus/document filename is: "${effectiveFilename}". Here are the contents:\n\n${textContent}`
        });
      } else {
        // Multi-image or single image/PDF: Add each item as inlineData
        for (const item of rawFiles.slice(0, 10)) {
          if (!item.base64Data) continue;
          const cleanB64 = item.base64Data.includes(",") ? item.base64Data.split(",")[1] : item.base64Data;
          const itemMime = item.mimeType || "image/jpeg";
          payloadParts.push({
            inlineData: {
              mimeType: itemMime,
              data: cleanB64,
            },
          });
        }
      }

      const textPrompt = buildDocumentAnalysisPrompt(mode);
      const extractionPayloadParts = [
        ...payloadParts,
        { text: textPrompt }
      ];

      try {
        console.log(`[REST Server] Actively extracting syllabus content for: "${filename}"`);

        const apiKey = resolveApiKey(req);
        // Use gemini-3.8-flash with generous timeout for high-accuracy multimodal image extraction
        const extractionResponse = await generateContentWithRetry({
          model: "gemini-3.8-flash",
          contents: { parts: extractionPayloadParts },
        }, 3, 1000, apiKey, 60000);

        markdown = extractionResponse && extractionResponse.text ? extractionResponse.text : "";
        if (!markdown || markdown.trim().length === 0) {
          throw new Error("Gemini returned empty syllabus text.");
        }
      } catch (aiErr: any) {
        console.warn(`[REST Server] Notice during AI document extraction for "${filename}": ${aiErr?.message || aiErr}`);
        if (isTextFile && textContent) {
          markdown = textContent;
        } else {
          return res.status(422).json({
            success: false,
            error: "Unable to extract readable syllabus content from this document. Please ensure the image is clear and well-lit, or upload a PDF/text file.",
            details: aiErr?.message || String(aiErr),
          });
        }
      }
    }

    // Resolve chapter, subject, and PYQ metadata via dedicated service
    const metadata = await resolveDocumentMetadata(markdown, effectiveFilename, isPYQMode);
    const {
      detectedTitle,
      detectedChapter,
      normalizedSubject,
      isQuestionPaper,
      validationReason,
      detectedDocType,
    } = metadata;

    console.log(`[REST Server] Subject detected for "${effectiveFilename}": "${normalizedSubject}", Title: "${detectedTitle}"`);

    // Save to the active document state strictly scoped to this sessionId
    const sessionState = getOrCreateSession(sessionId);
    sessionState.activeDocument = {
      filename: effectiveFilename,
      mimeType: primaryMime,
      markdown,
      mode: isPodcastMode ? "podcast" : isSocraticMode ? "socratic" : isMistakeMode ? "mistake" : isDoubtMode ? "doubt" : isCheatSheetMode ? "cheatsheet" : isPYQMode ? "pyq" : "explain",
      detectedSubject: normalizedSubject,
    };
    setGlobalActiveDocument(sessionState.activeDocument);

    sessionState.activeSessionBackup = {
      history: [],
      teachingPhase: "intro",
      whiteboardNotes: "",
      activeTopicIndex: 0,
    };

    console.log(`[REST Server] Document parsed successfully for session "${sessionState.sessionId}". Character length: ${markdown.length}, isQuestionPaper: ${isQuestionPaper}, pages: ${rawFiles.length}`);

    return res.json({
      success: true,
      sessionId: sessionState.sessionId,
      filename: effectiveFilename,
      detectedTitle,
      detectedChapter: detectedChapter || detectedTitle,
      mimeType: primaryMime,
      markdown,
      mode: sessionState.activeDocument.mode,
      detectedSubject: normalizedSubject,
      isQuestionPaper,
      validationReason,
      detectedDocType,
      pageCount: rawFiles.length,
    });
  } catch (err: any) {
    console.error("[REST Server] Error parsing document with Gemini:", err);
    return sendApiError(res, "Error occurred while processing the document", err);
  }
}

/**
 * Retrieves the currently active document for the requested session.
 * Uses lazy read-only getSession to prevent allocating phantom memory for non-existent sessions.
 */
export function getActiveDocumentHandler(req: Request, res: Response) {
  const sessionId = (req.query.sessionId as string) || (req.headers["x-session-id"] as string);
  if (!sessionId || sessionId.trim() === "" || sessionId === "default") {
    return res.json({ activeDocument: null, sessionId: null });
  }
  const sessionState = getSession(sessionId);
  return res.json({
    activeDocument: sessionState ? sessionState.activeDocument : null,
    sessionId: sessionState ? sessionState.sessionId : sessionId.trim(),
  });
}

/**
 * Explicitly sets or replaces the active document in session storage.
 */
export function setActiveDocumentHandler(req: Request, res: Response) {
  const { sessionId, activeDocument: clientDoc, resetSession } = req.body;
  const sessionState = getOrCreateSession(sessionId);
  sessionState.activeDocument = clientDoc;
  setGlobalActiveDocument(clientDoc || null);
  if (resetSession || (clientDoc && clientDoc.mode === "open_board")) {
    sessionState.activeSessionBackup = {
      history: [],
      teachingPhase: "intro",
      whiteboardNotes: "",
      activeTopicIndex: 0,
      isSessionPaused: false,
    };
  }
  return res.json({ success: true, sessionId: sessionState.sessionId });
}

/**
 * Clears the active document and resets the teaching session backup.
 */
export function clearDocumentHandler(req: Request, res: Response) {
  const { sessionId } = req.body;
  if (sessionId && sessionId.trim() !== "" && sessionId !== "default") {
    const sessionState = getSession(sessionId);
    if (sessionState) {
      sessionState.activeDocument = null;
      sessionState.activeSessionBackup = {
        history: [],
        teachingPhase: "intro",
        whiteboardNotes: "",
        activeTopicIndex: 0,
      };
    }
  }
  setGlobalActiveDocument(null);
  return res.json({ success: true });
}
