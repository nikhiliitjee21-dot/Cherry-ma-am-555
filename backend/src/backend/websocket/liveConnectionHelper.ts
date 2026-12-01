/**
 * liveConnectionHelper.ts
 * Provides resilient bidirectional connection management with automatic model fallback for Gemini Live.
 * Tries flagship live conversational models first, seamlessly falling back to preview models on failure.
 *
 * Strict < 80 LOC, 100% modular.
 */

export const DEFAULT_LIVE_MODELS = [
  "gemini-3.8-live",
  "gemini-3.1-flash-live-preview",
];

export interface LiveConnectionOptions {
  config: any;
  callbacks: any;
  candidateModels?: string[];
  loggerTag?: string;
}

export async function connectWithLiveFallback(
  aiClient: any,
  options: LiveConnectionOptions
): Promise<any> {
  const models = options.candidateModels || DEFAULT_LIVE_MODELS;
  const tag = options.loggerTag || "[Live WS]";
  let lastError: any = null;

  for (const model of models) {
    try {
      console.log(`${tag} Connecting to Gemini Live with model '${model}'...`);
      const session = await aiClient.live.connect({
        model,
        config: options.config,
        callbacks: options.callbacks,
      });
      if (session) {
        console.log(`${tag} Connected to Gemini Live session successfully using '${model}'!`);
        return session;
      }
    } catch (err: any) {
      lastError = err;
      console.warn(`${tag} Model '${model}' failed to connect: ${err?.message || err}. Attempting fallback candidate...`);
    }
  }

  throw lastError || new Error(`${tag} All candidate Live models failed to connect.`);
}
