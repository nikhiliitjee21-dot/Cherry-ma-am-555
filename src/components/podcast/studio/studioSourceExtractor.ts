import { compressImageIfPossible } from "../../../utils/imageCompressor";
import { getActiveApiKey } from "../../../utils/geminiKeyStorage";
import { apiFetch } from "../../../utils/apiConfig";

export interface ExtractedDocumentResult {
  text: string;
  detectedSubject?: string;
  topicName: string;
}

/**
 * Extracts and detects topic name and subject from uploaded document (PDF, TXT, MD, Image)
 */
export async function extractDocumentContent(
  file: File,
  fallbackSubject: string
): Promise<ExtractedDocumentResult> {
  let base64Data = "";
  let resolvedMime = file.type || "application/pdf";
  let textContent = "";

  if (file.type.includes("text") || file.name.endsWith(".txt") || file.name.endsWith(".md")) {
    textContent = await file.text();
    resolvedMime = "text/plain";
    base64Data = btoa(unescape(encodeURIComponent(textContent)));
  } else {
    const dataUrl = await compressImageIfPossible(file, 1200, 0.7);
    const parts = (dataUrl || "").split(",");
    base64Data = parts[1] || "";
    if (file.name.endsWith(".pdf")) resolvedMime = "application/pdf";
    else if (file.name.endsWith(".jpg") || file.name.endsWith(".jpeg")) resolvedMime = "image/jpeg";
    else if (file.name.endsWith(".png")) resolvedMime = "image/png";
  }

  const activeKey = getActiveApiKey();
  const res = await apiFetch("/api/upload-document", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(activeKey ? { "x-gemini-api-key": activeKey } : {}),
    },
    body: JSON.stringify({
      filename: file.name,
      mimeType: resolvedMime,
      base64Data,
      mode: "podcast",
      apiKey: activeKey || undefined,
    }),
  });

  if (!res.ok) throw new Error(`Upload returned status ${res.status}`);

  const data = await res.json();
  const extractedContent = data.markdown || data.content || (data.topics && data.topics.join("\n")) || textContent || "";
  const detectedSubj = data.detectedSubject;

  const cleanName = file.name.replace(/\.[^/.]+$/, "");
  let finalTitle = data.detectedTitle || data.detectedChapter || "";
  if (!finalTitle || /^[0-9\s_.-]+$/.test(finalTitle) || (cleanName && finalTitle.toLowerCase() === cleanName.toLowerCase() && /^[0-9\s_.-]+$/.test(cleanName))) {
    const headingMatches = extractedContent.match(/^#+\s*(?:Chapter|Topic)?[:\s]*(.+)$/gim) || [];
    for (const hm of headingMatches) {
      const candidate = hm.replace(/^#+\s*(?:Chapter|Topic)?[:\s]*/i, "").replace(/[\*\_\[\]`#]/g, "").trim();
      if (candidate.length > 2 && !/^[0-9\s_.-]+$/.test(candidate) && !/subject/i.test(candidate)) {
        finalTitle = candidate;
        break;
      }
    }
  }
  if (!finalTitle || /^[0-9\s_.-]+$/.test(finalTitle)) {
    const lines = extractedContent.split("\n").map((l: string) => l.trim()).filter((l: string) => l.length > 3 && !/^[0-9\s_.-]+$/.test(l) && !/^[-*_#`~=]+$/.test(l));
    if (lines.length > 0) finalTitle = lines[0].slice(0, 60).replace(/^[#*_\s]+/, "").trim();
  }
  if (!finalTitle || /^[0-9\s_.-]+$/.test(finalTitle)) {
    finalTitle = `${detectedSubj || fallbackSubject || "Curriculum"} Core Overview`;
  }

  return {
    text: extractedContent.slice(0, 10000),
    detectedSubject: detectedSubj,
    topicName: finalTitle,
  };
}

/**
 * Detects subject from keywords in pasted text
 */
export function detectSubjectFromPastedText(text: string): string | null {
  if (/(\bNH_?3\b|ammonia|hydrochloric|nitric|sulfuric|acid|base|salt|bond|reaction|organic|element|periodic|equilibrium|titration|molar)/i.test(text)) {
    return "Chemistry";
  }
  if (/\b(velocity|acceleration|displacement|kinematics|gravitation|momentum|optics|reflection|refraction|lens|mirror|electricity|circuit|resistor|ohm|magnetic|wavelength|sound|frequency|newton|joule|watt)\b/i.test(text)) {
    return "Physics";
  }
  if (/\b(cell|tissue|organ|photosynthesis|respiration|mitosis|meiosis|dna|rna|gene|heredity|evolution|bacteria|virus|plant|animal|chlorophyll)\b/i.test(text)) {
    return "Biology";
  }
  if (/\b(algebra|polynomial|quadratic|equation|trigonometry|triangle|circle|derivative|integral|matrix|probability|statistics)\b/i.test(text)) {
    return "Mathematics";
  }
  if (/\b(gdp|inflation|deflation|monetary|fiscal|demand|supply|macroeconomics|microeconomics|market|equilibrium|price index|banking|rbi)\b/i.test(text)) {
    return "Economics";
  }
  return null;
}

/**
 * Detects topic name from first heading or non-empty line of pasted text
 */
export function detectTopicFromPastedText(text: string): string | null {
  const headingMatch = text.match(/^#+\s*(?:Chapter|Topic)?[:\s]*(.+)$/im);
  if (headingMatch && headingMatch[1]) {
    const cleanH = headingMatch[1].replace(/[\*\_\[\]`#]/g, "").trim();
    if (cleanH.length > 2 && !/^[0-9\s_.-]+$/.test(cleanH)) return cleanH;
  }
  const firstLine = text.trim().split("\n")[0].replace(/^#+\s*/, "").slice(0, 50).trim();
  if (firstLine.length > 3 && !/^[0-9\s_.-]+$/.test(firstLine)) return firstLine;
  return null;
}
