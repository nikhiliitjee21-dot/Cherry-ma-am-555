/**
 * userTouchImmunity.ts
 * Touch Gesture Scroll Immunity Guard (Checklist Item 4).
 * Freezes programmatic chalkboard auto-scrolling for 1.5 seconds when the student touches or scrolls the screen.
 * Strict < 300 LOC, 100% modular.
 */

export class UserTouchImmunityGuard {
  private lastInteractionTime: number = 0;
  private readonly immunityWindowMs: number;
  private timeoutId: ReturnType<typeof setTimeout> | null = null;

  constructor(immunityWindowMs: number = 1500) {
    this.immunityWindowMs = immunityWindowMs;
  }

  /**
   * Called whenever user triggers a touchstart, touchmove, wheel, or scroll event.
   */
  public recordUserInteraction(onStateChange?: (isImmune: boolean) => void): void {
    this.lastInteractionTime = Date.now();

    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }

    if (onStateChange) {
      onStateChange(true);
    }

    this.timeoutId = setTimeout(() => {
      this.timeoutId = null;
      if (onStateChange) {
        onStateChange(false);
      }
    }, this.immunityWindowMs);
  }

  /**
   * Returns true if programmatic auto-scroll must be suppressed.
   */
  public isImmune(): boolean {
    if (this.lastInteractionTime === 0) return false;
    return Date.now() - this.lastInteractionTime < this.immunityWindowMs;
  }

  /**
   * Cleans up pending timer.
   */
  public dispose(): void {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
      this.timeoutId = null;
    }
    this.lastInteractionTime = 0;
  }
}
