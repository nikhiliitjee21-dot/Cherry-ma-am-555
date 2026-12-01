export function renderNumberLineSimulation(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  params: Record<string, number>,
  simTime: number
) {
  const startA = params.startValue ?? 2;
  const jumpB = params.jumpStep ?? -5;
  const showFrac = (params.showFractions ?? 1) === 1;
  const opMode = params.operationMode ?? 1; // 1: A+B, 2: A-B, 3: |A-B|

  const lineY = height * 0.54;
  const centerX = width / 2;
  const stepPx = Math.min(34, width * 0.05);

  const finalVal = opMode === 2 ? startA - jumpB : opMode === 3 ? Math.abs(startA - jumpB) : startA + jumpB;

  ctx.save();

  // 1. Horizontal Axis
  ctx.strokeStyle = "#94a3b8";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(40, lineY);
  ctx.lineTo(width - 40, lineY);
  ctx.stroke();

  // Axis Arrowheads (<--->)
  ctx.fillStyle = "#94a3b8";
  ctx.beginPath();
  ctx.moveTo(35, lineY); ctx.lineTo(45, lineY - 6); ctx.lineTo(45, lineY + 6); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(width - 35, lineY); ctx.lineTo(width - 45, lineY - 6); ctx.lineTo(width - 45, lineY + 6); ctx.closePath(); ctx.fill();

  // 2. Integer and Fractional Ticks (-10 to +10)
  for (let n = -10; n <= 10; n++) {
    const tx = centerX + n * stepPx;
    if (tx < 50 || tx > width - 50) continue;

    // Major tick
    const isZero = n === 0;
    ctx.strokeStyle = isZero ? "#f59e0b" : "#cbd5e1";
    ctx.lineWidth = isZero ? 3 : 1.5;
    ctx.beginPath();
    ctx.moveTo(tx, lineY - (isZero ? 14 : 8));
    ctx.lineTo(tx, lineY + (isZero ? 14 : 8));
    ctx.stroke();

    // Integer Label
    ctx.fillStyle = isZero ? "#f59e0b" : "#f8fafc";
    ctx.font = isZero ? "bold 13px sans-serif" : "11px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`${n}`, tx, lineY + 28);

    // Half Ticks
    if (showFrac && n < 10) {
      const hx = tx + stepPx / 2;
      ctx.strokeStyle = "rgba(148, 163, 184, 0.4)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(hx, lineY - 4);
      ctx.lineTo(hx, lineY + 4);
      ctx.stroke();
    }
  }

  // 3. Point A (Start Position)
  const ax = centerX + startA * stepPx;
  ctx.fillStyle = "#38bdf8";
  ctx.beginPath();
  ctx.arc(ax, lineY, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = "bold 11px sans-serif";
  ctx.fillText(`A (${startA})`, ax, lineY - 14);

  // 4. Parabolic Jump Arc to Final Result
  const bx = centerX + finalVal * stepPx;
  const isRightJump = bx >= ax;
  const arcHeight = Math.min(80, Math.abs(bx - ax) * 0.45 + 30);
  const midX = (ax + bx) / 2;

  ctx.strokeStyle = isRightJump ? "#22c55e" : "#ef4444";
  ctx.lineWidth = 2.5;
  ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.moveTo(ax, lineY);
  ctx.quadraticCurveTo(midX, lineY - arcHeight, bx, lineY);
  ctx.stroke();
  ctx.setLineDash([]);

  // Arc label showing the jump
  ctx.fillStyle = isRightJump ? "#4ade80" : "#f87171";
  ctx.font = "bold 11px sans-serif";
  ctx.fillText(
    opMode === 2 ? `-${jumpB}` : opMode === 3 ? `|${startA}-${jumpB}|` : `${jumpB >= 0 ? "+" : ""}${jumpB}`,
    midX,
    lineY - arcHeight - 6
  );

  // 5. Point B (Result Landing Pin)
  ctx.fillStyle = "#ec4899";
  ctx.shadowColor = "#ec4899";
  ctx.shadowBlur = 10;
  ctx.beginPath();
  ctx.arc(bx, lineY, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  ctx.font = "bold 12px sans-serif";
  ctx.fillText(`Result = ${finalVal}`, bx, lineY + 48);

  ctx.restore();
}
