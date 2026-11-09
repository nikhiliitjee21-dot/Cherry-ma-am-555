/**
 * High-DPI Retina Display Canvas Utility
 * Ensures crisp vector lines, formulas, springs, and diagrams on Retina / OLED screens
 */

export interface RetinaCanvasContext {
  ctx: CanvasRenderingContext2D;
  dpr: number;
  width: number;
  height: number;
}

export function prepareRetinaCanvas(
  canvas: HTMLCanvasElement,
  logicalWidth: number,
  logicalHeight: number
): RetinaCanvasContext | null {
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) return null;

  // Modern device pixel ratio capped at 3x for balanced battery and supreme razor sharpness
  const dpr = Math.min(typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1, 3);
  const targetPixelWidth = Math.round(logicalWidth * dpr);
  const targetPixelHeight = Math.round(logicalHeight * dpr);

  // Resize canvas internal buffer only when dimensions change to prevent unnecessary buffer reallocations
  if (canvas.width !== targetPixelWidth || canvas.height !== targetPixelHeight) {
    canvas.width = targetPixelWidth;
    canvas.height = targetPixelHeight;
  }

  // Ensure CSS display dimensions match logical layout
  canvas.style.width = `${logicalWidth}px`;
  canvas.style.height = `${logicalHeight}px`;

  // Enable high-quality anti-aliasing
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  return { ctx, dpr, width: logicalWidth, height: logicalHeight };
}
