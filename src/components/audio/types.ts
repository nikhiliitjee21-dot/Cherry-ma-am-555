export type SoundtrackType = "none" | "lofi" | "piano" | "nature";

export interface AmbientFocusAudioProps {
  primaryColor: string;
  accentColor: string;
  compact?: boolean;
}

export const PIANO_NOTES = [
  110, 130.81, 146.83, 164.81, 196.0, 220, 261.63, 293.66, 329.63, 392.0, 440, 523.25,
  659.25,
];

export const LOFI_PROGRESSIONS = [
  [110, 261.63, 329.63, 392.0, 493.88],
  [146.83, 349.23, 440.0, 523.25, 659.25],
  [98.0, 246.94, 349.23, 440.0, 659.25],
  [130.81, 329.63, 392.0, 493.88, 587.33],
];
