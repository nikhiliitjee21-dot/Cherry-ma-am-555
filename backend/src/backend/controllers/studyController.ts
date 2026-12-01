import { Request, Response } from "express";
import { sendApiError, resolveApiKey, generateContentWithRetry } from "../config/gemini";
import { generateDynamicQuiz } from "../services/quizService";
import { extractBattleSyllabus } from "../services/battleRoomService";
import { handleCounselorChat } from "../services/counselorService";
import {
  generateMnemonic,
  generateHomeworkSolution,
} from "../services/studyToolsService";
import { generateConceptInfographic } from "../services/infographicService";
import { analyzeChapterAndSynthesizeInfographic } from "../services/chapterInsightsService";
import { executeTwoStageInfographicPipeline } from "../services/twoStageInfographicPipeline";
import {
  generateUniversalFallback,
  adaptUniversalToLegacy,
} from "../../utils/distillationEngine";
import {
  executeSlashCommand,
  parseSlashCommand,
} from "../services/slashCommandService";
import {
  handlePoojaCopilotChat,
  POOJA_PAGE_KNOWLEDGE,
} from "../services/poojaCopilotService";

/**
 * Controller for generating dynamic classroom quizzes based on blackboard notes or syllabus.
 */
export async function generateQuizHandler(req: Request, res: Response) {
  try {
    const result = await generateDynamicQuiz(req.body);
    return res.json({
      success: true,
      questions: result.questions,
      source: result.source,
      documentName: result.documentName,
    });
  } catch (err: any) {
    console.error("[Study Controller] Error in generateQuizHandler:", err);
    return sendApiError(res, "Failed to generate dynamic quiz", err);
  }
}

/**
 * Controller for extracting syllabus and generating questions for the multiplayer battle arena.
 */
export async function extractBattleSyllabusHandler(req: Request, res: Response) {
  try {
    const result = await extractBattleSyllabus(req.body);
    return res.json({
      success: true,
      ...result,
    });
  } catch (err: any) {
    console.error("[Study Controller] Error in extractBattleSyllabusHandler:", err);
    return sendApiError(res, "Failed to extract syllabus and generate battle questions", err);
  }
}

/**
 * Controller for Kiara AI empathetic student counselor chat with real-time sentiment analysis.
 */
export async function counselorChatHandler(req: Request, res: Response) {
  try {
    const { userMessage } = req.body;
    if (!userMessage || typeof userMessage !== "string") {
      return res.status(400).json({ error: "userMessage is required" });
    }

    const { reply, sentiment } = await handleCounselorChat(req.body);
    return res.json({ success: true, reply, sentiment });
  } catch (err: any) {
    console.error("[Study Controller] Error in counselorChatHandler:", err);
    return sendApiError(res, "Counselor service error", err);
  }
}

/**
 * Controller for Kiara AI Instant Mnemonic Studio.
 */
export async function generateMnemonicHandler(req: Request, res: Response) {
  try {
    const { topic } = req.body;
    if (!topic || typeof topic !== "string" || !topic.trim()) {
      return res.status(400).json({ error: "Topic is required" });
    }

    const result = await generateMnemonic(req.body);
    return res.json({ success: true, ...result });
  } catch (err: any) {
    console.error("[Study Controller] Error in generateMnemonicHandler:", err);
    return sendApiError(res, "Failed to generate mnemonic", err);
  }
}

/**
 * Controller for Maestry AI Homework Maker.
 */
export async function homeworkMakerHandler(req: Request, res: Response) {
  try {
    const { userMessage, imageBase64 } = req.body;
    if (!userMessage && !imageBase64) {
      return res.status(400).json({ error: "userMessage or imageBase64 is required" });
    }

    const apiKey = resolveApiKey(req);
    const reply = await generateHomeworkSolution(req.body, apiKey);
    return res.json({ success: true, reply });
  } catch (err: any) {
    console.error("[Study Controller] Error in homeworkMakerHandler:", err);
    return sendApiError(res, "Homework Maker service error", err);
  }
}

/**
 * Controller for generating Concept Infographic / Visual Cheat Sheet.
 */
export async function generateConceptInfographicHandler(req: Request, res: Response) {
  try {
    const { topic, topicTitle, fileBase64, rawText, notes, boardContent, sources, insight } = req.body;
    const effectiveText = rawText || notes || boardContent || "";
    const hasSources = Array.isArray(sources) && sources.length > 0;
    const hasInsight = Boolean(insight && (insight.markdown || insight.topic || insight.chapter));
    if (!topic && !topicTitle && !fileBase64 && !effectiveText && !hasSources && !hasInsight) {
      return res.status(400).json({ error: "Topic, chapter sources, or insight are required for Visual Cheat Sheet generation" });
    }

    const apiKey = resolveApiKey(req);
    const cleanTopic = (topic || topicTitle || "").trim();

    console.log(`[Study Controller] Running 2-stage distillation pipeline for: "${cleanTopic || req.body.fileName || "Chapter"}" (${hasSources ? sources.length : 1} sources)...`);
    const data = await executeTwoStageInfographicPipeline({
      ...req.body,
      topic: cleanTopic,
      rawText: effectiveText,
      sources,
      apiKey,
    });
    const firstImgSrc = hasSources ? sources.find((s: any) => s.type === "image" && s.fileBase64) : null;
    const targetImage = firstImgSrc?.fileBase64 || fileBase64;
    if (targetImage && data && !data.originalUploadedImageUrl) {
      data.originalUploadedImageUrl = targetImage.startsWith("data:")
        ? targetImage
        : `data:${firstImgSrc?.mimeType || req.body.fileMimeType || "image/png"};base64,${targetImage}`;
    }
    return res.json({
      success: true,
      data,
    });
  } catch (err: any) {
    console.error("[Study Controller] API Infographic Error:", err);
    const { topic, topicTitle, subject, grade, rawText, notes, boardContent } = req.body || {};
    const fallbackTopic = (topicTitle || topic || "Core Concept").trim();
    const fallbackUniversal = generateUniversalFallback(
      fallbackTopic || "Core Concept",
      subject || "Science",
      grade || "Class 10",
      rawText || notes || boardContent || ""
    );
    return res.json({ success: true, data: adaptUniversalToLegacy(fallbackUniversal) });
  }
}

/**
 * Controller for handling /insight and /infographic slash commands.
 */
export async function slashCommandHandler(req: Request, res: Response) {
  try {
    const { command, text, topic, subject, grade, chapter, rawText, notes, sources, fileBase64, fileMimeType } = req.body || {};
    const apiKey = resolveApiKey(req);

    // If explicit command was not passed, parse text
    let targetCommand = command;
    let targetTopic = topic;

    if (!targetCommand && text) {
      const parsed = parseSlashCommand(text);
      if (parsed.isSlashCommand) {
        targetCommand = parsed.command;
        if (!targetTopic && parsed.topic) targetTopic = parsed.topic;
      }
    }

    if (!targetCommand) {
      targetCommand = "insight";
    }

    const result = await executeSlashCommand({
      command: targetCommand,
      topic: targetTopic,
      subject,
      grade,
      chapter,
      rawText,
      notes,
      sources,
      fileBase64,
      fileMimeType,
      apiKey,
    });

    return res.json({
      success: true,
      data: result,
    });
  } catch (err: any) {
    console.error("[Study Controller] Slash Command Error:", err);
    return res.status(500).json({
      success: false,
      error: err?.message || "Failed to execute slash command",
    });
  }
}

/**
 * Fast automatic academic Chapter / Topic title detection from uploaded source.
 */
export async function detectTopicFromSourceHandler(req: Request, res: Response) {
  try {
    const { fileBase64, mimeType = "image/jpeg", text, subject = "Science" } = req.body;
    const apiKey = resolveApiKey(req);

    if (text && typeof text === "string") {
      const match = text.match(/^#+\s*(?:Chapter:\s*)?([^\n\r]+)/im) || text.match(/(?:Chapter|Topic|Unit)\s*[:\-]?\s*([A-Za-z0-9\s,&-]+)/i);
      if (match && match[1] && match[1].trim().length > 2 && !/^[0-9\s_.-]+$/.test(match[1])) {
        return res.json({ success: true, topic: match[1].trim() });
      }
    }

    if (!fileBase64 && !text) {
      return res.json({ success: true, topic: `${subject} Study Material` });
    }

    const payloadParts: any[] = [];
    if (fileBase64 && fileBase64.length > 50) {
      const cleanB64 = fileBase64.includes(",") ? fileBase64.split(",")[1] : fileBase64;
      payloadParts.push({
        inlineData: {
          mimeType: mimeType || "image/jpeg",
          data: cleanB64,
        },
      });
    } else if (text) {
      payloadParts.push({ text: text.slice(0, 1500) });
    }

    payloadParts.push({
      text: `Identify the EXACT academic Chapter or Topic Title from this study material for ${subject}.
IMPORTANT:
- DO NOT return camera filenames, image names, or numbers (IGNORE "IMG_1234", "WA0001", "scan").
- Return ONLY the clean, official Chapter/Topic title in 2 to 5 words (e.g. "Acids, Bases and Salts", "Life Processes", "Electric Current and Circuits", "Trigonometric Identities").
- Return pure plain text ONLY, no markdown, no quotes.`
    });

    const response = await generateContentWithRetry({
      model: "gemini-3.1-flash-lite",
      contents: { parts: payloadParts },
    }, 1, 200, apiKey, 12000);

    const detected = response?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || response?.text?.trim() || "";
    const cleanTopic = detected.replace(/[\n\r\"#]/g, "").replace(/^Chapter:\s*/i, "").replace(/^Topic:\s*/i, "").trim();

    if (cleanTopic && cleanTopic.length > 2 && !/^(IMG|IMAGE|SCAN|DOC|WA|PXL)/i.test(cleanTopic) && !/^[0-9\s_.-]+$/.test(cleanTopic)) {
      return res.json({ success: true, topic: cleanTopic });
    }

    return res.json({ success: true, topic: `${subject} Chapter Concept` });
  } catch (err: any) {
    console.warn("[Study Controller] Topic auto-detection fallback:", err?.message);
    const sub = req.body?.subject || "Academic";
    return res.json({ success: true, topic: `${sub} Chapter Concept` });
  }
}

/**
 * Controller for Pooja Ma'am's Socratic Floating Co-Pilot across Bootcamp pages.
 */
export async function poojaCopilotChatHandler(req: Request, res: Response) {
  try {
    const { pageId, pageTitle, studentQuery, studentName, currentContext, chatHistory, apiKey } = req.body;
    const resolvedKey = resolveApiKey(apiKey);

    // If query is empty or asking for page init briefing:
    if (!studentQuery || studentQuery.trim() === "") {
      const briefing = POOJA_PAGE_KNOWLEDGE[pageId] || {
        pageId: pageId || "bootcamp_dashboard",
        pageTitle: pageTitle || "Bootcamp Mission Control",
        overview: "Yeh aapka CBSE Class 10 Mathematics Bootcamp section hai.",
        howToUse: "Steps ko sequentially follow karein aur har task ko physical copy me solve karein.",
        benefits: "Har step direct CBSE Board marking scheme aur blueprints ke sath aligned hai.",
        quickQuestions: ["Is task ko kaise solve karein?", "Iska board weightage kya hai?"],
      };
      return res.json({
        success: true,
        briefing,
        reply: `Beta, main Pooja Ma'am hoon! Is ${briefing.pageTitle} par aapka swagat hai. Yahan ka main target aapka 70+ marks lock karna hai. Aapka koi bhi doubt ho, bina jhijhak puchhiye!`,
        isOffTopic: false,
        followUps: briefing.quickQuestions,
      });
    }

    const result = await handlePoojaCopilotChat({
      pageId: pageId || "bootcamp_dashboard",
      pageTitle,
      studentQuery,
      studentName,
      currentContext,
      chatHistory,
      apiKey: resolvedKey,
    });

    const briefing = POOJA_PAGE_KNOWLEDGE[pageId || "bootcamp_dashboard"];

    return res.json({
      success: true,
      briefing,
      ...result,
    });
  } catch (err: any) {
    console.error("[Study Controller] Error in poojaCopilotChatHandler:", err);
    return res.json({
      success: true,
      reply: "Beta, chalo is page ke maths mission par focus karte hain aur 70+ marks lock karte hain!",
      isOffTopic: false,
      followUps: ["Daily 4 steps ka sequence kya hai?", "Live Marks Meter kaise unlock karein?"],
    });
  }
}

