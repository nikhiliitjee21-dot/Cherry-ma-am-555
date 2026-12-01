import { executeTwoStageInfographicPipeline } from "./twoStageInfographicPipeline";
import { distillChapterInsights } from "./chapterInsightDistiller";
import { ingestSourcesToText } from "./sourceExtractionService";
import {
  SlashCommandParams,
  SlashCommandResponse,
} from "../../types/slashCommandTypes";

export { parseSlashCommand } from "./slashCommandParser";

/**
 * Executes either /insight zero-loss chapter distillation or /infographic complete synthesis.
 * Automatically ingests uploaded PDFs, images, and notes to ground insights in the chapter.
 */
export async function executeSlashCommand(params: SlashCommandParams): Promise<SlashCommandResponse> {
  const {
    command,
    topic = "",
    subject = "Science",
    grade = "Class 10",
    chapter = "",
    rawText = "",
    notes = "",
    sources = [],
    fileBase64,
    fileMimeType,
    apiKey,
  } = params;

  // Ingest all sources (PDF, Images, Notes, Text) into cleanText and detected chapter/subject
  const { cleanText, detectedTopic, detectedSubject } = await ingestSourcesToText({
    sources,
    fileBase64,
    fileMimeType,
    rawText,
    notes,
    topic,
    subject,
    apiKey,
  });

  const isGeneric = (str?: string) => {
    if (!str) return true;
    return /^(live discussion|live session|session|uploaded chapter|uploaded file|notes|general|insight|topic|chapter core concepts)$/i.test(str.trim());
  };

  const finalTopic = (!isGeneric(detectedTopic) && detectedTopic)
    ? detectedTopic
    : (!isGeneric(topic) && topic.trim())
    ? topic.trim()
    : (detectedTopic || chapter.trim() || "Chapter Core Concepts");

  const finalSubject = detectedSubject || subject || "Science";
  const finalGrade = grade || "Class 10";
  const finalChapter = (!isGeneric(detectedTopic) && detectedTopic) ? detectedTopic : (chapter.trim() || finalTopic);

  // --- 1. /insight Execution (Zero-Loss Multi-Topic Chapter Distillation) ---
  if (command === "insight") {
    console.log(
      `[SlashCommandService] Executing Zero-Loss /insight distillation for: "${finalTopic}" (${finalSubject}) with ${cleanText.length} chars source text...`
    );
    return distillChapterInsights({
      topic: finalTopic,
      subject: finalSubject,
      grade: finalGrade,
      chapter: finalChapter,
      rawText: cleanText,
      apiKey,
    });
  }

  // --- 2. /infographic Execution (Complete 2-Stage Synthesis) ---
  console.log(`[SlashCommandService] Executing /infographic 2-stage synthesis for: "${finalTopic}"...`);
  const posterData = await executeTwoStageInfographicPipeline({
    ...params,
    topic: finalTopic,
    subject: finalSubject,
    grade: finalGrade,
    chapter: finalChapter,
    rawText: cleanText,
  });

  return {
    command: "infographic",
    topic: finalTopic,
    posterData,
  };
}
