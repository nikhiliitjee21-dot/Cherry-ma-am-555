/**
 * magicStudioService.ts
 * Core AI transformation engine for 10 high-yield educational presets from uploaded chapter images.
 * Strict < 300 LOC cap, server-side Gemini Vision execution, and structured KaTeX/JSON payloads.
 */
import { generateContentWithRetry, resolveApiKey } from "../config/gemini";
import { generateScientificVisual } from "./visualGenerationService";
import { generateFallbackStudioTransform } from "./magicStudioFallback";
import { MagicStudioPresetId, MagicStudioRequest, MagicStudioResult } from "../../types/magicStudio";

const studioCache = new Map<string, { result: MagicStudioResult; timestamp: number }>();
const MAX_STUDIO_CACHE = 40;

function parseImageData(raw: string): { mimeType: string; data: string } {
  if (raw.startsWith("data:")) {
    const [header, base64] = raw.split(",");
    const mime = header.split(";")[0].replace("data:", "") || "image/jpeg";
    return { mimeType: mime, data: base64 || "" };
  }
  return { mimeType: "image/jpeg", data: raw };
}

function buildPresetPrompt(presetId: MagicStudioPresetId, topicHint?: string): string {
  const base = topicHint ? `Topic context: "${topicHint}". ` : "";
  const prompts: Record<MagicStudioPresetId, string> = {
    sticky: `${base}Extract 4-6 concise high-yield sticky notes from this chapter page: formulas, key laws, constants, and SI units. Format formulas in KaTeX ($...$).`,
    topper: `${base}Create a topper's handwritten-style revision sheet: Core Concept, Equations ($...$), 3 Star Exam Points (⭐), and Margin Pro-Tips.`,
    board5marker: `${base}Structure a 5/5 marks board exam answer: Step 1 (Definition/Statement, 1M), Step 2 (Derivation/Mechanism, 2M), Step 3 (Formula/Diagram Box, 1M), Step 4 (Units/Conclusion, 1M).`,
    trap: `${base}Identify 3 critical traps, examiner tricks, and common student blunders in this topic. Give the blunder, examiner trick, correct method, and pro tip.`,
    visual: `${base}Identify the main physical apparatus or scientific concept shown. Provide a clean summary and describe the ideal visual model.`,
    mindmap: `${base}Break down this topic into a clear concept hierarchy: Central Node, Sub-branches (Types, Formulas, Laws, Practical Applications).`,
    eli5: `${base}Explain this complex topic like I'm 5 years old using a fun, relatable real-world analogy. Keep it engaging, clear, and memorable.`,
    formula: `${base}Extract all mathematical/chemical formulas into a revision deck: Equation ($...$), symbols with units, and conditions where applicable.`,
    mnemonic: `${base}Create catchy mnemonics, acronyms, or rhyming tricks to memorize complex sequences or lists in this topic with decoding table.`,
    deepdive: `${base}Provide a first-principles deep dive: Observation ➔ The 'Why?' question ➔ Derivation logic ➔ Fundamental Scientific Law.`,
    compare: `${base}Construct a clear side-by-side distinction table with comparison parameters (e.g. Concept A vs Concept B, 5-8 points with Basis of Comparison).`,
    timeline: `${base}Extract the chronological sequence of events, scientific discoveries, or process stages in strict order.`,
    questions: `${base}Identify 8-10 most critical, high-frequency exam questions from this content with marks allocation and answer hints.`,
    bullets: `${base}Condense the core topic into 10 high-impact, exam-focused revision bullet points. Highlight key terms.`
  };
  return prompts[presetId] || prompts.sticky;
}

export async function processMagicStudioTransform(
  request: MagicStudioRequest,
  reqOrKey?: any
): Promise<MagicStudioResult> {
  const { presetId, images, topicHint = "", classGrade = "Class 10-12", subject = "Science" } = request;
  const apiKey = resolveApiKey(reqOrKey);

  // Cache check based on preset + hint + image length
  const cacheKey = `${presetId}_${topicHint.trim().toLowerCase()}_${images.length}_${images[0]?.slice(0, 30)}`;
  if (studioCache.has(cacheKey)) {
    return studioCache.get(cacheKey)!.result;
  }

  // Construct inline image/document parts (top 4 pages to avoid multimodal payload overload)
  const imageParts = (images || []).slice(0, 4).map((img) => {
    const { mimeType, data } = parseImageData(img);
    return { inlineData: { mimeType, data } };
  });

  const presetInstruction = buildPresetPrompt(presetId, topicHint);
  const systemPrompt = `You are an elite CBSE/NEET/JEE academic coach.
Analyze the provided chapter/notes images or PDF documents and produce a high-yield study aid for ${classGrade} ${subject}.
Preset requested: ${presetId.toUpperCase()}.
Instruction: ${presetInstruction}
Math formulas must use KaTeX syntax ($...$ for inline, $$...$$ for block).
Return ONLY a valid JSON object matching this schema:
{
  "topicTitle": "Accurate topic name",
  "subtitle": "Short descriptive tagline",
  "markdownContent": "Formatted markdown text breakdown",
  "structuredData": {
    "stickyNotes": [{"id": "1", "title": "...", "content": "...", "color": "amber|emerald|rose|indigo|cyan", "tag": "..."}],
    "boardSteps": [{"stepNumber": 1, "stepTitle": "...", "marks": "1 Mark", "content": "...", "keyFormulaOrLaw": "..."}],
    "traps": [{"trapTitle": "...", "studentBlunder": "...", "examinerTrick": "...", "correctMethod": "...", "proTip": "..."}],
    "mnemonic": {"concept": "...", "acronym": "...", "expansion": [{"letter": "...", "term": "...", "explanation": "..."}], "visualMnemonicStory": "..." },
    "formulas": [{"name": "...", "latexEquation": "...", "symbolsMeaning": [{"symbol": "...", "meaning": "...", "unit": "..."}], "applicationCondition": "..."}],
    "compareTable": {"title": "...", "colA": "...", "colB": "...", "rows": [{"parameter": "...", "valA": "...", "valB": "..."}]},
    "timeline": [{"order": 1, "label": "...", "periodOrStage": "...", "description": "..."}],
    "questions": [{"id": 1, "question": "...", "marks": "...", "answerHint": "..."}],
    "bullets": [{"id": 1, "text": "...", "tag": "..."}],
    "mindmapNodes": [{"id": "1", "label": "...", "parentId": "optional_id", "type": "root|branch|leaf"}],
    "eli5Story": {"analogyTitle": "...", "story": "...", "takeaways": ["..."]},
    "deepdive": {"observation": "...", "scientificQuestion": "...", "derivationProof": "...", "coreLaw": "..."}
  }
}`;

  const contents: any = {
    parts: [
      ...imageParts,
      { text: `${systemPrompt}\nUser Topic Hint: ${topicHint}` }
    ]
  };

  let parsed: any = {};
  try {
    const response = await generateContentWithRetry({
      model: "gemini-3.1-flash-lite",
      contents,
      config: { responseMimeType: "application/json" }
    }, 2, 1000, apiKey, 75000);

    const rawText = response?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
    try {
      parsed = JSON.parse(rawText);
    } catch {
      const jsonMatch = rawText.match(/\{[\s\S]*\}/);
      parsed = jsonMatch ? JSON.parse(jsonMatch[0]) : {};
    }
  } catch (genErr: any) {
    console.warn(`[MagicStudioService] Gemini transform issue (${genErr?.message || "timeout"}). Engaging fallback synthesizer.`);
    return generateFallbackStudioTransform(presetId, topicHint, classGrade, subject);
  }

  const result: MagicStudioResult = {
    presetId,
    topicTitle: parsed.topicTitle || topicHint || "Chapter Concept",
    subtitle: parsed.subtitle || "Smart Visual Transformation",
    generatedAt: Date.now(),
    markdownContent: parsed.markdownContent || "",
    structuredData: parsed.structuredData || {}
  };

  // If visual preset, generate 3D model render in background or cache
  if (presetId === "visual") {
    try {
      const visualRes = await generateScientificVisual({
        topicTitle: result.topicTitle,
        subject,
        aspectRatio: "1:1",
        reqOrKey
      });
      if (visualRes.success && visualRes.imageUrl) {
        if (!result.structuredData) result.structuredData = {};
        result.structuredData.visualImageUrl = visualRes.imageUrl;
      }
    } catch (vErr) {
      console.warn("[MagicStudio] 3D Visual generation non-fatal fallback:", vErr);
    }
  }

  if (studioCache.size >= MAX_STUDIO_CACHE) {
    const firstKey = studioCache.keys().next().value;
    if (firstKey) studioCache.delete(firstKey);
  }
  studioCache.set(cacheKey, { result, timestamp: Date.now() });

  return result;
}
