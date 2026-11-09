import { generateContentWithRetry } from "../config/gemini";
import { ConceptInfographicData, ExtractedChapterInsights, InfographicBlueprintData, ChapterSourceItem } from "../../types";
import { chapterInsightsSchema, infographicBlueprintSchema } from "./chapterInsightsSchema";
import { mapInsightsToInfographic } from "./chapterInfographicMapper";
import { buildChapterInsightsPrompt, buildInfographicBlueprintPrompt } from "./chapterPrompts";
import { buildDefaultChapterInsights, buildDefaultBlueprint } from "./chapterInsightsDefaults";

export interface ChapterAnalysisParams {
  fileBase64?: string;
  fileMimeType?: string;
  fileName?: string;
  sources?: ChapterSourceItem[];
  rawText?: string;
  topic?: string;
  subject?: string;
  grade?: string;
  board?: string;
  apiKey?: string;
}

export async function analyzeChapterAndSynthesizeInfographic(
  params: ChapterAnalysisParams
): Promise<{
  chapterInsights: ExtractedChapterInsights;
  data: ConceptInfographicData;
}> {
  const {
    fileBase64,
    fileMimeType = "application/pdf",
    fileName = "Chapter.pdf",
    sources: inputSources,
    rawText = "",
    topic = "",
    subject = "Science",
    grade = "Class 10",
    board = "CBSE",
    apiKey,
  } = params;

  // Assemble all sources (multi-source NotebookLM tray + backwards compatibility)
  const allSources: ChapterSourceItem[] = [];
  if (Array.isArray(inputSources) && inputSources.length > 0) {
    allSources.push(...inputSources);
  } else if (fileBase64 && fileBase64.length > 50) {
    allSources.push({
      id: "src-default",
      name: fileName,
      type: fileMimeType.includes("image") ? "image" : "pdf",
      mimeType: fileMimeType,
      fileBase64,
    });
  }

  console.log(
    `[Chapter Insights] Starting 2-Stage Pipeline for ${allSources.length} sources (topic: "${topic}")`
  );

  const payloadParts: any[] = [];
  let aggregatedNotes = rawText ? `Default Notes/Text:\n${rawText}\n\n` : "";
  let multimodalCount = 0;

  // Push all multimodal files (PDFs, Images) into Gemini's payloadParts
  for (const src of allSources) {
    if (src.fileBase64 && src.fileBase64.length > 50) {
      const cleanBase64 = src.fileBase64.includes(",")
        ? src.fileBase64.split(",")[1]
        : src.fileBase64;
      const detectedMime = src.mimeType || (src.type === "image" ? "image/jpeg" : "application/pdf");
      payloadParts.push({
        inlineData: {
          mimeType: detectedMime,
          data: cleanBase64,
        },
      });
      multimodalCount++;
    }
    if (src.text && src.text.trim()) {
      aggregatedNotes += `\n=== SOURCE (${src.name || "Lecture Notes"}): ===\n${src.text.trim()}\n`;
    }
  }

  // Phase 1 Prompt: Context & Role Identification + Deep Insight Extraction across all sources
  const stage1Prompt = buildChapterInsightsPrompt({
    fileName: allSources.length > 0 ? allSources.map((s) => s.name).join(", ") : fileName,
    topic,
    subject,
    grade,
    board,
    rawText: aggregatedNotes,
  });

  payloadParts.push({ text: stage1Prompt });

  let extractedInsights: ExtractedChapterInsights;

  try {
    const isMultimodalFile = multimodalCount > 0;
    const stage1TimeoutMs = isMultimodalFile ? 65000 : 35000;
    console.log(`[Chapter Insights] Executing Stage 1: Ingesting ${allSources.length} sources (${multimodalCount} multimodal, timeout: ${stage1TimeoutMs}ms)...`);
    const stage1Response = await generateContentWithRetry(
      {
        model: "gemini-3.8-flash",
        contents: { parts: payloadParts },
        config: {
          responseMimeType: "application/json",
          responseSchema: chapterInsightsSchema,
        },
      },
      1,
      400,
      apiKey,
      stage1TimeoutMs
    );

    const jsonText = stage1Response?.text?.trim() || "{}";
    const parsed = JSON.parse(jsonText);

    const isTopicNumericOrHash =
      /^(\d{6,14}|[0-9a-fA-F_-]{6,})$/.test((topic || "").trim()) ||
      (topic || "").toLowerCase().includes(".pdf");
    const isParsedTitleNumericOrHash =
      /^(\d{6,14}|[0-9a-fA-F_-]{6,})$/.test((parsed.chapterTitle || "").trim()) ||
      (parsed.chapterTitle || "").toLowerCase().includes(".pdf");
    const cleanChapterTitle =
      (!isParsedTitleNumericOrHash && parsed.chapterTitle) ||
      (!isTopicNumericOrHash && topic) ||
      (parsed.coreFramework?.frameworkName) ||
      `${parsed.subject || subject} Foundational Concept`;

    extractedInsights = {
      adoptedPersona: parsed.adoptedPersona || `Senior Professor & Curriculum Specialist in ${parsed.subject || subject}`,
      coreDomain: parsed.coreDomain || parsed.subject || subject,
      chapterTitle: cleanChapterTitle,
      subject: parsed.subject || subject,
      grade: parsed.grade || grade,
      summary: parsed.summary || parsed.executiveSummary || `Comprehensive high-yield insights for ${cleanChapterTitle}.`,
      executiveSummary: parsed.executiveSummary || parsed.summary || "",
      coreThesis: parsed.coreThesis || parsed.summary || "",
      coreConcepts: Array.isArray(parsed.coreConcepts) && parsed.coreConcepts.length > 0
        ? parsed.coreConcepts
        : ["Fundamental principles and governing laws of this unit."],
      detailedFrameworks: Array.isArray(parsed.detailedFrameworks) ? parsed.detailedFrameworks : undefined,
      granularInsights: Array.isArray(parsed.granularInsights) ? parsed.granularInsights : undefined,
      technicalVocabulary: Array.isArray(parsed.technicalVocabulary) ? parsed.technicalVocabulary : undefined,
      criticalAnalysis: parsed.criticalAnalysis || undefined,
      activeRecallQuestions: Array.isArray(parsed.activeRecallQuestions) ? parsed.activeRecallQuestions : undefined,
      keyFormulas: Array.isArray(parsed.keyFormulas) && parsed.keyFormulas.length > 0
        ? parsed.keyFormulas
        : [{ formulaLatex: "\\vec{F} = m \\cdot \\vec{a}", name: "Fundamental Governing Law", siUnit: "SI Standard" }],
      examTraps: Array.isArray(parsed.examTraps) && parsed.examTraps.length > 0
        ? parsed.examTraps
        : [
            {
              misconception: "Ignoring unit conversions before calculation",
              correctConcept: "Always convert all quantities into standard SI units first",
              trapAlert: "High frequency error in numerical problems",
            },
          ],
      mnemonics: Array.isArray(parsed.mnemonics) && parsed.mnemonics.length > 0
        ? parsed.mnemonics
        : [{ acronym: "F-A-S-T", explanation: "Formula, Application, Steps, Trap avoidance" }],
      caseStudies: Array.isArray(parsed.caseStudies) && parsed.caseStudies.length > 0
        ? parsed.caseStudies
        : [
            {
              title: "Standard Numerical Application",
              scenario: "Analyzing conditions under ideal physical constraints.",
              explanation: "Apply governing equations systematically step-by-step.",
              examAngle: "Direct 3-Mark or 5-Mark Question",
            },
          ],
      visualDiagramDescription: parsed.visualDiagramDescription || "Structured schematic representation of core chapter concepts.",
      keyTakeaways: Array.isArray(parsed.keyTakeaways) && parsed.keyTakeaways.length > 0
        ? parsed.keyTakeaways
        : ["Master governing formulas", "Watch sign conventions", "Review SI units"],
      extractedAt: new Date().toISOString(),
      sourceFileName: fileName,
    };
  } catch (err: any) {
    console.warn("[Chapter Insights] Stage 1 AI extraction fallback:", err?.message);
    extractedInsights = buildDefaultChapterInsights({ fileName, topic, subject, grade, rawText });
  }

  // STAGE 2: HIGH-PERFORMANCE INFORMATION DESIGNER & DATA VISUALIST BLUEPRINT
  // Synthesizes the modular publication blueprint directly from Stage 1 insights in < 1ms
  extractedInsights.blueprint = buildDefaultBlueprint(extractedInsights);

  // STAGE 3: SYNTHESIZE INTO 1-SHEET VISUAL INFOGRAPHIC POSTER DATA
  const infographicData = mapInsightsToInfographic(extractedInsights);

  if (fileBase64 && !infographicData.originalUploadedImageUrl) {
    infographicData.originalUploadedImageUrl = fileBase64.startsWith("data:")
      ? fileBase64
      : `data:${fileMimeType || "image/png"};base64,${fileBase64}`;
  }

  return {
    chapterInsights: extractedInsights,
    data: infographicData,
  };
}
