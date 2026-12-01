import { generateContentWithRetry } from "../config/gemini";
import { getOrCreateSession, normalizeSubjectName } from "../state/sessionStore";
import { resolveDocumentMetadata } from "./documentMetadataService";

export function extractJsonFromScriptText(js: string): string {
  const startIdx = js.indexOf("{");
  if (startIdx === -1) return js;

  let braceCount = 0;
  let inString = false;
  let escapeNext = false;
  let quoteChar = "";

  for (let i = startIdx; i < js.length; i++) {
    const char = js[i];
    if (escapeNext) {
      escapeNext = false;
      continue;
    }
    if (char === "\\") {
      escapeNext = true;
      continue;
    }
    if (inString) {
      if (char === quoteChar) inString = false;
      continue;
    }
    if (char === '"' || char === "'" || char === "`") {
      inString = true;
      quoteChar = char;
      continue;
    }
    if (char === "{") braceCount++;
    else if (char === "}") {
      braceCount--;
      if (braceCount === 0) return js.substring(startIdx, i + 1);
    }
  }
  return js.substring(startIdx);
}

export async function fetchWithTimeout(url: string, options: any = {}, timeoutMs = 3000) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { ...options, signal: controller.signal });
    clearTimeout(id);
    return response;
  } catch (err) {
    clearTimeout(id);
    throw err;
  }
}

export async function getYoutubeTranscript(videoId: string): Promise<{ transcriptText: string; title: string }> {
  let title = "";
  let transcriptText = "";

  const decodeHtml = (str: string) =>
    str
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&#x27;/g, "'")
      .replace(/&apos;/g, "'");

  // 1. Fetch OEmbed first for Video Title (lightning fast ~200ms)
  try {
    const oembedUrl = `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`;
    const oembedRes = await fetchWithTimeout(
      oembedUrl,
      {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
          Accept: "application/json",
        },
      },
      4000
    );
    if (oembedRes.ok) {
      const oembedData = await oembedRes.json();
      title = oembedData.title || "";
    }
  } catch (err: any) {
    // Non-critical fallback: Video title falls back cleanly to video metadata
    if (err?.name !== "AbortError") {
      console.log("[YouTube] OEmbed fallback note:", err?.message || err);
    }
  }

  // 2. Parallel timedtext API check for primary languages (hi, en)
  try {
    const checkLangs = ["hi", "en"];
    const promises = checkLangs.map((lang) =>
      fetchWithTimeout(
        `https://www.youtube.com/api/timedtext?v=${videoId}&lang=${lang}`,
        {
          headers: {
            "User-Agent":
              "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
          },
        },
        2500
      )
    );
    const results = await Promise.allSettled(promises);
    for (const res of results) {
      if (res.status === "fulfilled" && res.value.ok) {
        const xml = await res.value.text();
        if (xml && xml.includes("<text")) {
          const textRegex = /<text[^>]*>(.*?)<\/text>/gi;
          const matches: string[] = [];
          let match;
          while ((match = textRegex.exec(xml)) !== null) {
            matches.push(match[1]);
          }
          if (matches.length > 0) {
            transcriptText = matches.map((m) => decodeHtml(m)).join(" ");
            break;
          }
        }
      }
    }
  } catch (_) {}

  return { transcriptText, title };
}

function buildSubjectAdaptiveYouTubeFallback(title: string, rawSubject?: string): string {
  const normSub = normalizeSubjectName(rawSubject || "Science");
  const subLower = normSub.toLowerCase();

  if (subLower.includes("math")) {
    return (
      `# Chapter: ${title}\n` +
      `## Subject: Mathematics\n\n` +
      `# 1. Mathematical Definitions & Theorems\n` +
      `**Core Theorem & Axioms**:\n` +
      `Fundamental definitions, conditions for validity, and mathematical foundations of ${title}.\n\n` +
      `# 2. Key Formulas & Algebraic Identities\n` +
      `**Governing Equations**:\n` +
      `$$f(x) = a x^2 + b x + c$$\n` +
      `$$\\lim_{x \\to a} \\frac{f(x) - f(a)}{x - a} = f'(a)$$\n\n` +
      `# 3. Solved Step-by-Step Problem\n` +
      `**Worked Numerical Solution**:\n` +
      `Detailed substitution, intermediate algebra, and boxed final result: $$\\boxed{x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}}$$`
    );
  }

  if (subLower.includes("bio")) {
    return (
      `# Chapter: ${title}\n` +
      `## Subject: Biology\n\n` +
      `# 1. Foundational Overview & Key Definitions\n` +
      `**Biological Principles**:\n` +
      `Core physiological pathways, cellular mechanisms, and biological significance of ${title}.\n\n` +
      `# 2. Structural Mechanisms & Essential Cycles\n` +
      `**Biological Processes**:\n` +
      `Sequential flow, enzyme regulation, and organelle-level interactions.\n\n` +
      `# 3. Clinical Applications & Exam Insights\n` +
      `Key biological diagrams, physiological significance, and common examiner traps.`
    );
  }

  if (subLower.includes("chem")) {
    return (
      `# Chapter: ${title}\n` +
      `## Subject: Chemistry\n\n` +
      `# 1. Chemical Principles & Fundamental Laws\n` +
      `**Foundational Concepts**:\n` +
      `Core definitions, periodic trends, and chemical bonding principles of ${title}.\n\n` +
      `# 2. Key Reactions & Equilibrium Formulations\n` +
      `**Governing Chemical Equations**:\n` +
      `$$K_c = \\frac{[C]^c [D]^d}{[A]^a [B]^b}$$\n` +
      `$$\\Delta G = \\Delta H - T\\Delta S$$\n\n` +
      `# 3. Stoichiometry & Worked Calculation\n` +
      `Step-by-step mole calculation and molarity problem breakdown.`
    );
  }

  if (subLower.includes("phys")) {
    return (
      `# Chapter: ${title}\n` +
      `## Subject: Physics\n\n` +
      `# 1. Foundational Overview & Physical Laws\n` +
      `**Definition & Principles**:\n` +
      `Core physical concepts, SI units, and foundational laws of ${title}.\n\n` +
      `# 2. Key Formulas & Governing Equations\n` +
      `**Core Formulations**:\n` +
      `$$\\vec{F} = m \\cdot \\vec{a}$$\n` +
      `$$E = m \\cdot c^2$$\n\n` +
      `# 3. Solved Numerical Walkthrough\n` +
      `Given data, formula substitution, and step-by-step numerical calculation.`
    );
  }

  return (
    `# Chapter: ${title}\n` +
    `## Subject: ${normSub}\n\n` +
    `# 1. Core Principles & Foundational Overview\n` +
    `**Key Framework**:\n` +
    `Essential definitions, historical/theoretical context, and structural significance of ${title}.\n\n` +
    `# 2. Analytical Breakdown & Practical Dynamics\n` +
    `**Key Dynamics**:\n` +
    `Sequential mechanisms, comparative analysis, and operational principles.\n\n` +
    `# 3. Real-World Applications & Synthesis\n` +
    `Practical case studies, exam-critical synthesis, and core takeaways.`
  );
}

export async function parseYouTubeLecture(params: {
  youtubeUrl: string;
  grade?: string;
  board?: string;
  subject?: string;
  medium?: string;
  sessionId?: string;
}) {
  const { youtubeUrl, grade, board, subject, medium, sessionId } = params;

  const rawUrl = String(youtubeUrl || "").trim();
  const trimmedUrl = rawUrl.replace(/^['"]+|['"]+$/g, "").trim();

  let videoId = "dQw4w9WgXcQ";
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmedUrl)) {
    videoId = trimmedUrl;
  } else {
    const match = trimmedUrl.match(
      /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?|shorts|live)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/i
    );
    if (match && match[1] && match[1].length === 11) {
      videoId = match[1];
    }
  }

  console.log(`[YouTube Service] Fetching details for Video ID=${videoId}...`);
  const { transcriptText, title: videoTitleRaw } = await getYoutubeTranscript(videoId);
  const cleanVideoTitle = (videoTitleRaw || "")
    .replace(/\s*\(ID:[^)]*\)/gi, "")
    .replace(/[[\]]/g, "")
    .trim() || `Lecture (${videoId})`;
  const videoTitle = cleanVideoTitle;

  let markdown = "";
  try {
    const safeTranscript = transcriptText ? transcriptText.slice(0, 10000) : "";
    const prompt =
      `You are an expert curriculum design specialist in India's top academic boards (CBSE, ICSE, State Boards).\n` +
      `Your task is to generate high-fidelity, interactive chalkboard syllabus notes matching the educational topic of the YouTube video titled "${videoTitle}".\n\n` +
      (safeTranscript
        ? `Here is the transcript summary of the video:\n--- TRANSCRIPT START ---\n${safeTranscript}\n--- TRANSCRIPT END ---\n\n`
        : `Note: Generate a high-fidelity chalkboard lesson matching the academic curriculum of video: "${videoTitle}" (Subject: "${subject || "Science & Math"}").\n\n`) +
      `STUDENT METADATA CONTEXT:\n` +
      `- Class/Grade: ${grade || "Class 10"}\n` +
      `- Affiliated Board: ${board || "CBSE"}\n` +
      `- Medium/Language script: ${medium || "Hinglish"} [CRITICAL SCRIPT RULE]: If medium is "Hindi", write headings and notes in Devanagari Hindi. If "Bengali", write in Bengali script. If "Odia", write in Odia script. All math formulas MUST strictly use standard LaTeX ($$ or $).\n\n` +
      `MANDATORY OUTPUT FORMAT SPECIFICATION:\n` +
      `Line 1: # Chapter: <Exact Title of Chapter or Topic from the video>\n` +
      `Line 2: ## Subject: <Exact Single Subject Name: Physics | Chemistry | Biology | Mathematics | Economics | Computer Science>\n\n` +
      `CRITICAL CHALKBOARD STRUCTURE:\n` +
      `1. Divide the syllabus into sequential sub-topics using level 1 Heading '# <Topic Title>'. Under each topic, use bulleted lists and bold terms.\n` +
      `2. For each Topic:\n` +
      `   - Clear textbook definitions, principles, and laws.\n` +
      `   - Key formulas in standard LaTeX ($$...$$ for display equations, $...$ for inline symbols).\n` +
      `   - Step-by-step intuition, problem setups, or worked examples.\n` +
      `3. STRICT ZERO-PREDICTION-POLL LAW: Under NO circumstance output prediction polls (### ❓ PREDICTION POLL) or [A]/[B] multiple choice quizzes. This is an interactive explanatory lecture, not a trivia poll.`;

    const curriculumResponse = await generateContentWithRetry(
      {
        model: "gemini-3.8-flash",
        contents: { parts: [{ text: prompt }] },
      },
      2,
      1000,
      undefined,
      35000
    );

    markdown =
      curriculumResponse && curriculumResponse.text
        ? curriculumResponse.text
        : "";
  } catch (err: any) {
    console.warn(`[YouTube Service] Gemini curriculum fallback triggered: ${err?.message || err}`);
    markdown = buildSubjectAdaptiveYouTubeFallback(cleanVideoTitle, subject);
  }

  const metadata = await resolveDocumentMetadata(markdown, `YouTube: ${cleanVideoTitle}`, false);
  const normalizedSubject = metadata.normalizedSubject || normalizeSubjectName(subject || "Science & Math");
  const filename = `YouTube: ${metadata.detectedTitle || cleanVideoTitle} (ID: ${videoId})`;

  const sessionState = getOrCreateSession(sessionId);
  sessionState.activeDocument = {
    filename,
    mimeType: "video/youtube",
    markdown,
    mode: "explain",
    detectedSubject: normalizedSubject,
  };

  sessionState.activeSessionBackup = {
    history: [],
    teachingPhase: "intro",
    whiteboardNotes: "",
    activeTopicIndex: 0,
  };

  return {
    filename,
    detectedTitle: metadata.detectedTitle || cleanVideoTitle,
    detectedChapter: metadata.detectedChapter || metadata.detectedTitle || cleanVideoTitle,
    mimeType: "video/youtube",
    markdown,
    mode: "explain",
    detectedSubject: normalizedSubject,
    sessionId: sessionState.sessionId,
    isQuestionPaper: false,
    videoId,
  };
}
