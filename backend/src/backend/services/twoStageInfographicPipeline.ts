import { generateContentWithRetry } from "../config/gemini";
import { ConceptInfographicData, ChapterSourceItem } from "../../types";
import {
  buildStage1DistillationPrompt,
  buildStage2SynthesisPrompt,
  universalInfographicResponseSchema,
  adaptUniversalToLegacy,
  generateUniversalFallback,
} from "../../utils/distillationEngine";
import { dispatchUniversalPosterSynthesis } from "./domainSynthesizers/universalPosterDispatcher";
import { mapInsightToInfographic } from "./insightToInfographicMapper";

export interface TwoStagePipelineParams {
  topicTitle?: string;
  topic?: string;
  subject?: string;
  grade?: string;
  chapter?: string;
  board?: string;
  boardContent?: string;
  rawText?: string;
  notes?: string;
  fileBase64?: string;
  fileMimeType?: string;
  fileName?: string;
  sources?: ChapterSourceItem[];
  insight?: any;
  apiKey?: string;
}

const VISION_OCR_PROMPT = `You are an expert academic curriculum Vision OCR and visual infographic distillation assistant in Chemistry, Physics, Biology, and Mathematics.
The uploaded document/image represents a textbook page, lecture notes, formula chart, or handwritten study material.

CRITICAL VISION ANALYSIS INSTRUCTIONS:
1. IGNORE any camera/scanner filename or numeric index (such as '4968.jpg', 'IMG_1234', 'scan_01'). DO NOT use numbers as chapter names.
2. Identify the TRUE ACADEMIC SUBJECT from the visual content (Chemistry, Physics, Biology, Mathematics, History, Economics):
   - If the image contains chemical symbols (NH3, HCl, H2SO4, HNO3), laboratory apparatus (test tubes, round-bottom flasks, delivery tubes, fountain experiment), chemical equations, reactants, bonding diagrams, or compound properties -> MUST CLASSIFY SUBJECT AS 'Chemistry'.
   - If the image contains vectors, free-body diagrams, circuits, lenses, or equations of motion -> MUST CLASSIFY SUBJECT AS 'Physics'.
3. Extract the TRUE CHAPTER / TOPIC TITLE from the headings or visual content (e.g. 'Study of Compounds: Ammonia (NH3)', 'Acids, Bases and Salts', 'Chemical Bonding', 'Periodic Table', etc.).
4. Structure the output in clean, dense Markdown with clear sections:
   # Chapter: [Exact Chapter Title]
   ## Subject: [Exact Academic Subject, e.g. Chemistry]
   ## Core Principle & Foundation: Crisp 2-sentence definition and molecular/physical foundation.
   ## Key Chemical Formulas, Equations & Governing Laws: Balance all chemical equations and use standard LaTeX ($...$ inline, $$...$$ display blocks).
   ## Laboratory Preparation & Apparatus Setup: Reactants, drying agents, collection method, and key chemical reactions.
   ## Industrial Process / Reaction Mechanisms: (e.g., Haber's Process, Ostwald's Process, Contact Process) with catalyst, temperature, and pressure conditions.
   ## Case Studies, Experiments & Physical Observations: (e.g. Fountain Experiment, colour changes, precipitation tests).
   ## High-Yield Practical Applications & Exam Traps: Common student mistakes, tricky question traps, and industrial uses.
   ## Key Takeaway & Golden Rule: One concise summary line.

Format everything in dense, structured Markdown.`;

/**
 * Executes Vision OCR Ingestion when image or PDF files are uploaded.
 */
async function extractSourceWithVision(
  parts: any[],
  apiKey?: string
): Promise<{ text: string; detectedSubject?: string; detectedTitle?: string }> {
  try {
    const safeParts = parts.slice(0, 6);
    const response = await generateContentWithRetry(
      {
        model: "gemini-3.1-flash-lite",
        contents: [{ role: "user", parts: [...safeParts, { text: VISION_OCR_PROMPT }] }],
      },
      2,
      500,
      apiKey,
      60000
    );
    const text = response?.candidates?.[0]?.content?.parts?.[0]?.text || response?.text?.trim() || "";
    const subjectMatch = text.match(/##\s*Subject:\s*([^\n\r]+)/i);
    const chapterMatch = text.match(/#\s*Chapter:\s*([^\n\r]+)/i);
    return {
      text,
      detectedSubject: subjectMatch ? subjectMatch[1].trim() : undefined,
      detectedTitle: chapterMatch ? chapterMatch[1].trim() : undefined,
    };
  } catch (err: any) {
    console.warn("[TwoStage Pipeline] Vision OCR fallback:", err?.message);
    return { text: "" };
  }
}

/**
 * Universal Two-Stage Distillation Pipeline
 */
export async function executeTwoStageInfographicPipeline(
  params: TwoStagePipelineParams
): Promise<ConceptInfographicData> {
  const {
    topicTitle,
    topic,
    subject = "Science",
    grade = "Class 10",
    chapter,
    boardContent,
    rawText,
    notes,
    fileBase64,
    fileMimeType = "application/pdf",
    fileName,
    sources = [],
    apiKey,
  } = params;

  let cleanTopic = (topicTitle || topic || "").trim();
  let targetSubject = subject || "Science";
  let targetGrade = grade || "Class 10";
  let initialRaw = rawText || notes || boardContent || "";

  // 0. Direct Instant Insight Mapping: When generated insight is passed, synthesize poster directly with 100% grounding!
  if (params.insight && (params.insight.markdown || params.insight.subtopics?.length || params.insight.detectedTopicsList?.length)) {
    console.log(`[TwoStage Pipeline] Direct Instant Mapping from generated /insight for: "${params.insight.chapter || params.insight.topic || cleanTopic}"...`);
    return mapInsightToInfographic(params.insight);
  }

  // 1. Vision OCR Ingestion if files/images are attached
  const multimodalParts: any[] = [];
  if (Array.isArray(sources) && sources.length > 0) {
    for (const src of sources) {
      if (src.fileBase64 && src.fileBase64.length > 50) {
        const cleanB64 = src.fileBase64.includes(",") ? src.fileBase64.split(",")[1] : src.fileBase64;
        multimodalParts.push({
          inlineData: {
            mimeType: src.mimeType || (src.type === "image" ? "image/jpeg" : "application/pdf"),
            data: cleanB64,
          },
        });
      }
      if (src.text) initialRaw += `\n${src.text}`;
    }
  } else if (fileBase64 && fileBase64.length > 50) {
    const cleanB64 = fileBase64.includes(",") ? fileBase64.split(",")[1] : fileBase64;
    multimodalParts.push({
      inlineData: {
        mimeType: fileMimeType || "image/jpeg",
        data: cleanB64,
      },
    });
  }

  if (multimodalParts.length > 0) {
    console.log(`[TwoStage Pipeline] Ingesting ${multimodalParts.length} visual/PDF attachments via Vision OCR...`);
    const ocrResult = await extractSourceWithVision(multimodalParts, apiKey);
    if (ocrResult.text) {
      initialRaw = `${ocrResult.text}\n\n${initialRaw}`;
      if (ocrResult.detectedSubject) targetSubject = ocrResult.detectedSubject;
      const isGeneric = !cleanTopic || 
        /^[0-9\s_.-]+$/.test(cleanTopic) || 
        /\.(pdf|jpe?g|png|docx?)$/i.test(cleanTopic) ||
        /^(core academic concept|chapter concept|study material|notes|document|file|assignment|revision|general|science|physics|chemistry|biology|mathematics)$/i.test(cleanTopic.trim());
      if (ocrResult.detectedTitle && isGeneric) {
        cleanTopic = ocrResult.detectedTitle;
      }
    }
  }

  if (!cleanTopic || /^[0-9\s_.-]+$/.test(cleanTopic)) {
    const firstSourceName = Array.isArray(sources) && sources.length > 0 ? sources[0].name : fileName;
    cleanTopic = firstSourceName ? firstSourceName.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ") : "Core Academic Concept";
  }
  const targetChapter = (!/^(core academic concept|chapter concept|notes)$/i.test(chapter || "") && chapter) ? chapter : cleanTopic;

  try {
    // --- STAGE 1: Distill Raw Material (The Filter) ---
    console.log(`[TwoStage Pipeline] STAGE 1 Distillation for "${cleanTopic}" (${targetSubject})...`);
    const stage1Prompt = buildStage1DistillationPrompt({
      topic: cleanTopic,
      subject: targetSubject,
      grade: targetGrade,
      chapter: targetChapter,
      rawText: initialRaw || `${cleanTopic} study notes for ${targetGrade} ${targetSubject}.`,
    });

    let distilledNotes = "";
    try {
      const stage1Response = await generateContentWithRetry(
        {
          model: "gemini-3.1-flash-lite",
          contents: { parts: [{ text: stage1Prompt }] },
        },
        2,
        300,
        apiKey,
        30000
      );
      distilledNotes = stage1Response?.candidates?.[0]?.content?.parts?.[0]?.text || stage1Response?.text?.trim() || "";
    } catch (stage1Err: any) {
      console.warn("[TwoStage Pipeline] Stage 1 AI fallback:", stage1Err?.message);
      distilledNotes = initialRaw || cleanTopic;
    }

    if (!distilledNotes || distilledNotes.length < 30) {
      distilledNotes = initialRaw || `${cleanTopic} high-yield core concepts in ${targetSubject}.`;
    }

    // --- STAGE 2: Bento JSON Synthesis ---
    console.log(`[TwoStage Pipeline] STAGE 2 Bento JSON Synthesis for "${cleanTopic}"...`);
    const stage2Prompt = buildStage2SynthesisPrompt({
      topic: cleanTopic,
      subject: targetSubject,
      grade: targetGrade,
      chapter: targetChapter,
      distilledContent: distilledNotes,
    });

    const stage2Response = await generateContentWithRetry(
      {
        model: "gemini-3.1-flash-lite",
        contents: { parts: [{ text: stage2Prompt }] },
        config: {
          responseMimeType: "application/json",
          responseSchema: universalInfographicResponseSchema,
        },
      },
      2,
      300,
      apiKey,
      40000
    );

    const jsonText = stage2Response?.candidates?.[0]?.content?.parts?.[0]?.text || stage2Response?.text?.trim() || "{}";
    const parsedUniversal = JSON.parse(jsonText);
    const posterData = adaptUniversalToLegacy(parsedUniversal);

    try {
      const dummyInsights = {
        chapterTitle: cleanTopic,
        subject: targetSubject,
        grade: targetGrade,
        summary: parsedUniversal.metadata?.subtitle || cleanTopic,
        coreConcepts: [parsedUniversal.metadata?.subtitle || cleanTopic],
        keyFormulas: parsedUniversal.metadata?.moleculeFormulaLatex
          ? [{ formulaLatex: parsedUniversal.metadata.moleculeFormulaLatex, name: "Core Law" }]
          : [],
        examTraps: parsedUniversal.examTrapsSection?.traps || [],
        mnemonics: parsedUniversal.mnemonicSection ? [parsedUniversal.mnemonicSection] : [],
        caseStudies: parsedUniversal.caseStudies || [],
        keyTakeaways: [parsedUniversal.footerNote || "Master the core concepts."],
      };
      posterData.unifiedPoster = dispatchUniversalPosterSynthesis(dummyInsights as any);
    } catch (_) {}

    return posterData;
  } catch (err: any) {
    console.info(`[TwoStage Pipeline] Completing synthesis via domain engine for "${cleanTopic}":`, err?.message || "fallback activated");
    const fallbackUniversal = generateUniversalFallback(cleanTopic, targetSubject, targetGrade, initialRaw);
    const fallbackData = adaptUniversalToLegacy(fallbackUniversal);
    try {
      const dummyInsights = {
        chapterTitle: cleanTopic,
        subject: targetSubject,
        grade: targetGrade,
        summary: cleanTopic,
        coreConcepts: [cleanTopic],
        keyFormulas: [],
        examTraps: [],
        mnemonics: [],
        caseStudies: [],
        keyTakeaways: [],
      };
      fallbackData.unifiedPoster = dispatchUniversalPosterSynthesis(dummyInsights as any);
    } catch (_) {}
    return fallbackData;
  }
}
