/**
 * quizDocumentService.ts
 * Client service to upload chapter files/photos, trigger Gemini Vision OCR,
 * and parse structured ExtractedTopicItem[] with LaTeX formulas for Quiz generation.
 * Strict < 120 LOC, 100% modular.
 */
import { ExtractedTopicItem } from "../components/quiz/quizTypes";
import { compressImageIfPossible } from "../utils/imageCompressor";
import { apiFetch } from "../utils/apiConfig";
import { getActiveApiKey } from "../utils/geminiKeyStorage";

export interface UploadQuizChapterResult {
  success: boolean;
  filename: string;
  detectedChapter: string;
  detectedSubject: string;
  topics: ExtractedTopicItem[];
  rawMarkdown: string;
  error?: string;
}

/**
 * Converts a browser File object (image, PDF) into base64 payload.
 * Automatically downsamples multi-megapixel camera photos to prevent payload failure.
 */
export async function readFileAsBase64(file: File): Promise<{ base64Data: string; mimeType: string }> {
  const isImage =
    (Boolean(file.type) && file.type.startsWith("image/")) ||
    /\.(jpe?g|png|webp|gif|bmp|heic|tiff)$/i.test(file.name);

  if (isImage) {
    try {
      const dataUrl = await compressImageIfPossible(file, 1400, 0.78);
      if (dataUrl) {
        const match = dataUrl.match(/^data:([^;]+);base64,(.+)$/);
        if (match) {
          return { mimeType: match[1], base64Data: match[2] };
        }
      }
    } catch (compressErr) {
      console.warn("[quizDocumentService] Image compression warning:", compressErr);
    }
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      const match = result.match(/^data:([^;]+);base64,(.+)$/);
      if (match) {
        resolve({ mimeType: match[1], base64Data: match[2] });
      } else {
        const commaIdx = result.indexOf(",");
        resolve({
          mimeType: file.type || "application/octet-stream",
          base64Data: commaIdx >= 0 ? result.slice(commaIdx + 1) : result,
        });
      }
    };
    reader.onerror = (err) => reject(err);
    reader.readAsDataURL(file);
  });
}

/**
 * Parses Gemini markdown output into structured ExtractedTopicItem[] with formulas.
 */
export function parseExtractedTopicsFromMarkdown(markdown: string, fallbackChapter: string): ExtractedTopicItem[] {
  if (!markdown || markdown.trim().length === 0) {
    return [{
      index: 0,
      rawTitle: fallbackChapter,
      title: fallbackChapter,
      hasBoardNotes: false,
      boardSnippet: "",
      formulas: [],
      isCurrent: true,
    }];
  }

  const lines = markdown.split("\n");
  const topicBlocks: Array<{ title: string; lines: string[] }> = [];
  let currentBlock: { title: string; lines: string[] } | null = null;

  for (const line of lines) {
    const headingMatch = line.match(/^#{2,4}\s+(.+)$/) || line.match(/^(\d+\.|\*)\s+\*\*([^*]+)\*\*/);
    if (headingMatch) {
      const cleanTitle = (headingMatch[2] || headingMatch[1]).replace(/^[#\d\.\s*]+/, "").trim();
      if (cleanTitle.length > 2 && !cleanTitle.toLowerCase().includes("summary") && !cleanTitle.toLowerCase().includes("overview")) {
        currentBlock = { title: cleanTitle, lines: [] };
        topicBlocks.push(currentBlock);
        continue;
      }
    }
    if (currentBlock) {
      currentBlock.lines.push(line);
    }
  }

  const effectiveBlocks = topicBlocks.length > 0 ? topicBlocks : [
    { title: fallbackChapter || "Core Chapter Concepts", lines: lines.slice(0, 40) }
  ];

  return effectiveBlocks.slice(0, 8).map((block, idx) => {
    const snippet = block.lines.join("\n").trim();
    const formulaMatches = snippet.match(/(\$\$[\s\S]*?\$\$|\\\[[\s\S]*?\\\]|\$[^\$]+\$|[a-zA-Z]\s*=\s*[^,\n;]+)/g) || [];
    const uniqueFormulas = Array.from(new Set(formulaMatches.map((f) => f.replace(/\$/g, "").trim()))).slice(0, 3);

    return {
      index: idx,
      rawTitle: block.title,
      title: block.title,
      hasBoardNotes: snippet.length > 0,
      boardSnippet: snippet.slice(0, 300),
      formulas: uniqueFormulas,
      isCurrent: idx === 0,
    };
  });
}

/**
 * Uploads chapter file(s) (PDF or up to 10 images) to backend and extracts topics via Gemini Vision.
 */
export async function uploadChapterForQuiz(
  files: File | File[] | FileList,
  sessionId?: string | null
): Promise<UploadQuizChapterResult> {
  const fileArray = Array.from(files instanceof FileList ? files : Array.isArray(files) ? files : [files]);
  if (fileArray.length === 0) {
    throw new Error("No files selected for upload.");
  }

  // Support up to 10 images / document pages
  const targetFiles = fileArray.slice(0, 10);

  // Compress & encode all selected images in parallel
  const encodedFiles = await Promise.all(
    targetFiles.map(async (file) => {
      const { base64Data, mimeType } = await readFileAsBase64(file);
      return {
        filename: file.name,
        mimeType,
        base64Data,
      };
    })
  );

  const primary = encodedFiles[0];
  const combinedName = targetFiles.length > 1
    ? `${targetFiles[0].name.replace(/\.[^/.]+$/, "")} (+${targetFiles.length - 1} pages)`
    : targetFiles[0].name;

  const activeKey = getActiveApiKey();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Accept: "application/json",
  };
  if (activeKey) {
    headers["x-gemini-api-key"] = activeKey;
  }

  let res: Response;
  try {
    res = await apiFetch("/api/upload-document", {
      method: "POST",
      headers,
      body: JSON.stringify({
        filename: combinedName,
        mimeType: primary.mimeType,
        base64Data: primary.base64Data,
        files: encodedFiles,
        mode: "cheatsheet",
        sessionId: (sessionId && sessionId !== "default") ? sessionId : undefined,
        apiKey: activeKey || undefined,
      }),
    });
  } catch (netErr: any) {
    console.error("[quizDocumentService] Network error during chapter upload:", netErr);
    throw new Error("Unable to connect to document analyzer. Please verify your connection or try smaller/clearer photos.");
  }

  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData.error || `Upload failed with HTTP ${res.status}`);
  }

  const data = await res.json();
  const detectedChapter = data.detectedChapter || data.detectedTitle || combinedName.replace(/\.[^/.]+$/, "");
  const detectedSubject = data.detectedSubject || "Science";
  const rawMarkdown = data.markdown || "";
  const topics = parseExtractedTopicsFromMarkdown(rawMarkdown, detectedChapter);

  return {
    success: true,
    filename: combinedName,
    detectedChapter,
    detectedSubject,
    topics,
    rawMarkdown,
  };
}
