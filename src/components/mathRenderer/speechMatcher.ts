import { MatchingBlock } from "./types";

export const getNormalizedWords = (rawText: string): Set<string> => {
  const norm = rawText
    .toLowerCase()
    .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?"'🎙️🎓]/g, " ")
    .replace(/\\/g, " ");
  
  const ignoreSet = new Set([
    "the", "and", "or", "to", "in", "of", "on", "at", "by", "for", "with", "about", "against", "after", "before", "each", "every",
    "is", "am", "are", "was", "were", "be", "been", "being", "have", "has", "had", "do", "does", "did", "a", "an", "this", "that", "these", "those",
    "ko", "se", "ke", "ki", "ka", "me", "par", "hai", "hain", "tha", "thi", "the", "ho", "gaya", "gayi", "aur", "ya", "toh", "ek", "do", "teen",
    "hoga", "hogi", "karo", "kya", "kyun", "kab", "kahan", "kaise", "bhi", "hi", "ne", "re", "arey", "ab", "isame", "isase", "ye", "woh", "voh", "tum",
    "aap", "hum", "main", "mera", "meri", "mere", "apna", "apni", "apne", "use", "usase", "usaki", "usaka", "usake"
  ]);

  const words = norm.split(/\s+/);
  const cleanWordsSet = new Set<string>();

  for (let w of words) {
    w = w.trim();
    if (w.length < 2) continue;
    if (ignoreSet.has(w)) continue;
    
    if (w === "theta") { cleanWordsSet.add("theta"); cleanWordsSet.add("\\theta"); }
    else if (w === "omega") { cleanWordsSet.add("omega"); cleanWordsSet.add("\\omega"); }
    else if (w === "alpha") { cleanWordsSet.add("alpha"); cleanWordsSet.add("\\alpha"); }
    else if (w === "beta") { cleanWordsSet.add("beta"); cleanWordsSet.add("\\beta"); }
    else if (w === "gamma") { cleanWordsSet.add("gamma"); cleanWordsSet.add("\\gamma"); }
    else if (w === "delta") { cleanWordsSet.add("delta"); cleanWordsSet.add("delta\\theta"); cleanWordsSet.add("\\delta"); cleanWordsSet.add("\\Delta"); }
    else if (w === "lambda") { cleanWordsSet.add("lambda"); cleanWordsSet.add("\\lambda"); }
    else if (w === "pi") { cleanWordsSet.add("pi"); cleanWordsSet.add("\\pi"); }
    else if (w === "tau") { cleanWordsSet.add("tau"); cleanWordsSet.add("\\tau"); }
    else if (w === "frac" || w === "fraction" || w === "divided" || w === "upon" || w === "bata") { cleanWordsSet.add("frac"); cleanWordsSet.add("\\frac"); }
    else if (w === "sutra" || w === "sutram" || w === "formulae") { cleanWordsSet.add("formula"); cleanWordsSet.add("sutra"); }
    else if (w === "samikaran" || w === "samikaranon") { cleanWordsSet.add("equation"); cleanWordsSet.add("samikaran"); }
    else if (w === "paribhasha" || w === "definition") { cleanWordsSet.add("definition"); cleanWordsSet.add("paribhasha"); }
    else if (w === "jugad" || w === "mnemonic" || w === "trick") { cleanWordsSet.add("mnemonic"); cleanWordsSet.add("jugad"); }
    else if (w === "decode" || w === "meaning" || w === "matlab") { cleanWordsSet.add("decode"); cleanWordsSet.add("meaning"); }
    else if (w === "chitra" || w === "aarekh" || w === "diagram" || w === "figure") { cleanWordsSet.add("diagram"); cleanWordsSet.add("figure"); }
    else {
      cleanWordsSet.add(w);
    }
  }

  return cleanWordsSet;
};

export const calculateMatchScore = (lineText: string, speechText: string): number => {
  if (!lineText || !speechText) return 0;
  
  const lineWords = getNormalizedWords(lineText);
  const speechWords = getNormalizedWords(speechText);
  
  if (lineWords.size === 0 || speechWords.size === 0) return 0;

  let commonCount = 0;
  for (const lw of lineWords) {
    if (speechWords.has(lw)) {
      commonCount++;
    } else {
      for (const sw of speechWords) {
        if (lw.length >= 4 && sw.length >= 4) {
          if (lw.includes(sw) || sw.includes(lw)) {
            commonCount += 0.7;
            break;
          }
        }
      }
    }
  }

  const lineDensity = commonCount / lineWords.size;
  const speechDensity = commonCount / speechWords.size;

  let sequentialBonus = 0;
  const cleanLineLower = lineText.toLowerCase().replace(/[#*$`_\\]/g, " ").replace(/\s+/g, " ").trim();
  const cleanSpeechLower = speechText.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, " ").replace(/\s+/g, " ").trim();
  
  const rawWordsInLine = cleanLineLower.split(/\s+/).filter(w => w.length >= 3 && !new Set(["the", "and", "this", "that"]).has(w));
  for (let i = 0; i <= rawWordsInLine.length - 2; i++) {
    const bigram = `${rawWordsInLine[i]} ${rawWordsInLine[i+1]}`;
    if (cleanSpeechLower.includes(bigram)) {
      sequentialBonus += 3;
    }
  }

  return commonCount * 3 + lineDensity * 12 + speechDensity * 5 + sequentialBonus;
};

export const getBestMatchingBlock = (boardText: string, speechText: string): MatchingBlock => {
  if (!boardText || !speechText || speechText.trim().length < 3) {
    return { text: "", score: 0 };
  }

  // 1. Focus on the active speech window: trailing 14-16 words (current utterance)
  const speechWords = speechText.trim().split(/\s+/);
  const activeTrailingSpeech = speechWords.length > 14
    ? speechWords.slice(-14).join(" ")
    : speechText;

  const rawLines = boardText.split("\n");
  const candidates: string[] = [];

  for (const rawLine of rawLines) {
    const trimmed = rawLine.trim();
    if (!trimmed) continue;

    if (trimmed.startsWith("$$") && trimmed.endsWith("$$")) {
      candidates.push(trimmed);
      continue;
    }

    // Extract content by stripping list/definition prefixes
    let content = trimmed;
    const defPrefixMatch = trimmed.match(
      /^(\s*)(–|-|\*|\d+\.\s+)?(definition|formula|equation|reaction|chemical\s*reaction|note|important|hint|instruction|warning|alert|tip|rule|concept|key\s+concept|question|answer|परिभाषा|सूत्र|समीकरण|अभिक्रिया|नोट|महत्वपूर्ण|उदाहरण)\s*:\s*(.*)/i
    );
    if (defPrefixMatch) {
      content = defPrefixMatch[4].trim();
    } else {
      content = content.replace(/^(\s*)(-\s*|\*\s*|\d+\.\s+)/, "").replace(/^(HEADING|SUB-HEADING):\s*/gi, "").trim();
    }

    // Split multi-sentence paragraphs into individual sentence candidates
    const sentences = content.split(/(?<=[.!?])\s+/).map((s) => s.trim()).filter((s) => s.length >= 4);
    if (sentences.length > 1) {
      for (const sent of sentences) {
        candidates.push(sent);
      }
    } else if (content.length >= 4) {
      candidates.push(content);
    }
  }

  if (candidates.length === 0) {
    return { text: "", score: 0 };
  }

  // 1. Exact Quoted Line Detection (High Priority): E.g., Cherry quotes "An object remains at rest"
  const trailingForQuote = speechWords.length > 24 ? speechWords.slice(-24).join(" ") : speechText;
  const quoteMatch = trailingForQuote.match(/["'“‘]([^"'”’]{5,})["'”’]/);
  if (quoteMatch) {
    const quotedString = quoteMatch[1].toLowerCase().trim();
    for (const cand of candidates) {
      const cleanCand = cand.toLowerCase().replace(/[#*$`_\\]/g, " ");
      if (cleanCand.includes(quotedString) || quotedString.includes(cleanCand.slice(0, 15))) {
        return { text: cand, score: 25.0 };
      }
    }
  }

  // 2. Ordinal Line Mentions in active speech
  const lowerActiveSpeech = activeTrailingSpeech.toLowerCase();
  if (lowerActiveSpeech.includes("pehli line") || lowerActiveSpeech.includes("first line") || lowerActiveSpeech.includes("opening line")) {
    if (candidates[0]) return { text: candidates[0], score: 18.0 };
  }
  if (lowerActiveSpeech.includes("dusri line") || lowerActiveSpeech.includes("second line") || lowerActiveSpeech.includes("next line")) {
    if (candidates[1]) return { text: candidates[1], score: 18.0 };
  }
  if (lowerActiveSpeech.includes("teesri line") || lowerActiveSpeech.includes("third line")) {
    if (candidates[2]) return { text: candidates[2], score: 18.0 };
  }

  let bestText = "";
  let bestScore = 0;

  for (const cand of candidates) {
    let score = calculateMatchScore(cand, activeTrailingSpeech);
    // Formula boost when Cherry discusses formula or equation
    if ((cand.startsWith("$$") || cand.includes("=")) && (lowerActiveSpeech.includes("formula") || lowerActiveSpeech.includes("sutra") || lowerActiveSpeech.includes("equation"))) {
      score += 6.0;
    }
    if (score > bestScore) {
      bestScore = score;
      bestText = cand;
    }
  }

  return { text: bestText, score: bestScore };
};
