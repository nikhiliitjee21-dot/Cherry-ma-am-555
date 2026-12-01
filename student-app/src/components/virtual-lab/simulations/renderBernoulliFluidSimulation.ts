export function renderBernoulliFluidSimulation(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  params: Record<string, number>,
  simTime: number
) {
  ctx.save();
  const v1 = params.inletVelocity ?? 3;
  const constriction = (params.throatConstriction ?? 50) / 100;
  const rho = params.fluidDensity ?? 1000;
  const p1 = params.inletPressure ?? 160;

  const pipeY = height * 0.58;
  const pipeLen = width - 40;
  const startX = 20;
  const endX = width - 20;
  const throatX = width * 0.5;
  const h1 = Math.min(80, height * 0.22);
  const h2 = Math.max(24, h1 * constriction);

  const v2 = v1 * (h1 / h2);
  const deltaP = (0.5 * rho * (v2 * v2 - v1 * v1)) / 1000;
  const p2 = Math.max(5, p1 - deltaP);

  // Venturi tube
  ctx.strokeStyle = "#38bdf8";
  ctx.lineWidth = 2.5;
  ctx.fillStyle = "rgba(14, 165, 233, 0.08)";

  ctx.beginPath();
  ctx.moveTo(startX, pipeY - h1 / 2);
  ctx.lineTo(throatX - 70, pipeY - h1 / 2);
  ctx.bezierCurveTo(throatX - 30, pipeY - h1 / 2, throatX - 30, pipeY - h2 / 2, throatX, pipeY - h2 / 2);
  ctx.bezierCurveTo(throatX + 30, pipeY - h2 / 2, throatX + 30, pipeY - h1 / 2, throatX + 70, pipeY - h1 / 2);
  ctx.lineTo(endX, pipeY - h1 / 2);

  ctx.lineTo(endX, pipeY + h1 / 2);
  ctx.lineTo(throatX + 70, pipeY + h1 / 2);
  ctx.bezierCurveTo(throatX + 30, pipeY + h1 / 2, throatX + 30, pipeY + h2 / 2, throatX, pipeY + h2 / 2);
  ctx.bezierCurveTo(throatX - 30, pipeY + h2 / 2, throatX - 30, pipeY + h1 / 2, throatX - 70, pipeY + h1 / 2);
  ctx.lineTo(startX, pipeY + h1 / 2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Streamlines
  for (let s = 0; s < 5; s++) {
    const norm = s / 4 - 0.5;
    ctx.strokeStyle = "rgba(56, 189, 248, 0.35)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(startX, pipeY + norm * h1 * 0.7);
    ctx.lineTo(throatX - 70, pipeY + norm * h1 * 0.7);
    ctx.bezierCurveTo(throatX - 30, pipeY + norm * h1 * 0.7, throatX - 30, pipeY + norm * h2 * 0.7, throatX, pipeY + norm * h2 * 0.7);
    ctx.bezierCurveTo(throatX + 30, pipeY + norm * h2 * 0.7, throatX + 30, pipeY + norm * h1 * 0.7, throatX + 70, pipeY + norm * h1 * 0.7);
    ctx.lineTo(endX, pipeY + norm * h1 * 0.7);
    ctx.stroke();
  }

  // Fluid particles
  for (let p = 0; p < 24; p++) {
    const rawPos = (simTime * (v1 * 40) + p * 45) % pipeLen;
    const px = startX + rawPos;
    let localH = h1;
    let localV = v1;

    if (px >= throatX - 70 && px <= throatX + 70) {
      const t = Math.abs(px - throatX) / 70;
      localH = h2 + (h1 - h2) * (t * t);
      localV = v1 + (v2 - v1) * (1 - t);
    }

    const norm = Math.sin(p * 3.7) * 0.35;
    const py = pipeY + norm * localH;

    ctx.fillStyle = localV > v1 * 1.3 ? "#f43f5e" : "#38bdf8";
    ctx.beginPath();
    ctx.arc(px, py, localV > v1 * 1.3 ? 3.5 : 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Vertical Manometer Tubes
  const drawManometer = (x: number, topPipeY: number, liquidHeight: number, label: string, pKpa: number) => {
    const tubeW = 18;
    const tubeTopY = pipeY - h1 / 2 - 75;
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 1.5;
    ctx.fillStyle = "rgba(15, 23, 42, 0.4)";
    ctx.strokeRect(x - tubeW / 2, tubeTopY, tubeW, topPipeY - tubeTopY);
    ctx.fillStyle = "rgba(56, 189, 248, 0.65)";
    ctx.fillRect(x - tubeW / 2 + 1, topPipeY - liquidHeight, tubeW - 2, liquidHeight);

    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x - tubeW / 2 + 1, topPipeY - liquidHeight);
    ctx.lineTo(x + tubeW / 2 - 1, topPipeY - liquidHeight);
    ctx.stroke();

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 10px monospace";
    ctx.textAlign = "center";
    ctx.fillText(`${pKpa.toFixed(0)} kPa`, x, tubeTopY - 6);
    ctx.fillStyle = "#94a3b8";
    ctx.fillText(label, x, tubeTopY + 16);
  };

  const hCol1 = 65;
  const hCol2 = Math.max(12, 65 - deltaP * 0.6);
  drawManometer(width * 0.25, pipeY - h1 / 2, hCol1, "P₁", p1);
  drawManometer(throatX, pipeY - h2 / 2, hCol2, "P₂", p2);
  drawManometer(width * 0.75, pipeY - h1 / 2, hCol1 * 0.95, "P₃", p1 * 0.98);

  // HUD Card
  ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
  ctx.strokeStyle = "#38bdf8";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(14, 14, Math.min(width - 28, 320), 74, 8);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 13px sans-serif";
  ctx.fillText("Bernoulli's Principle: Venturi Effect", 24, 34);

  ctx.fillStyle = "#38bdf8";
  ctx.font = "bold 11px monospace";
  ctx.fillText(`Throat: v₂ = ${v2.toFixed(2)} m/s (High)  |  P₂ = ${p2.toFixed(1)} kPa (Low)`, 24, 52);

  ctx.fillStyle = "#94a3b8";
  ctx.font = "10px sans-serif";
  ctx.fillText(`Inlet: v₁ = ${v1.toFixed(1)} m/s | Area Ratio = ${(constriction * 100).toFixed(0)}% | ΔP = ${deltaP.toFixed(1)} kPa`, 24, 68);

  ctx.restore();
}
