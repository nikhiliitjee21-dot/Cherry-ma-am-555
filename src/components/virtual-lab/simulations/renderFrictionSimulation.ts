export function renderFrictionSimulation(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  params: Record<string, number>,
  simTime: number
) {
  const surfaceId = params.surfaceType ?? 2;
  const massG = params.blockMass ?? 400;
  const pullForce = params.pullForce ?? 3.5;
  const isSliding = (params.motionType ?? 1) === 1;

  // Coefficients
  const surfaceMeta: Record<number, { name: string; mu_s: number; mu_k: number; color: string; bg: string }> = {
    1: { name: "Smooth Glass (Ice)", mu_s: 0.15, mu_k: 0.10, color: "#06b6d4", bg: "#083344" },
    2: { name: "Polished Wood", mu_s: 0.40, mu_k: 0.35, color: "#d97706", bg: "#451a03" },
    3: { name: "Rough Sandpaper", mu_s: 0.80, mu_k: 0.70, color: "#64748b", bg: "#1e293b" },
    4: { name: "Lubricated with Oil", mu_s: 0.10, mu_k: 0.06, color: "#eab308", bg: "#713f12" },
  };

  const curSurf = surfaceMeta[surfaceId] || surfaceMeta[2];
  const massKg = massG / 1000;
  const g = 9.8;
  const normalN = massKg * g;
  const frictionForceN = isSliding ? curSurf.mu_k * normalN : 0.02 * normalN;
  const isMoving = pullForce > (isSliding ? curSurf.mu_s * normalN : 0.05 * normalN);
  const netForce = Math.max(0, pullForce - frictionForceN);
  const accel = netForce / massKg;

  const trackY = height * 0.62;
  const blockW = 84;
  const blockH = 50;

  // Dynamic movement of block along bench
  const blockBaseX = width * 0.38 + (isMoving ? Math.sin(simTime * 2) * 20 : 0);
  const blockY = trackY - blockH;

  ctx.save();

  // 1. Horizontal Surface Track
  ctx.fillStyle = curSurf.bg;
  ctx.fillRect(40, trackY, width - 80, 24);
  ctx.strokeStyle = curSurf.color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(40, trackY);
  ctx.lineTo(width - 40, trackY);
  ctx.stroke();

  // Surface texture hatches
  if (surfaceId === 3) {
    // Rough sandpaper bumps
    ctx.fillStyle = "#94a3b8";
    for (let x = 50; x < width - 50; x += 8) {
      ctx.fillRect(x, trackY - 1, 3, 2);
    }
  } else if (surfaceId === 4) {
    // Oil sheen drops
    ctx.fillStyle = "#facc15";
    for (let x = 60; x < width - 60; x += 24) {
      ctx.beginPath();
      ctx.arc(x, trackY + 1, 2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 2. Sliding Test Block
  const blockGrad = ctx.createLinearGradient(blockBaseX, blockY, blockBaseX, blockY + blockH);
  blockGrad.addColorStop(0, "#b45309");
  blockGrad.addColorStop(1, "#78350f");
  ctx.fillStyle = blockGrad;
  ctx.fillRect(blockBaseX, blockY, blockW, blockH);
  ctx.strokeStyle = "#fde68a";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(blockBaseX, blockY, blockW, blockH);

  // Rollers if rolling mode
  if (!isSliding) {
    ctx.fillStyle = "#cbd5e1";
    ctx.beginPath();
    ctx.arc(blockBaseX + 18, trackY - 5, 5, 0, Math.PI * 2);
    ctx.arc(blockBaseX + blockW - 18, trackY - 5, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Block Mass Label
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 12px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(`m = ${massG}g`, blockBaseX + blockW / 2, blockY + blockH / 2 + 4);

  // 3. Force Vectors with Arrows
  const arrowScale = 14;

  // Applied Pull Force (F) -> Green Arrow to Right
  const fLen = pullForce * arrowScale;
  ctx.strokeStyle = "#22c55e";
  ctx.fillStyle = "#22c55e";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(blockBaseX + blockW, blockY + blockH / 2);
  ctx.lineTo(blockBaseX + blockW + fLen, blockY + blockH / 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(blockBaseX + blockW + fLen, blockY + blockH / 2);
  ctx.lineTo(blockBaseX + blockW + fLen - 6, blockY + blockH / 2 - 5);
  ctx.lineTo(blockBaseX + blockW + fLen - 6, blockY + blockH / 2 + 5);
  ctx.closePath();
  ctx.fill();
  ctx.font = "bold 10px sans-serif";
  ctx.fillText(`F = ${pullForce.toFixed(1)}N`, blockBaseX + blockW + fLen / 2, blockY + blockH / 2 - 10);

  // Friction Force (f) -> Red Arrow to Left
  const frLen = Math.min(fLen, frictionForceN * arrowScale);
  ctx.strokeStyle = "#ef4444";
  ctx.fillStyle = "#ef4444";
  ctx.beginPath();
  ctx.moveTo(blockBaseX, trackY - 2);
  ctx.lineTo(blockBaseX - frLen, trackY - 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(blockBaseX - frLen, trackY - 2);
  ctx.lineTo(blockBaseX - frLen + 6, trackY - 7);
  ctx.lineTo(blockBaseX - frLen + 6, trackY + 3);
  ctx.closePath();
  ctx.fill();
  ctx.fillText(`f = ${frictionForceN.toFixed(2)}N`, blockBaseX - frLen / 2, trackY - 12);

  // Surface Label
  ctx.fillStyle = "#94a3b8";
  ctx.font = "bold 11px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(`Track: ${curSurf.name} (μ_k = ${curSurf.mu_k})`, width / 2, trackY + 45);

  ctx.restore();
}
