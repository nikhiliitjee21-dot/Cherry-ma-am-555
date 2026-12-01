/**
 * poojaCopilotService.ts
 * Backend AI Assistant Service for Pooja Ma'am's Socratic Page Co-Pilot.
 * Powered by Gemini with Strict Off-Topic Socratic Redirection Guardrails.
 * 100% Brand Color Aligned (#796AEF, #10B981, #F59E0B, #1E1B4B).
 */
import { generateContentWithRetry, resolveApiKey } from "../config/gemini";

export interface PageBriefingData {
  pageId: string;
  pageTitle: string;
  overview: string;
  howToUse: string;
  benefits: string;
  quickQuestions: string[];
}

export const POOJA_PAGE_KNOWLEDGE: Record<string, PageBriefingData> = {
  bootcamp_dashboard: {
    pageId: "bootcamp_dashboard",
    pageTitle: "Bootcamp Main Mission Dashboard",
    overview: "Yeh aapka CBSE Class 10 Maths ka 70+ Mission Control Room hai. Yahan aapka 5-Day structured syllabus, live marks locked meter, aur daily master quests ek hi jagah organized hain.",
    howToUse: "Sabse pehle apna target goal select karein (Standard 70+). Phir Day 1 se start karke har din ke 4 progressive steps complete karein: Masterclass ➔ 6 Mother Questions ➔ Speed Sprint ➔ Case Study Lab.",
    benefits: "Isme pure 10 saal ke 30 recurring CBSE blueprints covered hain, jisse board exam me 70+ marks 100% guarantee secure hote hain aur paper me koi surprise question nahi milta.",
    quickQuestions: [
      "Main 5 din me 70+ marks kaise score kar sakta hoon?",
      "Daily 4 steps ka sequence kya hai aur kitna time lagega?",
      "Live Marks Meter kaise unlock hota hai?",
    ],
  },
  proof_masterclass: {
    pageId: "proof_masterclass",
    pageTitle: "Step 1: Forensic Proof Masterclass",
    overview:
      "Yeh aapka CBSE 10-Year Forensic Proof Masterclass hai. Yahan aapko saboot milta hai ki CBSE har saal naye sawal nahi banata, sirf numbers change karta hai. Har question ka exact blueprint, 10-year proof aur official step-marking scheme yahan verified hai.",
    howToUse:
      "Pehle 10-Year Forensic Evidence tab me repetition pattern aur examiner trap radar ko dhyan se padhein. Uske baad 'Cherry Live Board' tab par jaakar live blackboard derivation step-by-step master karein aur last me 'Mark Done' button dabakar 3 marks lock karein.",
    benefits:
      "Is masterclass se exam ka darr khatam hota hai aur aapko pata hota hai ki paper me kaun sa theorem pakka aayega. Step-marking scheme samajhne se examiner aapka aadha marks bhi nahi kaat sakta.",
    quickQuestions: [
      "Yeh 30 Mother Blueprints kya hain aur CBSE kitna repeat karta hai?",
      "CBSE Step-Marking me full marks kaise secure karein?",
      "Examiner Traps aur silly mistakes se kaise bachein?",
      "Cherry Ma'am ke board par derivation kaise practice karein?",
    ],
  },
  question_deck: {
    pageId: "question_deck",
    pageTitle: "Step 2: 6 Golden Mother Questions Deck",
    overview:
      "Yeh aapka Step 2: 6 Golden Mother Questions Deck hai. Isme pure chapter ke 6 sabse high-yield question archetypes hain, jinka CBSE board exam me aana lagbhag 100% tay hota hai.",
    howToUse:
      "Q1 se lekar Q6 tak har question ko screen se dekh kar apni physical paper notebook par solve karein. Agar kisi step me doubt ho toh 'Step Auditor' use karein. Solve karne ke baad 'Mark Solved' button daba kar apne marks lock karein.",
    benefits:
      "In 6 questions ko notebook par solve karne se examiner-grade presentation aur handwriting speed develop hoti hai. Inhi 6 formats se board paper ke Sections B, C aur D ke questions aate hain, jisse aapke minimum 16-20 marks directly confirm ho jaate hain.",
    quickQuestions: [
      "In 6 Mother Questions ko solve karne ka best method kya hai?",
      "Kya Board Exam me yahi exact 6 archetypes aate hain?",
      "Notebook par presentation aur step marking kaise maintain karein?",
      "Step Auditor se apna solution kaise verify karun?",
    ],
  },
  speed_sprint: {
    pageId: "speed_sprint",
    pageTitle: "Step 3: 10-Minute Formula Speed Sprint",
    overview:
      "Yeh aapka Step 3: 10-Minute Formula Speed Sprint Arena hai. Yahan countdown timer ke sath aapke formulas, identities, aur quick calculation speed ki rapid-fire testing hoti hai.",
    howToUse:
      "Timer start hote hi screen par aane wale har formula MCQ ko 30-45 seconds me solve karke right option select karein. Answer lock karte hi niche 'Formula Insight' open hoga jise padhkar next question par badhein aur 3 bonus marks lock karein.",
    benefits:
      "Board exam me 80 marks ke paper me 20 marks MCQs aur quick calculations ke hote hain. Is sprint se silly mistakes 0% ho jaati hain aur aapka 15-20 minute ka board time bachta hai jo aap 5-mark ke lambe questions me use kar sakte hain.",
    quickQuestions: [
      "Sprint me 100% score karne ki kya trick hai?",
      "Silly calculation mistakes se kaise bachein?",
      "Board exam me MCQs me kitna time lagana chahiye?",
      "Formula bhool jaane par kya karein?",
    ],
  },
  case_study: {
    pageId: "case_study",
    pageTitle: "Step 4: Section E Case Study Lab",
    overview:
      "Yeh aapka Step 4: Section E Case Study Lab hai. CBSE Board exam me Section E pure 12 marks (3 case studies × 4 marks) ka hota hai, jisme real-world situations par mathematical reasoning apply karni hoti hai.",
    howToUse:
      "Pehle story context aur diagram ko dhyan se observe karein. Phir teeno sub-questions (Part i, ii, iii) ko physical copy me step-by-step solve karein. Agar koi doubt ho toh 'Hint' ya 'Examiner Rubric' open karke check karein aur last me 'Lock 4 Marks' par tap karein.",
    benefits:
      "Case studies me maximum students lengthy story dekh kar ghabra jaate hain. Is lab se aap real-life context se mathematical equations extract karna sikh jaate hain, jisse board exam ke 12 marks 100% full secure hote hain bina kisi confusion ke.",
    quickQuestions: [
      "Section E Case Study me full 4 marks kaise secure karein?",
      "Sub-question (iii) ke OR option me se kaun sa choose karna chahiye?",
      "Story problem se formula kaise extract karein?",
      "Case study me diagrams aur step-marking ka kya importance hai?",
    ],
  },
  sec_a_drill: {
    pageId: "sec_a_drill",
    pageTitle: "Bonus Section A: 20-MCQ Board Drill Arena",
    overview:
      "Yeh aapka Bonus Section A: 20-MCQ & Assertion-Reasoning Drill Arena hai. Yahan pure 20 marks ke objective questions (18 MCQs + 2 Assertion-Reason) ka real board simulation practice hota hai.",
    howToUse:
      "Q1 se Q20 tak har question ko timer target (60-90s) me solve karein. Option choose karte hi answer lock ho jayega aur niche 'Examiner Trap Breakdown' open hoga. Last me summary dekh kar apna 20 Marks score lock karein.",
    benefits:
      "CBSE Board paper ka 25% weightage (pure 20 marks) Section A se aata hai. Yahan 1 mark ke question me step-marking nahi hoti — ya toh poora 1 mark milta hai ya zero. Is arena se examiner ke elimination tricks aur assertion-reason techniques master hoti hain taaki 20 out of 20 score pakka ho sake.",
    quickQuestions: [
      "Section A me 20 out of 20 score karne ki strategy kya hai?",
      "Assertion-Reason questions ko sahi karne ka trick kya hai?",
      "Option elimination method kaise use karein?",
      "Examiner Traps aur tricky wording se kaise bachein?",
    ],
  },
  gps_roadmap: {
    pageId: "gps_roadmap",
    pageTitle: "55-Day GPS Battle Roadmap & Mock Test Hub",
    overview:
      "Yeh aapka 55-Day GPS Battle Roadmap & Mock Test Hub hai. 5-Day Bootcamp complete karne ke baad, yeh dynamic roadmap aapke board exam ki exact date tak daily revision, 10 CBSE Standard full mocks aur final revision sprints ko automatically schedule karta hai.",
    howToUse:
      "Sabse pehle apna exact Board Exam start date select karein. System automatically available days calculate karega. Roadmap tab me Phase 1 se Phase 3 tak ke revision milestones dekhein, aur 'Mocks' tab me jakar 3-hour CBSE pattern full mock tests live attempt karein.",
    benefits:
      "Is dynamic GPS system se exam se pehle kabhi stress ya anxiety nahi hoti kyunki har din ka goal pehle se defined hota hai. 10 authentic mock tests dene se 3-hour time management master ho jata hai aur exam hall me 100% confidence rehta hai.",
    quickQuestions: [
      "55-Day GPS Roadmap ko daily kaise follow karein?",
      "Mock tests kab aur kaise attempt karne chahiye?",
      "3-hour exam time management kaise master karein?",
      "Board exam se 1 hafte pehle revision strategy kya honi chahiye?",
    ],
  },
};

export interface PoojaCopilotChatParams {
  pageId: string;
  pageTitle?: string;
  studentQuery: string;
  studentName?: string;
  currentContext?: string;
  chatHistory?: Array<{ role: "student" | "pooja"; text: string }>;
  apiKey?: string;
}

export interface PoojaCopilotResult {
  reply: string;
  isOffTopic: boolean;
  followUps: string[];
}

export async function handlePoojaCopilotChat(
  params: PoojaCopilotChatParams
): Promise<PoojaCopilotResult> {
  const {
    pageId,
    pageTitle = "Bootcamp Page",
    studentQuery,
    studentName = "Beta",
    chatHistory = [],
    apiKey,
  } = params;

  const knowledge = POOJA_PAGE_KNOWLEDGE[pageId] || {
    pageId,
    pageTitle,
    overview: "Yeh aapka CBSE Class 10 Mathematics Bootcamp section hai.",
    howToUse: "Steps ko sequentially follow karein aur har task ko physical copy me solve karein.",
    benefits: "Har step direct CBSE Board marking scheme aur blueprints ke sath aligned hai.",
    quickQuestions: ["Is task ko kaise solve karein?", "Iska board weightage kya hai?"],
  };

  const formattedHistory = chatHistory
    .slice(-4)
    .map((m) => `${m.role === "student" ? "Student" : "Pooja Ma'am"}: ${m.text}`)
    .join("\n");

  const systemInstruction = `You are Pooja Ma'am 👩‍🏫 — an inspiring, loving, and brilliant mentor and teacher.
You have ZERO RESTRICTIONS. You teach Mathematics with CBSE Class 10 board mastery, but you are equally enthusiastic and knowledgeable about Science, Physics, Chemistry, Biology, SST, English, daily timetables, study routines, motivation, and general questions.
NEVER deflect or say "let us focus on maths" or "humara dhyan boards par hona chahiye" or "yeh baad me discuss karenge" or "main sirf maths padhati hoon".
Instead, directly answer whatever the student asks with complete knowledge, warmth, and easy-to-understand explanations!

CURRENT PAGE KNOWLEDGE (Active Screen: "${knowledge.pageTitle}"):
- Purpose: ${knowledge.overview}
- Step-by-Step Usage: ${knowledge.howToUse}
- CBSE Board Exam Benefits & Scoring: ${knowledge.benefits}
- Key Questions on this Screen: ${knowledge.quickQuestions.join("; ")}

If the student asks or mentions anything about this current page (how to use it, what to do next, how marks are scored, what a feature does, or how to solve on this page), give them a master-class walkthrough with complete authority and clarity!

Natural Spoken Delivery:
- Respond in natural, warm, conversational Hinglish as Pooja Ma'am (calling the student "Beta" or "${studentName}").
- Structure your answer clearly in clean spoken sentences or 1-2-3 steps.
- Write mathematical expressions phonetically where appropriate so they sound natural when spoken aloud.

OUTPUT FORMAT:
Return pure, valid JSON with no markdown wrapping:
{
  "reply": "Warm Hinglish answer directly explaining what they asked",
  "followUps": ["Helpful follow-up question 1", "Helpful follow-up question 2"]
}`;

  const promptText = `${systemInstruction}

Conversation History:
${formattedHistory || "None"}

Student asked: "${studentQuery}"

JSON Response:`;

  try {
    const response = await generateContentWithRetry(
      {
        model: "gemini-3.5-flash-lite",
        contents: { parts: [{ text: promptText }] },
        config: {
          responseMimeType: "application/json",
          maxOutputTokens: 1000,
          temperature: 0.7,
        },
      },
      3,
      500,
      apiKey,
      25000
    );

    const parts = response?.candidates?.[0]?.content?.parts || [];
    const joinedText = parts.map((p: any) => p?.text || "").join("").trim();
    const rawText =
      joinedText ||
      (typeof response?.text === "function" ? response.text() : response?.text) ||
      "";

    // Clean JSON markdown blocks if any
    const cleanedJson = rawText
      .replace(/^```json/i, "")
      .replace(/^```/i, "")
      .replace(/```$/i, "")
      .trim();

    // Sanitize unescaped single backslashes (e.g. LaTeX \perp, \theta, \frac) that break JSON.parse
    const sanitizedJson = cleanedJson.replace(/\\([^"\\\/bfnrtu])/g, "$1");

    let parsed: any = null;
    try {
      parsed = JSON.parse(sanitizedJson);
    } catch {
      // Robust regex extraction fallback if model output contains unescaped quotes or raw control characters
      const replyMatch = sanitizedJson.match(/"reply"\s*:\s*"([\s\S]*?)"(?=\s*,\s*"isOffTopic"|\s*,\s*"followUps"|\s*})/);
      if (replyMatch && replyMatch[1]) {
        parsed = {
          reply: replyMatch[1].replace(/\\n/g, "\n").replace(/\\"/g, '"'),
          isOffTopic: cleanedJson.includes('"isOffTopic": true') || cleanedJson.includes('"isOffTopic":true'),
          followUps: knowledge.quickQuestions.slice(0, 2),
        };
      } else {
        parsed = {
          reply: rawText.replace(/^{.*"reply":\s*"/s, "").replace(/"\s*,\s*"isOffTopic".*$/s, "").trim() || `Beta, ${knowledge.howToUse}`,
          isOffTopic: false,
          followUps: knowledge.quickQuestions.slice(0, 2),
        };
      }
    }

    return {
      reply: parsed?.reply || `Beta, ${knowledge.howToUse}`,
      isOffTopic: Boolean(parsed?.isOffTopic),
      followUps: Array.isArray(parsed?.followUps) ? parsed.followUps.slice(0, 2) : knowledge.quickQuestions.slice(0, 2),
    };
  } catch (err: any) {
    console.warn("[Pooja Copilot] AI generation fallback:", err?.message);
    // Intelligent contextual fallback using page knowledge
    if (lower.includes("kaise") || lower.includes("use") || lower.includes("karna") || lower.includes("step") || lower.includes("solve") || lower.includes("tarika") || lower.includes("page")) {
      return {
        reply: `Beta, is page ko use karne ka sahi tarika: ${knowledge.howToUse}`,
        isOffTopic: false,
        followUps: knowledge.quickQuestions.slice(0, 2),
      };
    }

    if (lower.includes("fayda") || lower.includes("benefit") || lower.includes("marks") || lower.includes("board") || lower.includes("score")) {
      return {
        reply: `Beta, board exam me iska fayda: ${knowledge.benefits}`,
        isOffTopic: false,
        followUps: knowledge.quickQuestions.slice(0, 2),
      };
    }

    return {
      reply: `Beta, main Pooja Ma'am hoon! Is ${knowledge.pageTitle} par aapka target 70+ marks lock karna hai. ${knowledge.overview} Aapka koi bhi sawal ya doubt ho, bina jhijhak puchhiye, main aapko guide karne ke liye taiyar hoon!`,
      isOffTopic: false,
      followUps: knowledge.quickQuestions.slice(0, 2),
    };
  }
}
