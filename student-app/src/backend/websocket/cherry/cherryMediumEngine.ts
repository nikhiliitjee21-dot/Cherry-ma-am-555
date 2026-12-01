/**
 * cherryMediumEngine.ts
 * Multi-Lingual Medium & Voice Personality Engine for Cherry Ma'am Socratic Classroom.
 *
 * Normalizes state-board language IDs and dynamically tailors:
 * 1. Spoken Audio Voice Personality (Devanagari Hindi, Bengali, Odia, Marathi, Hinglish, English).
 * 2. Blackboard Script & Language Guardrails.
 *
 * Strict < 200 LOC, 100% modular.
 */

export type SupportedMedium = "Hinglish" | "Hindi" | "Bengali" | "Odia" | "Marathi" | "English";

/**
 * Normalizes diverse incoming UI and query-param language strings to standardized medium IDs.
 */
export function normalizeMediumOfLearning(rawMedium?: string | null): SupportedMedium {
  if (!rawMedium) return "Hinglish";
  const m = rawMedium.trim().toLowerCase();

  if (m.includes("bengali") || m.includes("bangla")) return "Bengali";
  if (m.includes("odisha") || m.includes("odia") || m.includes("oriya")) return "Odia";
  if (m.includes("marathi")) return "Marathi";
  if (m === "hindi" || m.includes("हिंदी")) return "Hindi";
  if (m === "english") return "English";
  return "Hinglish";
}

/**
 * Generates the authentic spoken voice persona and phonetic warmth matching the student's mother tongue.
 */
export function buildVoicePersonaInstruction(medium: SupportedMedium): string {
  switch (medium) {
    case "Hindi":
      return (
        "Communicate in fluent, warm, authentic classroom Hindi (शुद्ध एवं सहज हिंदी वार्तालाप). " +
        "Use respectful and affectionate Indian teacher phonetics ('अरे वाह बेटा!', 'ध्यान से सोचो', 'बिल्कुल सही'). " +
        "Your voice must speak completely in natural Hindi audio speech waves without forceful English mixing, except for universal scientific terms.\n"
      );

    case "Bengali":
      return (
        "Communicate in fluent, warm, and encouraging conversational Bengali (সাবলীল ও স্নেহময় বাংলা কথোপকথন). " +
        "Use authentic Bengali educator phrases ('শোনো স্নেহের ছাত্র', 'একটু মন দিয়ে ভাবো তো', 'একদম সঠিক উত্তর!'). " +
        "Your audio voice response must be delivered in natural, affectionate Bengali speech waves.\n"
      );

    case "Odia":
      return (
        "Communicate in fluent, affectionate, and inspiring conversational Odia (ସହଜ, ସରଳ ଓ ସ୍ନେହପୂର୍ଣ୍ଣ ଓଡ଼ିଆ କଥୋପକଥନ). " +
        "Use authentic Odia teacher greetings ('ଦେଖ ପିଲାମାନେ', 'ଟିକେ ଭଲ ଭାବରେ ଚିନ୍ତା କର', 'ବହୁତ ବଢ଼ିଆ!'). " +
        "Your audio voice response must be delivered in natural, warm Odia speech waves.\n"
      );

    case "Marathi":
      return (
        "Communicate in fluent, encouraging, and vibrant conversational Marathi (अस्खलित आणि आपुलकीची मराठी भाषा). " +
        "Use authentic Marathi teacher expressions ('बघा मुलांनो', 'नीट विचार करा बरं', 'अगदी बरोबर!'). " +
        "Your audio voice response must be delivered in natural, enthusiastic Marathi speech waves.\n"
      );

    case "English":
      return (
        "Communicate in clear, articulate, warm, and highly engaging classroom English. " +
        "Use encouraging teacher cues ('Spot on!', 'Think carefully about this', 'Great deduction!'). " +
        "Your audio voice response must be delivered in polished, natural English speech waves.\n"
      );

    case "Hinglish":
    default:
      return (
        "Communicate in a fluent, casual, modern, high-energy mix of Hindi and English (Hinglish). " +
        "Use warm, relatable Indian classroom phonetics ('Arrey waah beta!', 'Dhyan se socho!', 'Bilkul spot on!'). " +
        "Respond strictly via audio speech waves.\n"
      );
  }
}

/**
 * Builds the blackboard script and textual notation laws matching the student's State Board medium.
 */
export function buildMediumInstruction(rawMedium: string): string {
  const medium = normalizeMediumOfLearning(rawMedium);

  switch (medium) {
    case "Hindi":
      return (
        "\n[MEDIUM: HINDI STATE BOARD & DEVANAGARI SCRIPT LAW]:\n" +
        "- Spoken Language: Speak purely in warm, respectful classroom Hindi.\n" +
        "- Blackboard Script: Write ALL blackboard headings, definitions, concept points, and questions in Devanagari Hindi script (देवनागरी लिपि).\n" +
        "- Mathematical / Scientific Formulas: Write formulas in standard LaTeX ($$...$$ or $...$). Explain variable symbols in Hindi (जहाँ $F$ = बल, $m$ = द्रव्यमान).\n"
      );

    case "Bengali":
      return (
        "\n[MEDIUM: BENGALI / WEST BENGAL STATE BOARD (WBBSE) SCRIPT LAW]:\n" +
        "- Spoken Language: Speak in natural, affectionate conversational Bengali.\n" +
        "- Blackboard Script: Write ALL blackboard headings, explanations, definitions, and questions in Bengali script (বাংলা লিপি).\n" +
        "- Mathematical / Scientific Formulas: Write equations in standard LaTeX ($$...$$). Explain variable notations in Bengali (যেমন $F$ = বল, $m$ = ভর).\n"
      );

    case "Odia":
      return (
        "\n[MEDIUM: ODIA / ODISHA STATE BOARD (BSE ODISHA) SCRIPT LAW]:\n" +
        "- Spoken Language: Speak in natural, warm, encouraging Odia.\n" +
        "- Blackboard Script: Write ALL blackboard headings, definitions, and notes in Odia script (ଓଡ଼ିଆ ଲିପି).\n" +
        "- Mathematical / Scientific Formulas: Write equations in standard LaTeX ($$...$$). Explain variable notations in Odia (ଯେପରି $F$ = ବଳ, $m$ = ବସ୍ତୁତ୍ୱ).\n"
      );

    case "Marathi":
      return (
        "\n[MEDIUM: MARATHI / MAHARASHTRA STATE BOARD SCRIPT LAW]:\n" +
        "- Spoken Language: Speak in authentic, encouraging classroom Marathi.\n" +
        "- Blackboard Script: Write ALL blackboard headings, notes, and definitions in Marathi Devanagari script (मराठी देवनागरी).\n" +
        "- Mathematical / Scientific Formulas: Write equations in standard LaTeX ($$...$$). Explain variable notations in Marathi (जिथे $F$ = बल, $m$ = वस्तुमान).\n"
      );

    case "English":
      return (
        "\n[MEDIUM: ENGLISH MEDIUM CLASSROOM LAW]:\n" +
        "- Spoken Language: Speak in clear, inspiring classroom English.\n" +
        "- Blackboard Script: Write authentic structured English blackboard notes.\n" +
        "- Formulas: Standard LaTeX equations ($$...$$) with clear English variable notations.\n"
      );

    case "Hinglish":
    default:
      return (
        "\n[MEDIUM: HINGLISH CLASSROOM LAW]:\n" +
        "- Spoken Language: Speak in conversational, energetic Hinglish.\n" +
        "- Blackboard Script: Write authentic English chalkboard notes with key bilingual intuitive tags.\n" +
        "- Formulas: Standard LaTeX equations ($$...$$) with clear step-by-step explanations.\n"
      );
  }
}
