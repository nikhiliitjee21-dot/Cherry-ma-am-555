/**
 * chalkSpotlightHelper.ts
 * Clean blackboard rendering helper with spotlight glow disabled (Option B).
 * Preserves clean, distraction-free chalk aesthetics across themes.
 *
 * Strict < 40 LOC, 100% modular.
 */

export function checkIsLineHighlighted(
  _line: string,
  _activeHighlightedText?: string
): boolean {
  // Spotlight glow disabled (Option B) to prevent random highlighting and distractions
  return false;
}

export function getSpotlightClasses(
  _isHighlighted: boolean,
  _isDecodingActive: boolean,
  _isLight: boolean
): string {
  // Neutral styling: no glow boxes, no opacity dimming
  return "";
}
