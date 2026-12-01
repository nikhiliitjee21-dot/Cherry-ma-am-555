/**
 * podcastInterruptionService.ts
 * In-character mentor doubt resolution and audio synthesis for "Join the Conversation"
 * Domain: Audio Overview Interactive Interruption
 */
import { generateContentWithRetry } from "../config/gemini";
import { synthesizeSpeechSegment, SpeechSynthesisResult } from "./speechStitcherService";

export interface PodcastInterruptionParams {
  topic: string;
  currentTurnText?: string;
  doubtText: string;
  mentorName?: string;
  hostPair?: string;
  language?: string;
  apiKey?: string;
}

export interface PodcastInterruptionResult {
  success: boolean;
  answerText: string;
  audioBase64?: string;
  mimeType?: string;
  durationSec?: number;
  mentorName: string;
  isProcedural?: boolean;
}

export async function answerPodcastDoubt(
  params: PodcastInterruptionParams
): Promise<PodcastInterruptionResult> {
  const {
    topic,
    currentTurnText = "",
    doubtText,
    mentorName = "Cherry Ma'am",
    hostPair = "cherry_riya",
    language = "Hinglish",
    apiKey,
  } = params;

  const isCherry = hostPair === "cherry_riya" || mentorName.toLowerCase().includes("cherry");
  const speakerRole = isCherry ? "cherry" : "mentor";
  const voiceName = isCherry ? "Aoede" : "Charon";

  let answerText = "";

  if (apiKey) {
    const prompt = `You are ${mentorName}, a warm, brilliant, highly engaging Indian master educator.
The student is listening to a 2-host audio overview podcast on the topic "${topic}".
The podcast paused at this dialogue:
"${currentTurnText.slice(0, 300)}"

The student just interrupted to ask this doubt:
"${doubtText}"

Your Task:
Respond directly to the student in ${language} with total warmth, clarity, and enthusiasm.
Guidelines:
1. Speak naturally as ${mentorName}. Address the student warmly ("beta" or "friend").
2. Clarify their doubt directly using a simple everyday intuition or analogy in 2 to 4 spoken sentences (maximum 60 words).
3. Do NOT use markdown symbols, asterisks, bullet points, or quotes. Output plain text meant to be read aloud.
4. Conclude with a quick reassuring word so they feel confident continuing the podcast.`;

    try {
      const response = await generateContentWithRetry(
        {
          model: "gemini-3.8-flash",
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          config: {
            temperature: 0.7,
            maxOutputTokens: 300,
          },
        },
        3,
        500,
        apiKey
      );

      answerText = (response.text || "").replace(/[*#_`~>|"]/g, " ").replace(/\s+/g, " ").trim();
    } catch (err) {
      console.warn("[podcastInterruptionService] AI generation error, using smart fallback:", err);
    }
  }

  // Procedural fallback if AI call wasn't available or errored
  if (!answerText) {
    if (language.toLowerCase().includes("hindi") || language.toLowerCase().includes("hinglish")) {
      answerText = `Arey shabash beta! Bohot achha doubt pucha tumne. Dekho, ${topic} me iska seedha matlab ye hai ki jab bhi hum basic principles apply karte hain, to direction aur forces ko dhyan se dekhna padta hai. Tension mat lo, bilkul clear ho jayega. Chalo ab aage ka podcast resume karte hain!`;
    } else {
      answerText = `Great question! Here is the intuitive way to look at it: in ${topic}, always focus on the fundamental cause and effect rather than memorizing formulas. You are doing fantastic, so let us resume the discussion right where we paused!`;
    }
  }

  // Synthesize in-character audio for the mentor's answer
  let audioResult: SpeechSynthesisResult | undefined;
  try {
    audioResult = await synthesizeSpeechSegment(
      answerText,
      speakerRole,
      voiceName,
      language,
      apiKey
    );
  } catch (synthErr) {
    console.warn("[podcastInterruptionService] Audio synthesis warning:", synthErr);
  }

  return {
    success: true,
    answerText,
    audioBase64: audioResult?.audioBase64,
    mimeType: audioResult?.mimeType || "audio/wav",
    durationSec: audioResult?.durationSec || 6.5,
    mentorName,
    isProcedural: !apiKey,
  };
}
