/**
 * chalkTypewriterPacer.ts
 * Adaptive handwriting speed & natural human speech cadence calculation
 * for chalkboard typewriter writing.
 */

export interface PacerOptions {
  currentIndex: number;
  currentTarget: string;
  isCherrySpeaking: boolean;
  cherryVolume: number;
  speechSpeed: number;
}

export interface PacerResult {
  charsPerStep: number;
  delay: number;
}

export function calculateChalkCadence(opts: PacerOptions): PacerResult {
  const { currentIndex, currentTarget, isCherrySpeaking, cherryVolume, speechSpeed } = opts;
  const lagLength = currentTarget.length - currentIndex;
  const sliceFromCurrent = currentTarget.slice(currentIndex);

  let charsPerStep = 2;
  let baseDelay = 22;

  const isInsidePollContent =
    sliceFromCurrent.toLowerCase().includes("poll") ||
    currentTarget.slice(0, currentIndex).toLowerCase().includes("prediction poll") ||
    currentTarget.slice(0, currentIndex).includes("❓");

  if (isCherrySpeaking) {
    if (isInsidePollContent) {
      charsPerStep = 2;
      baseDelay = 24;
    } else if (lagLength > 120 || cherryVolume > 0.2) {
      charsPerStep = 3;
      baseDelay = 18;
    } else if (lagLength > 50 || cherryVolume > 0.08) {
      charsPerStep = 2;
      baseDelay = 20;
    } else {
      charsPerStep = 1;
      baseDelay = 25;
    }
  } else {
    // When Cherry is listening or in a natural pause, write at steady handwriting speed
    if (lagLength > 80) {
      charsPerStep = 2;
      baseDelay = 22;
    } else {
      charsPerStep = 1;
      baseDelay = 28;
    }
  }

  // Scale typing cadence proportionally with user's selected teaching speed
  const currentSpeed = speechSpeed || 1.0;
  if (currentSpeed !== 1.0 && currentSpeed > 0) {
    baseDelay = Math.max(6, Math.round(baseDelay / currentSpeed));
    if (currentSpeed >= 1.4) {
      charsPerStep = Math.max(2, Math.round(charsPerStep * 1.5));
    } else if (currentSpeed <= 0.75) {
      charsPerStep = 1;
    }
  }

  // Natural speech & line-break pauses matching human enunciation
  const currentChar = currentTarget[currentIndex];
  if (currentChar === "." || currentChar === "?" || currentChar === "!") {
    baseDelay += isCherrySpeaking ? 50 : 20;
  } else if (currentChar === "," || currentChar === ";") {
    baseDelay += isCherrySpeaking ? 25 : 10;
  } else if (currentChar === "\n") {
    baseDelay += isCherrySpeaking ? 40 : 15;
  } else if (currentChar === ":" && currentTarget[currentIndex - 1] !== "\\") {
    baseDelay += isCherrySpeaking ? 30 : 15;
  }

  return { charsPerStep, delay: baseDelay };
}
