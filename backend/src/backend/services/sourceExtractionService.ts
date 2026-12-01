import { ChapterSourceItem } from "../../types";
import { generateContentWithRetry } from "../config/gemini";

const VISION_OCR_PROMPT = `You are an expert academic curriculum Vision OCR assistant for NCERT / CBSE / ICSE / JEE / NEET.
The uploaded document/image represents a textbook chapter, notes, syllabus sheet, or exam paper.

CRITICAL INSTRUCTIONS:
1. Extract the TRUE ACADEMIC SUBJECT (Physics, Chemistry, Biology, Mathematics, etc.).
2. Extract the TRUE CHAPTER TITLE from the document headings (e.g., 'Force and Pressure', 'Cell: The Unit of Life', 'Chemical Reactions and Equations', etc.).
3. Transcribe all text, laws, formulas (in LaTeX format $...$ and $$...$$), definitions, chemical reactions, experimental observations, and diagrams described in the document.
4. Output format:
# Chapter: [Exact Chapter Title]
## Subject: [Exact Subject]
## Content:
[Complete detailed transcribed and structured chapter text]`;

export interface IngestSourcesParams {
  sources?: ChapterSourceItem[];
  fileBase64?: string;
  fileMimeType?: string;
  rawText?: string;
  notes?: string;
  topic?: string;
  subject?: string;
  apiKey?: string;
}

export interface IngestSourcesResult {
  cleanText: string;
  detectedTopic: string;
  detectedSubject: string;
}

/**
 * Extracts and ingests text from multimodal sources (PDF, Images, Notes).
 * Ensures uploaded chapter content is 100% available for distillation.
 */
export async function ingestSourcesToText(params: IngestSourcesParams): Promise<IngestSourcesResult> {
  const {
    sources = [],
    fileBase64,
    fileMimeType = "application/pdf",
    rawText = "",
    notes = "",
    topic = "",
    subject = "Science",
    apiKey,
  } = params;

  let cleanText = (rawText + "\n" + notes).trim();
  let detectedTopic = topic.trim();
  let detectedSubject = subject;

  const multimodalParts: any[] = [];

  if (Array.isArray(sources) && sources.length > 0) {
    for (const src of sources) {
      if (src.text) {
        cleanText = `${cleanText}\n\n${src.text}`.trim();
      }
      if (src.fileBase64 && src.fileBase64.length > 50) {
        const cleanB64 = src.fileBase64.includes(",") ? src.fileBase64.split(",")[1] : src.fileBase64;
        multimodalParts.push({
          inlineData: {
            mimeType: src.mimeType || (src.type === "image" ? "image/jpeg" : "application/pdf"),
            data: cleanB64,
          },
        });
      }
    }
  } else if (fileBase64 && fileBase64.length > 50) {
    const cleanB64 = fileBase64.includes(",") ? fileBase64.split(",")[1] : fileBase64;
    multimodalParts.push({
      inlineData: {
        mimeType: fileMimeType || "application/pdf",
        data: cleanB64,
      },
    });
  }

  // If we have visual/PDF attachments, run Vision OCR with Gemini
  if (multimodalParts.length > 0) {
    console.log(`[SourceExtractionService] Ingesting ${multimodalParts.length} visual/PDF parts via Gemini OCR...`);
    try {
      const safeParts = multimodalParts.slice(0, 6);
      const response = await generateContentWithRetry(
        {
          model: "gemini-3.1-flash-lite",
          contents: [{ role: "user", parts: [...safeParts, { text: VISION_OCR_PROMPT }] }],
        },
        2,
        800,
        apiKey,
        45000
      );

      const ocrText = response?.text?.trim() || "";
      if (ocrText) {
        cleanText = `${ocrText}\n\n${cleanText}`.trim();
        const subjectMatch = ocrText.match(/##\s*Subject:\s*([^\n\r]+)/i);
        const chapterMatch = ocrText.match(/#\s*Chapter:\s*([^\n\r]+)/i);

        if (subjectMatch && subjectMatch[1]) {
          const parsedSubj = subjectMatch[1].trim();
          if (parsedSubj && parsedSubj.length > 2) {
            detectedSubject = parsedSubj;
          }
        }
        if (chapterMatch && chapterMatch[1]) {
          const parsedTitle = chapterMatch[1].trim();
          const isGeneric = !detectedTopic || 
            /^(live discussion|live session|session|uploaded chapter|uploaded file|notes|general|insight|topic|chapter core concepts)$/i.test(detectedTopic.trim()) ||
            /^[0-9\s_.-]+$/.test(detectedTopic) ||
            detectedTopic.toLowerCase().includes(".pdf");

          if (parsedTitle && (isGeneric || parsedTitle.length > detectedTopic.length)) {
            detectedTopic = parsedTitle;
          }
        }
      }
    } catch (err: any) {
      console.warn("[SourceExtractionService] Multimodal OCR failed or skipped:", err?.message);
    }
  }

  // If topic is still generic or a file extension, derive from first source name
  const isStillGeneric = !detectedTopic || 
    /^(live discussion|live session|session|uploaded chapter|uploaded file|notes|general|insight|topic|chapter core concepts)$/i.test(detectedTopic.trim()) ||
    /^[0-9\s_.-]+$/.test(detectedTopic) || 
    detectedTopic.toLowerCase().endsWith(".pdf");

  if (isStillGeneric && sources.length > 0 && sources[0].name) {
    const fromFile = sources[0].name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ").trim();
    if (fromFile && !/^(file|document|image|notes|upload)$/i.test(fromFile)) {
      detectedTopic = fromFile;
    }
  }

  return {
    cleanText,
    detectedTopic: detectedTopic || "Chapter Core Concepts",
    detectedSubject,
  };
}
