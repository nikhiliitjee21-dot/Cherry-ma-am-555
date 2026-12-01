/**
 * cherryLiveConfig.ts
 * Configures Gemini Live session parameters for Cherry Ma'am Socratic Classroom.
 * Faithfully cloned 1:1 from reference architecture (server.ts lines 5690-5705).
 *
 * Strict < 50 LOC, 100% modular architecture.
 */

import { Modality, LiveConnectConfig } from "@google/genai";

export interface CherryLiveConfigParams {
  systemInstruction: string;
  tools: any[];
  voiceName?: string;
}

/**
 * Builds the authentic LiveConnectConfig for Cherry Ma'am's Gemini Live session.
 */
export function buildCherryLiveConfig(params: CherryLiveConfigParams): LiveConnectConfig {
  const {
    systemInstruction,
    tools,
    voiceName = "Aoede",
  } = params;

  return {
    responseModalities: [Modality.AUDIO],
    speechConfig: {
      voiceConfig: {
        prebuiltVoiceConfig: {
          voiceName,
        },
      },
    },
    systemInstruction,
    inputAudioTranscription: {},
    outputAudioTranscription: {},
    tools,
  };
}
