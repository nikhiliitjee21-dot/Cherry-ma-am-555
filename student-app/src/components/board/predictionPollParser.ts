/**
 * predictionPollParser.ts
 * Extracts structured Socratic Prediction Poll data from chalkboard markdown text.
 * Modular layer: Board parsers
 */

export interface PredictionPollOption {
  id: string; // 'A', 'B', 'C', 'D'
  label: string; // 'A', 'B'
  text: string;
}

export interface PredictionPollData {
  id: string;
  question: string;
  options: PredictionPollOption[];
  rawBlock: string;
}

export interface ExtractedPollResult {
  hasPoll: boolean;
  beforeText: string;
  pollData: PredictionPollData | null;
  afterText: string;
}

/**
 * Strips markdown emphasis markers (*, _, #) cleanly from text
 */
const cleanMarkdownSymbols = (str: string): string => {
  return str
    .replace(/^[\*\#\s\-\:\?❓]+/, "")
    .replace(/[\*\#\s]+$/, "")
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/\*(.*?)\*/g, "$1")
    .trim();
};

/**
 * Scans a markdown string for Phase 1 Socratic Prediction Poll syntax.
 */
export const extractPredictionPoll = (text: string): ExtractedPollResult => {
  const upperText = (text || "").toUpperCase();
  if (
    !text ||
    (!upperText.includes("PREDICTION POLL") &&
      !upperText.includes("PREDICTION_POLL") &&
      !upperText.includes("CURIOSITY POLL") &&
      !upperText.includes("GUT-CHECK POLL") &&
      !upperText.includes("GUT_CHECK_POLL") &&
      !upperText.includes("GUT CHECK POLL") &&
      !upperText.includes("PREDICTION") &&
      !upperText.includes("POLL"))
  ) {
    return { hasPoll: false, beforeText: text, pollData: null, afterText: "" };
  }

  // Match the poll header: e.g. "### ❓ PREDICTION POLL:", "### 🤔 GUT-CHECK POLL:", etc.
  const pollStartRegex = /(?:^|\n)\s*(?:#{1,4}\s*)?(?:[❓🤔🎯⚡]\s*)?(?:PREDICTION[\s_]*POLL|CURIOSITY[\s_]*POLL|GUT[\s\-_]*CHECK[\s_]*POLL|PREDICTION\s*QUESTION|POLL)\s*:?\s*/i;
  const match = text.match(pollStartRegex);
  if (!match || match.index === undefined) {
    return { hasPoll: false, beforeText: text, pollData: null, afterText: "" };
  }

  const startIndex = match.index;
  const headerEnd = startIndex + match[0].length;
  const beforeText = text.slice(0, startIndex);
  const remaining = text.slice(headerEnd);

  // Look for end of poll block: either next major heading (###) or end of string
  const nextHeadingMatch = remaining.match(/\n\s*#{1,3}\s+[^\?\n]/);
  const blockLength = nextHeadingMatch && nextHeadingMatch.index !== undefined
    ? nextHeadingMatch.index
    : remaining.length;

  const pollBlockRaw = remaining.slice(0, blockLength).trim();
  const afterText = remaining.slice(blockLength).trim();

  // Parse Question & Options inside the poll block:
  // supports [A], [Option A], (A), Option A:, Option A), A), A., 👉 [A]
  const optionRegex = /(?:^|[\s\n\-])(?:👉\s*)?(?:\[(?:Option\s*)?([A-D])\]|\((?:Option\s*)?([A-D])\)|(?:\*\*)?(?:Option\s*)?([A-D])(?:\*\*)?[\):.\-]|([A-D])[\):.\-])\s+/gi;
  const optionIndices: { letter: string; index: number; matchLen: number }[] = [];
  
  let optMatch: RegExpExecArray | null;
  while ((optMatch = optionRegex.exec(pollBlockRaw)) !== null) {
    const rawMatch = optMatch[0];
    const letter = optMatch[1] || optMatch[2] || optMatch[3] || optMatch[4];
    if (letter) {
      optionIndices.push({
        letter: letter.toUpperCase(),
        index: optMatch.index,
        matchLen: rawMatch.length,
      });
    }
  }

  let question = "";
  const options: PredictionPollOption[] = [];

  if (optionIndices.length >= 2) {
    // Question is everything before the first option
    question = cleanMarkdownSymbols(pollBlockRaw.slice(0, optionIndices[0].index));

    for (let i = 0; i < optionIndices.length; i++) {
      const current = optionIndices[i];
      const nextIndex = i + 1 < optionIndices.length ? optionIndices[i + 1].index : pollBlockRaw.length;
      const optText = cleanMarkdownSymbols(
        pollBlockRaw.slice(current.index + current.matchLen, nextIndex)
      );

      options.push({
        id: current.letter,
        label: current.letter,
        text: optText || `Option ${current.letter}`,
      });
    }
  } else {
    // Fallback: If no distinct A) B) markers, extract question or default A vs B
    question = cleanMarkdownSymbols(pollBlockRaw) || "Do you think the basic rule changes here?";
    options.push(
      { id: "A", label: "A", text: "Yes, pure badal jaega." },
      { id: "B", label: "B", text: "No, same basic structure rahega." }
    );
  }

  // Derive stable ID for this poll
  const pollId = `poll-${question.slice(0, 24).toLowerCase().replace(/[^a-z0-9]/g, "-") || "intro"}`;

  return {
    hasPoll: true,
    beforeText,
    pollData: {
      id: pollId,
      question: question || "Take a quick prediction guess:",
      options,
      rawBlock: pollBlockRaw,
    },
    afterText,
  };
};
