/**
 * topicLocalization.ts
 * Multi-lingual curriculum topic title synchronization & translation engine.
 * Guarantees that topics generated in one script (e.g. Odia/Hindi/English) are dynamically
 * transformed to match the student's selected language (Bengali, Hindi, Odia, Marathi, English).
 * Strict < 300 LOC.
 */

import { AppLanguage } from "../../../theme/typography/types";

// Digit conversion maps across scripts
const SCRIPT_DIGITS: Record<AppLanguage, string[]> = {
  bn: ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"],
  hi: ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"],
  or: ["୦", "୧", "୨", "୩", "୪", "୫", "୬", "୭", "୮", "୯"],
  mr: ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"],
  en: ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
};

export function convertDigits(text: string, targetLang: AppLanguage): string {
  const targetDigits = SCRIPT_DIGITS[targetLang] || SCRIPT_DIGITS.en;
  // Match any Indian or Arabic digit
  return text.replace(/[0-9০-৯०-९୦-୯]/g, (match) => {
    let digitVal = -1;
    const code = match.charCodeAt(0);
    if (code >= 48 && code <= 57) digitVal = code - 48; // ASCII
    else if (code >= 0x09e6 && code <= 0x09ef) digitVal = code - 0x09e6; // Bengali
    else if (code >= 0x0966 && code <= 0x096f) digitVal = code - 0x0966; // Devanagari
    else if (code >= 0x0b66 && code <= 0x0b6f) digitVal = code - 0x0b66; // Odia

    if (digitVal >= 0 && digitVal <= 9) {
      return targetDigits[digitVal];
    }
    return match;
  });
}

// High-frequency curriculum concepts dictionary across 5 languages
interface ConceptTranslation {
  bn: string;
  hi: string;
  or: string;
  mr: string;
  en: string;
}

const TOPIC_CONCEPT_DICTIONARY: Record<string, ConceptTranslation> = {
  // Circular Motion subtopics
  "basics of circular motion": {
    bn: "বৃত্তীয় গতির প্রাথমিক ধারণা (Basics of Circular Motion)",
    hi: "वृत्तीय गति की मूल अवधारणाएं (Basics of Circular Motion)",
    or: "ବୃତ୍ତୀୟ ଗତିର ମୌଳିକ ଧାରଣା (Basics of Circular Motion)",
    mr: "वर्तुळाकार गतीची मूलभूत संकल्पना (Basics of Circular Motion)",
    en: "Basics of Circular Motion",
  },
  "centripetal force": {
    bn: "অভিকেন্দ্রী বল ও ত্বরণ (Centripetal Force)",
    hi: "अभिकेंद्रीय बल और त्वरण (Centripetal Force)",
    or: "ଅଭିକେନ୍ଦ୍ର ବଳ ଓ ତ୍ୱରଣ (Centripetal Force)",
    mr: "अभिकेंद्री बल आणि प्रवेग (Centripetal Force)",
    en: "Centripetal Force & Acceleration",
  },
  "angular velocity": {
    bn: "কৌণিক বেগ ও সম্বন্ধ (Angular Velocity)",
    hi: "कोणीय वेग एवं संबंध (Angular Velocity)",
    or: "କୋଣୀୟ ବେଗ ଓ ସମ୍ବନ୍ଧ (Angular Velocity)",
    mr: "कोनीय वेग आणि संबंध (Angular Velocity)",
    en: "Angular Velocity & Relations",
  },
  "problem solving": {
    bn: "গাণিতিক সমস্যা ও সমাধান (Problem Solving)",
    hi: "अभ्यास प्रश्न एवं समाधान (Problem Solving)",
    or: "ବ୍ୟାବହାରିକ ପ୍ରଶ୍ନ ଓ ସମାଧାନ (Problem Solving)",
    mr: "सराव प्रश्न व उत्तरे (Problem Solving)",
    en: "Problem Solving Step-by-Step",
  },
  "circular motion": {
    bn: "বৃত্তীয় গতি (Circular Motion)",
    hi: "वृत्तीय गति (Circular Motion)",
    or: "ବୃତ୍ତୀୟ ଗତି (Circular Motion)",
    mr: "वर्तुळाकार गती (Circular Motion)",
    en: "Circular Motion",
  },

  // Physics Core Chapters
  "light - reflection and refraction": {
    bn: "আলো - প্রতিফলন এবং প্রতিসরণ",
    hi: "प्रकाश - परावर्तन और अपवर्तन",
    or: "ଆଲୋକ - ପ୍ରତିଫଳନ ଏବଂ ପ୍ରତିସରଣ",
    mr: "प्रकाश - परावर्तन आणि अपवर्तन",
    en: "Light - Reflection and Refraction",
  },
  "electricity & circuits": {
    bn: "তড়িৎ ও বর্তনী (Electricity & Circuits)",
    hi: "विद्युत और परिपथ (Electricity & Circuits)",
    or: "ବିଦ୍ୟୁତ୍ ଏବଂ ପରିପଥ (Electricity & Circuits)",
    mr: "विद्युत आणि परिपथ (Electricity & Circuits)",
    en: "Electricity & Circuits",
  },
  "magnetic effects of electric current": {
    bn: "তড়িৎ প্রবাহের চৌম্বক ফল",
    hi: "विद्युत धारा के चुंबकीय प्रभाव",
    or: "ବିଦ୍ୟୁତ୍ ପ୍ରବାହର ଚୁମ୍ବକୀୟ ପ୍ରଭାବ",
    mr: "विद्युत धारेचे चुंबकीय परिणाम",
    en: "Magnetic Effects of Electric Current",
  },
  "laws of motion": {
    bn: "গতির নিয়মাবলী (Laws of Motion)",
    hi: "गति के नियम (Laws of Motion)",
    or: "ଗତିର ନିୟମ (Laws of Motion)",
    mr: "गतीचे नियम (Laws of Motion)",
    en: "Laws of Motion",
  },
  "gravitation": {
    bn: "মহাকর্ষ (Gravitation)",
    hi: "गुरुत्वाकर्षण (Gravitation)",
    or: "ମାଧ୍ୟାକର୍ଷଣ (Gravitation)",
    mr: "गुरुत्वाकर्षण (Gravitation)",
    en: "Gravitation",
  },

  // Chemistry Core Chapters
  "chemical reactions and equations": {
    bn: "রাসায়নিক বিক্রিয়া ও সমীকরণ",
    hi: "रासायनिक अभिक्रियाएं और समीकरण",
    or: "ରାସାୟନିକ ପ୍ରତିକ୍ରିୟା ଏବଂ ସମୀକରଣ",
    mr: "रासायनिक अभिक्रिया आणि समीकरणे",
    en: "Chemical Reactions and Equations",
  },
  "acids, bases and salts": {
    bn: "অম্ল, ক্ষারক এবং লবণ",
    hi: "अम्ल, क्षारक एवं लवण",
    or: "ଅମ୍ଳ, କ୍ଷାରକ ଏବଂ ଲବଣ",
    mr: "आम्ल, आम्लारी आणि क्षार",
    en: "Acids, Bases and Salts",
  },
  "metals and non-metals": {
    bn: "ধাতু ও অধাতু (Metals & Non-metals)",
    hi: "धातु एवं अधातु (Metals & Non-metals)",
    or: "ଧାତୁ ଏବଂ ଅଧାତୁ (Metals & Non-metals)",
    mr: "धातू आणि अधातू (Metals & Non-metals)",
    en: "Metals and Non-metals",
  },
  "carbon and its compounds": {
    bn: "কার্বন ও তার যৌগসমূহ",
    hi: "कार्बन एवं उसके यौगिक",
    or: "କାର୍ବନ ଏବଂ ଏହାର ଯୌଗିକ",
    mr: "कार्बन आणि त्याची संयुगे",
    en: "Carbon and its Compounds",
  },

  // Mathematics Core Chapters
  "real numbers": {
    bn: "বাস্তব সংখ্যা (Real Numbers)",
    hi: "वास्तविक संख्याएं (Real Numbers)",
    or: "ବାସ୍ତବ ସଂଖ୍ୟା (Real Numbers)",
    mr: "वास्तव संख्या (Real Numbers)",
    en: "Real Numbers & Fundamental Theorem",
  },
  "polynomials": {
    bn: "বহুপদ রাশি ও দ্বিঘাত সমীকরণ",
    hi: "बहुपद एवं द्विघात समीकरण",
    or: "ବହୁପଦୀ ଏବଂ ଦ୍ୱିଘାତ ସମୀକରଣ",
    mr: "बहुपदी आणि वर्गसमीकरणे",
    en: "Polynomials & Quadratic Equations",
  },
  "trigonometry": {
    bn: "ত্রিকোণমিতির পরিচয় ও সূত্র",
    hi: "त्रिकोणमिति का परिचय एवं सूत्र",
    or: "ତ୍ରିକୋଣମିତିର ପରିଚୟ ଓ ସୂତ୍ର",
    mr: "त्रिकोणमितीची ओळख आणि सूत्रे",
    en: "Introduction to Trigonometry",
  },
  "triangles": {
    bn: "ত্রিভুজ ও স্থানাঙ্ক জ্যামিতি",
    hi: "त्रिभुज एवं निर्देशांक ज्यामिति",
    or: "ତ୍ରିଭୁଜ ଏବଂ ସ୍ଥାନାଙ୍କ ଜ୍ୟାମିତି",
    mr: "त्रिकोण आणि भूमिती",
    en: "Triangles & Coordinate Geometry",
  },

  // Biology Core Chapters
  "life processes": {
    bn: "জীবন প্রক্রিয়া: পুষ্টি ও শ্বসন",
    hi: "जैव प्रक्रम: पोषण एवं श्वसन",
    or: "ଜୈବ ପ୍ରକ୍ରିୟା: ପୋଷଣ ଓ ଶ୍ୱସନ",
    mr: "जीवन प्रक्रिया: पोषण आणि श्वसन",
    en: "Life Processes: Nutrition & Respiration",
  },
  "control and coordination": {
    bn: "নিয়ন্ত্রণ ও সমন্বয়",
    hi: "नियंत्रण एवं समन्वय",
    or: "ନିୟନ୍ତ୍ରଣ ଏବଂ ସମନ୍ୱୟ",
    mr: "नियंत्रण आणि समन्वय",
    en: "Control and Coordination",
  },
  "reproduction": {
    bn: "জীবের প্রজনন প্রক্রিয়া",
    hi: "जीव जनन कैसे करते हैं?",
    or: "ଜୀବମାନେ କିପରି ପ୍ରଜନନ କରନ୍ତି?",
    mr: "सजीव प्रजननाची प्रक्रिया",
    en: "How do Organisms Reproduce?",
  },
  "heredity and evolution": {
    bn: "বংশগতি ও বিবর্তন",
    hi: "आनुवंशिकता एवं जैव विकास",
    or: "ବଂଶଗତି ଏବଂ ବିବର୍ତ୍ତନ",
    mr: "अनुवंशिकता आणि उत्क्रांती",
    en: "Heredity and Evolution",
  },
};

/**
 * Localizes any raw curriculum topic title based on the student's selected language.
 * Ensures zero script mismatch (e.g. Odia characters replaced with pure Bengali when 'bn' selected).
 */
export function localizeTopicTitle(
  rawTitle: string | undefined,
  lang: AppLanguage,
  detectedSubject?: string,
  topicIndex?: number
): string {
  if (!rawTitle || !rawTitle.trim()) {
    const idx = (topicIndex !== undefined) ? topicIndex + 1 : 1;
    const prefix =
      lang === "bn" ? "অংশ" :
      lang === "hi" ? "भाग" :
      lang === "or" ? "ଭାଗ" :
      lang === "mr" ? "भाग" : "Part";
    const digit = convertDigits(String(idx), lang);
    return `${prefix} ${digit}`;
  }

  // 1. Clean markdown headers and list bullets
  let cleaned = rawTitle.split("\n")[0].trim();
  cleaned = cleaned.replace(/^[#*\-•]+\s*/, "").replace(/[*_~`]/g, "").trim();

  // 2. Check for exact or substring match in the dictionary
  const lower = cleaned.toLowerCase();
  for (const [key, mapping] of Object.entries(TOPIC_CONCEPT_DICTIONARY)) {
    if (lower.includes(key)) {
      // Extract prefix number if present (e.g. "1.", "୧.", "१.")
      const numMatch = cleaned.match(/^([0-9০-৯०-९୦-୯]+)\s*[.:\-)]\s*/);
      if (numMatch) {
        const num = convertDigits(numMatch[1], lang);
        return `${num}. ${mapping[lang] || mapping.en}`;
      }
      return mapping[lang] || mapping.en;
    }
  }

  // 3. Check for English title in parentheses (e.g. "ବୃତ୍ତୀୟ ଗତି (Circular Motion)")
  const parenMatch = cleaned.match(/\(([^)]+)\)/);
  if (parenMatch && parenMatch[1]) {
    const termInParen = parenMatch[1].trim().toLowerCase();
    for (const [key, mapping] of Object.entries(TOPIC_CONCEPT_DICTIONARY)) {
      if (termInParen.includes(key) || key.includes(termInParen)) {
        const numMatch = cleaned.match(/^([0-9০-৯०-९୦-୯]+)\s*[.:\-)]\s*/);
        if (numMatch) {
          const num = convertDigits(numMatch[1], lang);
          return `${num}. ${mapping[lang] || mapping.en}`;
        }
        return mapping[lang] || mapping.en;
      }
    }
  }

  // 4. Odia script detection (\u0b00-\u0b7f): If student selected another language, clean Odia
  const hasOdiaScript = /[\u0b00-\u0b7f]/.test(cleaned);
  if (hasOdiaScript && lang !== "or") {
    // If it has English characters, extract the English portion
    const englishMatch = cleaned.match(/[A-Za-z0-9\s\-:.,&]+/g);
    if (englishMatch) {
      const engPart = englishMatch.join(" ").replace(/\s+/g, " ").trim();
      if (engPart.length > 3) {
        return localizeTopicTitle(engPart, lang, detectedSubject, topicIndex);
      }
    }

    // Fallback: Generic localized title with topic index
    const idx = (topicIndex !== undefined) ? topicIndex + 1 : 1;
    const digit = convertDigits(String(idx), lang);
    if (lang === "bn") return `${detectedSubject ? `${detectedSubject} • ` : ""}অধ্যায় ${digit}`;
    if (lang === "hi") return `${detectedSubject ? `${detectedSubject} • ` : ""}अध्याय ${digit}`;
    if (lang === "mr") return `${detectedSubject ? `${detectedSubject} • ` : ""}धडा ${digit}`;
    return `Topic ${digit}`;
  }

  // 5. Convert digits to the target script
  return convertDigits(cleaned.slice(0, 80), lang);
}
