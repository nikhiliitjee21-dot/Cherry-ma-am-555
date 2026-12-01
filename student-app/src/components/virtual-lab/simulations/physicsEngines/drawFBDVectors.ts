/**
 * drawFBDVectors.ts
 * Free Body Diagram (FBD) Vector Arrow Renderer for Physics Simulations.
 * Strict < 180 LOC.
 */

export interface VectorArrowSpec {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  color: string;
  label: string;
  valueStr?: string;
  dashed?: boolean;
}

export function drawArrow(
  ctx: CanvasRenderingContext2D,
  fromX: number,
  fromY: number,
  toX: number,
  toY: number,
  color: string,
  lineWidth = 2.5,
  dashed = false
) {
  const headLength = 9;
  const dx = toX - fromX;
  const dy = toY - fromY;
  const angle = Math.atan2(dy, dx);

  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = "round";

  if (dashed) {
    ctx.setLineDash([4, 4]);
  } else {
    ctx.setLineDash([]);
  }

  // Draw shaft
  ctx.beginPath();
  ctx.moveTo(fromX, fromY);
  ctx.lineTo(toX, toY);
  ctx.stroke();

  // Draw arrowhead
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.moveTo(toX, toY);
  ctx.lineTo(
    toX - headLength * Math.cos(angle - Math.PI / 6),
    toY - headLength * Math.sin(angle - Math.PI / 6)
  );
  ctx.lineTo(
    toX - headLength * Math.cos(angle + Math.PI / 6),
    toY - headLength * Math.sin(angle + Math.PI / 6)
  );
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

export function drawFBDLabelPill(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  label: string,
  valueStr: string | undefined,
  color: string
) {
  ctx.save();
  ctx.font = "bold 9.5px ui-monospace, SFMono-Regular, Menlo, monospace";
  const text = valueStr ? `${label} = ${valueStr}` : label;
  const metrics = ctx.measureText(text);
  const paddingX = 4;
  const paddingY = 2;
  const w = metrics.width + paddingX * 2;
  const h = 14;

  ctx.fillStyle = "rgba(10, 15, 29, 0.88)";
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(x - w / 2, y - h / 2, w, h, 3);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = color;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, x, y);
  ctx.restore();
}

export function drawBlockFBD(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  thetaRad: number,
  N: number,
  T: number,
  f: number,
  m2g: number,
  motionDir: number,
  showValues = true
) {
  // Unit vectors parallel and perpendicular to incline
  const cosT = Math.cos(thetaRad);
  const sinT = Math.sin(thetaRad);
  const uParX = cosT;
  const uParY = -sinT; // along incline upwards toward pulley
  const uPerpX = sinT;
  const uPerpY = cosT; // perpendicular upwards out of incline

  const scale = 0.55;
  const lenN = Math.min(65, Math.max(22, N * scale));
  const lenT = Math.min(65, Math.max(22, T * scale));
  const lenF = Math.min(55, Math.max(16, f * scale));
  const lenMg = Math.min(75, Math.max(25, m2g * scale));

  // 1. Normal Force N (perpendicular to incline upwards)
  drawArrow(ctx, centerX, centerY, centerX + uPerpX * lenN, centerY - uPerpY * lenN, "#38bdf8", 2);
  drawFBDLabelPill(ctx, centerX + uPerpX * (lenN + 12), centerY - uPerpY * (lenN + 12), "N", showValues ? `${N.toFixed(1)}N` : undefined, "#38bdf8");

  // 2. String Tension T (along incline upwards toward pulley)
  drawArrow(ctx, centerX, centerY, centerX + uParX * lenT, centerY + uParY * lenT, "#2dd4bf", 2);
  drawFBDLabelPill(ctx, centerX + uParX * (lenT + 12), centerY + uParY * (lenT + 12), "T", showValues ? `${T.toFixed(1)}N` : undefined, "#2dd4bf");

  // 3. Friction Force f (opposes motion)
  if (f > 0.05) {
    const fDirX = motionDir >= 0 ? -uParX : uParX;
    const fDirY = motionDir >= 0 ? -uParY : uParY;
    drawArrow(ctx, centerX, centerY, centerX + fDirX * lenF, centerY + fDirY * lenF, "#f59e0b", 2);
    drawFBDLabelPill(ctx, centerX + fDirX * (lenF + 12), centerY + fDirY * (lenF + 12), "fᵣ", showValues ? `${f.toFixed(1)}N` : undefined, "#f59e0b");
  }

  // 4. Gravitational Weight m2*g (straight down)
  drawArrow(ctx, centerX, centerY, centerX, centerY + lenMg, "#f43f5e", 2);
  drawFBDLabelPill(ctx, centerX, centerY + lenMg + 10, "m₂g", showValues ? `${m2g.toFixed(1)}N` : undefined, "#f43f5e");
}

export function drawHangingFBD(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  T: number,
  m1g: number,
  showValues = true
) {
  const scale = 0.55;
  const lenT = Math.min(55, Math.max(20, T * scale));
  const lenW = Math.min(55, Math.max(20, m1g * scale));

  // Tension upwards
  drawArrow(ctx, centerX, centerY, centerX, centerY - lenT, "#2dd4bf", 2);
  drawFBDLabelPill(ctx, centerX + 26, centerY - lenT / 2, "T", showValues ? `${T.toFixed(1)}N` : undefined, "#2dd4bf");

  // Weight downwards
  drawArrow(ctx, centerX, centerY, centerX, centerY + lenW, "#f43f5e", 2);
  drawFBDLabelPill(ctx, centerX + 26, centerY + lenW / 2, "m₁g", showValues ? `${m1g.toFixed(1)}N` : undefined, "#f43f5e");
}
