/**
 * hinglishSynonyms.ts
 * Bilingual Hinglish/Hindi to English keyword mapping for voice-to-chalkboard synchronization.
 */
export const HINGLISH_SYNONYMS: Record<string, string[]> = {
  motion: ["gati", "chal", "move", "movement", "travel", "motion"],
  force: ["bal", "push", "pull", "force", "lagaya"],
  inertia: ["jadtwa", "inertia", "ruka", "rest", "direction"],
  velocity: ["veg", "speed", "velocity", "chal"],
  acceleration: ["twaran", "acceleration", "accelerate", "badhna"],
  mass: ["dravyaman", "mass", "vajan", "weight", "bhari"],
  formula: ["sutra", "formula", "equation", "samikaran", "relation"],
  question: ["prashna", "sawaal", "sawal", "question", "poll", "prediction", "pucho"],
  option: ["vikalp", "option", "choice", "a", "b", "c", "d"],
  energy: ["urja", "energy", "work", "karya", "joule"],
  current: ["vidyut", "dhara", "current", "ampere", "flow"],
  voltage: ["vibhvanter", "voltage", "potential", "volt"],
  resistance: ["pratirodh", "resistance", "ohm", "rok"],
  example: ["udaharan", "numerical", "example", "step", "calculation"],
  decode: ["decode", "analogy", "samjho", "matlab", "rasoi", "daily life"],
  pitfall: ["galti", "mistake", "pitfall", "trap", "dhyan", "savdhan", "alert"],
};
