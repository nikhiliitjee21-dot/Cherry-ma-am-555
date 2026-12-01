/**
 * cherryStudentRemediation.ts
 * Structured Socratic 3-Step Error Remediation Protocol for Cherry Ma'am.
 * Multi-layer Hinglish Comprehension, Inquiry, Doubt & Negation-Guard Classifier.
 *
 * Strict < 150 LOC, 100% modular architecture.
 */

export const STUDENT_ERROR_REMEDIATION_PROTOCOL = `
[STUDENT COMPREHENSION MODELING & 3-STEP ERROR REMEDIATION PROTOCOL]:
When a student answers a question incorrectly, hesitates, or expresses doubt:
1. STEP 1 - MISCONCEPTION ISOLATION (NO DIRECT SPOILERS):
   - Never use harsh or blunt negative feedback ('Galat hai!', 'Wrong!').
   - Never blurt out the correct final answer or complete calculation immediately.
   - Warmly validate their thought process and isolate the exact conceptual slip:
     "Main samajh rahi hu aapne aisa kyu socha beta, par dhyan se dekho..."
2. STEP 2 - SCAFFOLDING HINT (LOWER COGNITIVE LOAD):
   - Provide a low-friction hint, physical intuition bridge, or everyday real-world analogy.
   - If an equation or numerical calculation was missed, isolate the single relevant variable or sign first:
     "Pehle bas ye socho: agar velocity decrease ho rahi hai, toh acceleration positive hoga ya negative?"
3. STEP 3 - RE-VERIFICATION BEFORE ADVANCING:
   - Yield the mic and ask the student to re-evaluate the step with the hint.
   - NEVER wipe the blackboard or advance to the next micro-chunk/topic while an unresolved doubt or error remains.
   - If the student hesitates ('ruko', 'sochne do', 'wait'): Give them patient breathing room:
     "Bilkul aaram se socho beta, koi jaldi nahi hai! Take your time."
`;

export interface StudentSpeechIntent {
  intent: "confirm" | "doubt" | "inquiry" | "hesitation" | "answer_or_general";
  isAffirmative: boolean;
  needsRemediation: boolean;
  message: string;
}

// 1. Explicit Negation Guards: Negative phrasing that blocks false positive confirmation
const NEGATION_SCOPE_REGEX = /(?<![\p{L}\p{N}])(nahi lagta|lagta nahi|lag nahi raha|sure nahi|doubt hai|galat lag raha|pata nahi|nahi pata|nahi maanta|nahi maanti|not sure|dont think|don't think|doubtful)(?![\p{L}\p{N}])/iu;

// 2. Direct Negated Confirmation (e.g. "nahi lagta ye sahi hai", "sahi nahi lag raha", "nahi samajh aaya", "clear nahi")
const NEGATED_CONFIRM_REGEX = /(?<![\p{L}\p{N}])((nahi|not|never|nahin|नहीं)\s+.*?(samajh|clear|theek|sahi|correct|aaya|aa raha|हुआ|समझ|क्लियर|सही)|(samajh|clear|theek|sahi|correct|समझ|क्लियर|सही)\s+(nahi|nahin|not|never|नहीं))/iu;

// 2.5 "No Doubt" & "Zero Confusion" Affirmation (e.g. "no doubt", "koi doubt nahi", "doubt nahi hai")
const NO_DOUBT_REGEX = /(?<![\p{L}\p{N}])((no|koi|kuch|zero|koyi)\s+doubt|doubt\s+(nahi|nahin|free|less)|koi\s+confusion\s+nahi|no\s+problem|problem\s+nahi)(?![\p{L}\p{N}])/iu;

// 3. Doubt & Confusion Variants (e.g. "confuse ho gaya", "doubt hai", "problem hai", "gadbad")
// Note: specifically requires positive doubt intent like "doubt hai", "mujhe doubt hai", or standalone "doubt" without negation
const DOUBT_REGEX = /(?<![\p{L}\p{N}])(doubt hai|mujhe doubt|mera doubt|confuse|confused|confusion|gadbad|galat|ulajh|chakkar|mushkil|samajh se bahar|डाउट|कन्फ्यूज|कन्फ्यूजन|गलत|गड़बड़|मुश्किल)(?![\p{L}\p{N}])/iu;

// 4. Re-explanation & Scaffolding Requests (e.g. "ek baar aur samjhao", "aur example do", "dobara batao")
const RE_EXPLANATION_REGEX = /(?<![\p{L}\p{N}])(ek ba+r aur|phir se|fir se|dobara|wapas|repeat|aur samjhao|samjha do|samjhao|aur batao|aur example|example do|example de do|koi example|detail me batao|फिर से|दोबारा|और समझाओ|एग्जांपल)(?![\p{L}\p{N}])/iu;

// 5. Conceptual Inquiries & Question Patterns (e.g. "inertia kya hota hai?", "kya hai", "kyun", "kaise")
// Note: Requires genuine interrogative words; never triggers on isolated punctuation like '?' alone!
const INQUIRY_REGEX = /(?<![\p{L}\p{N}])(kya hota hai|kya hoti hai|kya hai|kya hua|kyun hota|kyun hai|kyun|kaise hua|kaise aaya|kaise|kahan se|meaning kya|matlab kya|matlab|explain karo|batao ye kya hai|क्या होता है|क्या है|क्यों|कैसे|मतलब)(?![\p{L}\p{N}])/iu;

// 6. Hesitation & Thinking Pauses (e.g. "ruko", "sochne do", "wait")
const HESITATION_REGEX = /(?<![\p{L}\p{N}])(ruk|ruko|wait|sochne do|soch raha|soch rahi|ek second|ek min|ek minute|calculate kar raha|solve kar raha|dekhne do|hold on|umm+|uhh+|रुको|रुकिए|सोचने दो|एक मिनट)(?![\p{L}\p{N}])/iu;

// 7. Comprehensive Semantic Affirmation & Forward Progression
// Covers any affirmative agreement ("ha", "haa", "haan", "yes", "yep", "sure", "ok", "okay", "done", "theek")
// Any understanding confirmation ("samajh", "clear", "got it", "dimaag me", "crystal", "mast", "badhiya")
// Any forward progression intent ("aage", "next", "chalo", "batao", "bataiye", "start", "shuru", "badhiye", "chaliye")
const COMPREHENSIVE_AFFIRMATION_REGEX = /(?<![\p{L}\p{N}])(ha+|haan*|yes|yeah|yep|ok|okay|accha|theek|sahi|bilkul|sure|done|understood|got it|perfect|mast|badhiya|shandar|all clear|crystal clear|clear|samajh|samjha|samjhi|dimaag me|pata chal|aage|next|chalo|batao|bataiye|badho|badhiye|chaliye|shuru|start|हाँ|समझ|क्लियर|सही|ठीक|आगे|नेक्स्ट|बिल्कुल)(?![\p{L}\p{N}])/iu;

/**
 * Classifies student voice input into comprehension, doubt, inquiry, hesitation, or general answer.
 */
export function classifyStudentComprehension(speech: string): StudentSpeechIntent {
  const trimmed = (speech || "").trim().toLowerCase();
  if (!trimmed) {
    return { intent: "answer_or_general", isAffirmative: false, needsRemediation: false, message: "Empty speech" };
  }

  // 0. Positive "No Doubt" & "Zero Confusion" Confirmation:
  // e.g. "no doubt ma'am", "koi doubt nahi hai", "sab clear hai koi problem nahi"
  if (NO_DOUBT_REGEX.test(trimmed)) {
    return {
      intent: "confirm",
      isAffirmative: true,
      needsRemediation: false,
      message: "Explicit 'no doubt' confirmation received. Next chunk unlocked.",
    };
  }

  // 1. Negative Scope Guard: Disagreement or Negated Confirmation (e.g. "nahi samajh aaya", "doubt hai")
  if (NEGATION_SCOPE_REGEX.test(trimmed) || NEGATED_CONFIRM_REGEX.test(trimmed)) {
    return {
      intent: "doubt",
      isAffirmative: false,
      needsRemediation: true,
      message: "Student expressed doubt, skepticism, or negated confirmation.",
    };
  }

  // 2. Explicit Doubt or Confusion
  if (DOUBT_REGEX.test(trimmed)) {
    return {
      intent: "doubt",
      isAffirmative: false,
      needsRemediation: true,
      message: "Student expressed confusion or misconception.",
    };
  }

  // 3. Re-explanation or Scaffolding Example Request (e.g. "ek baar aur samjhao", "aur example do")
  if (RE_EXPLANATION_REGEX.test(trimmed)) {
    return {
      intent: "inquiry",
      isAffirmative: false,
      needsRemediation: true,
      message: "Student requested re-explanation or an illustrative example.",
    };
  }

  // 4. Affirmative Confirmation & Forward Progression
  // (Guarded: 'samajh aa gaya', 'clear', 'aage badhiye' unlock next, even if trailing STT '?' is attached)
  if (COMPREHENSIVE_AFFIRMATION_REGEX.test(trimmed)) {
    return {
      intent: "confirm",
      isAffirmative: true,
      needsRemediation: false,
      message: "Comprehension or forward intent confirmed. Next chunk unlocked.",
    };
  }

  // 5. Conceptual Inquiries & Direct Questions
  if (INQUIRY_REGEX.test(trimmed)) {
    return {
      intent: "inquiry",
      isAffirmative: false,
      needsRemediation: true,
      message: "Student asked a conceptual question or inquired about a definition/step.",
    };
  }

  // 6. Hesitation or Thinking Pause
  if (HESITATION_REGEX.test(trimmed)) {
    return {
      intent: "hesitation",
      isAffirmative: false,
      needsRemediation: false,
      message: "Student is thinking or requested a pause. Allow breathing room without rushing.",
    };
  }

  // 7. General Student Answer or Comment
  return {
    intent: "answer_or_general",
    isAffirmative: false,
    needsRemediation: false,
    message: "Student provided an answer or general comment.",
  };
}
