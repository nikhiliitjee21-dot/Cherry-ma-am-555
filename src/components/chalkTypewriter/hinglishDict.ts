/**
 * Bilingual Hinglish/Hindi to English keyword mapping for voice-to-chalkboard synchronization.
 * Supports both Latin transliteration and Devanagari script.
 */
export const HINGLISH_SYNONYMS: Record<string, string[]> = {
  motion: ["gati", "chal", "move", "movement", "travel", "motion", "गति", "चाल"],
  force: ["bal", "push", "pull", "force", "lagaya", "बल"],
  inertia: ["jadtwa", "inertia", "ruka", "rest", "direction", "जड़त्व"],
  velocity: ["veg", "speed", "velocity", "chal", "वेग"],
  acceleration: ["twaran", "acceleration", "accelerate", "badhna", "त्वरण"],
  mass: ["dravyaman", "mass", "vajan", "weight", "bhari", "द्रव्यमान", "वजन"],
  formula: ["sutra", "formula", "equation", "samikaran", "relation", "सूत्र", "समीकरण"],
  question: ["prashna", "sawaal", "sawal", "question", "poll", "prediction", "pucho", "प्रश्न", "सवाल"],
  option: ["vikalp", "option", "choice", "a", "b", "c", "d", "विकल्प"],
  energy: ["urja", "energy", "work", "karya", "joule", "ऊर्जा", "कार्य"],
  current: ["vidyut", "dhara", "current", "ampere", "flow", "विद्युत", "धारा"],
  voltage: ["vibhvanter", "voltage", "potential", "volt", "विभवांतर"],
  resistance: ["pratirodh", "resistance", "ohm", "rok", "प्रतिरोध"],
  example: ["udaharan", "numerical", "example", "step", "calculation", "उदाहरण"],
  decode: ["decode", "analogy", "samjho", "matlab", "rasoi", "daily life", "समझो", "मतलब"],
  pitfall: ["galti", "mistake", "pitfall", "trap", "dhyan", "savdhan", "alert", "गलती", "सावधान"],
};

/**
 * Creates a Unicode-safe regular expression matching whole words across Latin and Indic scripts.
 * Replaces ASCII \b which fails on Devanagari / non-Latin characters.
 */
export function createUnicodeWordRegex(words: string[], flags = "iu"): RegExp {
  const escaped = words
    .map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|");
  return new RegExp(`(?<![\\p{L}\\p{N}])(?:${escaped})(?![\\p{L}\\p{N}])`, flags);
}

export function matchWordUnicode(text: string, words: string[]): boolean {
  if (!text || !words || words.length === 0) return false;
  return createUnicodeWordRegex(words).test(text);
}

