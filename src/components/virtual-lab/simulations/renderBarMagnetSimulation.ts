export function renderBarMagnetSimulation(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  params: Record<string, number>,
  simTime: number
) {
  const strength = (params.magnetStrength ?? 70) / 100;
  const compassDist = params.compassDistance ?? 100;
  const compassAngleDeg = params.compassAngle ?? 45;
  const showFilings = (params.showFilings ?? 60) > 20;

  const cx = width * 0.46;
  const cy = height * 0.5;
  const magW = Math.min(180, width * 0.32);
  const magH = 44;

  ctx.save();

  // 1. Magnetic Field Curves (Loops from North to South)
  const loopCount = 6;
  ctx.lineWidth = 1.6;

  for (let i = 1; i <= loopCount; i++) {
    const spreadY = (magH / 2) + i * 28;
    const spreadX = (magW / 2) + i * 36;
    const alpha = Math.max(0.15, (0.75 - i * 0.09) * strength);

    ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;

    // Top loop (N -> S)
    ctx.beginPath();
    ctx.moveTo(cx - magW / 2 + 10, cy - 10);
    ctx.bezierCurveTo(
      cx - spreadX, cy - spreadY * 1.5,
      cx + spreadX, cy - spreadY * 1.5,
      cx + magW / 2 - 10, cy - 10
    );
    ctx.stroke();

    // Direction arrow on top loop
    const arrowX = cx;
    const arrowY = cy - spreadY * 1.08;
    ctx.fillStyle = `rgba(56, 189, 248, ${Math.min(1, alpha + 0.3)})`;
    ctx.beginPath();
    ctx.moveTo(arrowX + 5, arrowY);
    ctx.lineTo(arrowX - 5, arrowY - 4);
    ctx.lineTo(arrowX - 5, arrowY + 4);
    ctx.closePath();
    ctx.fill();

    // Bottom loop (N -> S)
    ctx.beginPath();
    ctx.moveTo(cx - magW / 2 + 10, cy + 10);
    ctx.bezierCurveTo(
      cx - spreadX, cy + spreadY * 1.5,
      cx + spreadX, cy + spreadY * 1.5,
      cx + magW / 2 - 10, cy + 10
    );
    ctx.stroke();

    // Direction arrow on bottom loop
    const bArrowY = cy + spreadY * 1.08;
    ctx.beginPath();
    ctx.moveTo(bArrowX(arrowX), bArrowY);
    ctx.lineTo(bArrowX(arrowX) - 5, bArrowY - 4);
    ctx.lineTo(bArrowX(arrowX) - 5, bArrowY + 4);
    ctx.closePath();
    ctx.fill();
  }

  function bArrowX(x: number) { return x; }

  // 2. Iron Filings particles (Scattered magnetic dust)
  if (showFilings) {
    ctx.fillStyle = "rgba(203, 213, 225, 0.4)";
    const dustCount = 80;
    for (let d = 0; d < dustCount; d++) {
      const angle = (d / dustCount) * Math.PI * 2;
      const radius = 60 + (d * 17) % 130;
      const fx = cx + Math.cos(angle) * radius * 1.2;
      const fy = cy + Math.sin(angle) * radius * 0.85;
      ctx.fillRect(fx, fy, 2, 1.5);
    }
  }

  // 3. The Physical Bar Magnet
  const leftX = cx - magW / 2;
  const topY = cy - magH / 2;

  // Shadow/Glow
  ctx.shadowColor = "rgba(0, 0, 0, 0.6)";
  ctx.shadowBlur = 12;

  // North Pole (Red half on Left)
  const redGrad = ctx.createLinearGradient(leftX, topY, leftX + magW / 2, topY + magH);
  redGrad.addColorStop(0, "#ef4444");
  redGrad.addColorStop(1, "#b91c1c");
  ctx.fillStyle = redGrad;
  ctx.beginPath();
  ctx.roundRect(leftX, topY, magW / 2, magH, [8, 0, 0, 8]);
  ctx.fill();

  // South Pole (Blue half on Right)
  const blueGrad = ctx.createLinearGradient(leftX + magW / 2, topY, leftX + magW, topY + magH);
  blueGrad.addColorStop(0, "#2563eb");
  blueGrad.addColorStop(1, "#1d4ed8");
  ctx.fillStyle = blueGrad;
  ctx.beginPath();
  ctx.roundRect(leftX + magW / 2, topY, magW / 2, magH, [0, 8, 8, 0]);
  ctx.fill();

  ctx.shadowBlur = 0;

  // Center divider line
  ctx.strokeStyle = "rgba(255, 255, 255, 0.4)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx, topY);
  ctx.lineTo(cx, topY + magH);
  ctx.stroke();

  // Pole Labels
  ctx.font = "bold 20px sans-serif";
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("N", leftX + magW * 0.25, cy);
  ctx.fillText("S", leftX + magW * 0.75, cy);

  ctx.font = "bold 9px sans-serif";
  ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
  ctx.fillText("NORTH", leftX + magW * 0.25, cy + 14);
  ctx.fillText("SOUTH", leftX + magW * 0.75, cy + 14);

  // 4. Test Magnetic Compass Needle
  const compRad = (compassAngleDeg * Math.PI) / 180;
  const compX = cx + Math.cos(compRad) * compassDist * 1.3;
  const compY = cy + Math.sin(compRad) * compassDist;
  const compRadius = 24;

  // Compass Casing
  ctx.fillStyle = "#1e293b";
  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(compX, compY, compRadius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Compass Cardinal directions marks
  ctx.fillStyle = "#94a3b8";
  ctx.font = "bold 8px sans-serif";
  ctx.fillText("N", compX, compY - compRadius + 6);
  ctx.fillText("S", compX, compY + compRadius - 6);

  // Tangent angle calculation for compass needle
  const dx = compX - cx;
  const dy = compY - cy;
  const fieldAngle = Math.atan2(dy, dx) + Math.PI / 2 + Math.sin(simTime * 2) * 0.05;

  // Rotating Needle
  ctx.save();
  ctx.translate(compX, compY);
  ctx.rotate(fieldAngle);

  // Red tip (points towards magnetic south)
  ctx.fillStyle = "#ef4444";
  ctx.beginPath();
  ctx.moveTo(0, -18);
  ctx.lineTo(4, 0);
  ctx.lineTo(-4, 0);
  ctx.closePath();
  ctx.fill();

  // Silver tip (points away)
  ctx.fillStyle = "#cbd5e1";
  ctx.beginPath();
  ctx.moveTo(0, 18);
  ctx.lineTo(4, 0);
  ctx.lineTo(-4, 0);
  ctx.closePath();
  ctx.fill();

  // Brass pivot
  ctx.fillStyle = "#f59e0b";
  ctx.beginPath();
  ctx.arc(0, 0, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Compass Label
  ctx.fillStyle = "#38bdf8";
  ctx.font = "bold 10px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("Magnetic Compass", compX, compY + compRadius + 14);

  ctx.restore();
}
