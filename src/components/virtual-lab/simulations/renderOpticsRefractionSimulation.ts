export function renderOpticsRefractionSimulation(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  params: Record<string, number>,
  simTime: number
) {
  ctx.save();
  const incAngleDeg = params.incidentAngle ?? 45;
  const n1 = params.indexN1 ?? 1.5;
  const n2 = params.indexN2 ?? 1.0;

  const boundaryY = height * 0.52;
  const centerX = width * 0.5;

  // Medium 1 (Upper) & Medium 2 (Lower) backgrounds
  ctx.fillStyle = n1 > 1.2 ? "rgba(14, 165, 233, 0.12)" : "rgba(15, 23, 42, 0.2)";
  ctx.fillRect(0, 0, width, boundaryY);

  ctx.fillStyle = n2 > 1.2 ? "rgba(14, 165, 233, 0.18)" : "rgba(15, 23, 42, 0.05)";
  ctx.fillRect(0, boundaryY, width, height - boundaryY);

  // Interface boundary line
  ctx.strokeStyle = "#38bdf8";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, boundaryY);
  ctx.lineTo(width, boundaryY);
  ctx.stroke();

  // Normal dashed line
  ctx.strokeStyle = "rgba(148, 163, 184, 0.5)";
  ctx.lineWidth = 1.5;
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(centerX, 20);
  ctx.lineTo(centerX, height - 20);
  ctx.stroke();
  ctx.setLineDash([]);

  // Labels for media
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 11px sans-serif";
  ctx.fillText(`Medium 1 (n₁ = ${n1.toFixed(2)})`, 20, boundaryY - 14);
  ctx.fillText(`Medium 2 (n₂ = ${n2.toFixed(2)})`, 20, boundaryY + 24);

  // Snell calculations
  const incRad = (incAngleDeg * Math.PI) / 180;
  const sinR = (n1 / n2) * Math.sin(incRad);
  const isTIR = sinR > 1.0;
  const critAngleDeg = n1 > n2 ? (Math.asin(n2 / n1) * 180) / Math.PI : null;

  // Incident ray from top-left hitting center
  const rayLen = Math.min(width, height) * 0.4;
  const inX = centerX - Math.sin(incRad) * rayLen;
  const inY = boundaryY - Math.cos(incRad) * rayLen;

  ctx.strokeStyle = "#eab308";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(inX, inY);
  ctx.lineTo(centerX, boundaryY);
  ctx.stroke();

  // Reflected ray (always present, 100% if TIR)
  const refX = centerX + Math.sin(incRad) * rayLen;
  const refY = boundaryY - Math.cos(incRad) * rayLen;
  ctx.strokeStyle = isTIR ? "#eab308" : "rgba(234, 179, 8, 0.35)";
  ctx.lineWidth = isTIR ? 3 : 1.5;
  ctx.beginPath();
  ctx.moveTo(centerX, boundaryY);
  ctx.lineTo(refX, refY);
  ctx.stroke();

  // Refracted ray (only if not TIR)
  if (!isTIR) {
    const refrRad = Math.asin(sinR);
    const refrDeg = (refrRad * 180) / Math.PI;
    const refrX = centerX + Math.sin(refrRad) * rayLen;
    const refrY = boundaryY + Math.cos(refrRad) * rayLen;

    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(centerX, boundaryY);
    ctx.lineTo(refrX, refrY);
    ctx.stroke();

    // Refraction angle arc
    ctx.strokeStyle = "rgba(56, 189, 248, 0.7)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(centerX, boundaryY, 32, Math.PI / 2 - refrRad, Math.PI / 2);
    ctx.stroke();
    ctx.fillStyle = "#38bdf8";
    ctx.font = "10px monospace";
    ctx.fillText(`θ₂ = ${refrDeg.toFixed(1)}°`, centerX + 36, boundaryY + 28);
  }

  // Incident angle arc
  ctx.strokeStyle = "rgba(234, 179, 8, 0.8)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(centerX, boundaryY, 30, -Math.PI / 2, -Math.PI / 2 + incRad);
  ctx.stroke();
  ctx.fillStyle = "#eab308";
  ctx.font = "10px monospace";
  ctx.fillText(`θ₁ = ${incAngleDeg}°`, centerX - 45, boundaryY - 24);

  // HUD Card
  ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
  ctx.strokeStyle = isTIR ? "#f43f5e" : "#38bdf8";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(14, 14, Math.min(width - 28, 320), 74, 8);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 13px sans-serif";
  ctx.fillText(isTIR ? "Total Internal Reflection (TIR)" : "Snell's Law of Refraction", 24, 34);

  ctx.fillStyle = isTIR ? "#f43f5e" : "#38bdf8";
  ctx.font = "bold 11px monospace";
  if (isTIR) {
    ctx.fillText(`θ₁ (${incAngleDeg}°) > θ_c (${critAngleDeg?.toFixed(1)}°) → 100% Reflection`, 24, 52);
  } else {
    const refrDeg = (Math.asin(sinR) * 180) / Math.PI;
    ctx.fillText(`n₁ sin θ₁ = n₂ sin θ₂ → θ₂ = ${refrDeg.toFixed(1)}°`, 24, 52);
  }

  ctx.fillStyle = "#94a3b8";
  ctx.font = "10px sans-serif";
  ctx.fillText(`n₁ = ${n1.toFixed(2)} | n₂ = ${n2.toFixed(2)} | Critical θ_c = ${critAngleDeg ? `${critAngleDeg.toFixed(1)}°` : "None"}`, 24, 68);

  ctx.restore();
}
