/**
 * renderElectricDipoleSimulation.ts
 * Interactive 2D Electric Dipole Simulation
 * Shows field lines, potential contours, and dipole moment vector p = q * 2a.
 */
export function renderElectricDipoleSimulation(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  params: Record<string, number>,
  simTime: number
) {
  const centerX = width / 2;
  const centerY = height * 0.52;

  // Extract params
  const pKeys = Object.keys(params);
  const qVal = params.charge ?? params.chargeMagnitude ?? params[pKeys[0]] ?? 5;
  const sep = params.separation ?? params.distance ?? params[pKeys[1]] ?? 60;
  const extField = params.electricField ?? params.externalField ?? params[pKeys[2]] ?? 20;

  ctx.save();

  // 1. Draw External Uniform Electric Field Arrows (horizontal)
  ctx.strokeStyle = "rgba(56, 189, 248, 0.22)";
  ctx.fillStyle = "rgba(56, 189, 248, 0.22)";
  ctx.lineWidth = 1;
  const arrowSpacing = 40;
  for (let y = 30; y < height - 20; y += arrowSpacing) {
    ctx.beginPath();
    ctx.moveTo(20, y);
    ctx.lineTo(width - 20, y);
    ctx.stroke();

    // Arrowhead
    ctx.beginPath();
    ctx.moveTo(width - 26, y - 4);
    ctx.lineTo(width - 20, y);
    ctx.lineTo(width - 26, y + 4);
    ctx.fill();
  }

  // Dipole coordinates
  const halfSep = Math.min(sep * 0.7, width * 0.28);
  const tiltAngle = Math.sin(simTime * 1.5) * 0.25; // Gentle oscillation in external field
  const q1X = centerX - Math.cos(tiltAngle) * halfSep;
  const q1Y = centerY - Math.sin(tiltAngle) * halfSep;
  const q2X = centerX + Math.cos(tiltAngle) * halfSep;
  const q2Y = centerY + Math.sin(tiltAngle) * halfSep;

  // 2. Dipole Connecting Rod
  ctx.strokeStyle = "rgba(226, 232, 240, 0.5)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(q1X, q1Y);
  ctx.lineTo(q2X, q2Y);
  ctx.stroke();

  // 3. Electric Field Lines between +q and -q
  ctx.lineWidth = 1.4;
  const lineCount = 7;
  for (let i = 1; i <= lineCount; i++) {
    const bend = (i - (lineCount + 1) / 2) * 22;
    ctx.strokeStyle = "rgba(244, 63, 94, 0.4)";
    ctx.beginPath();
    ctx.moveTo(q2X, q2Y);
    const midX = centerX + Math.sin(tiltAngle) * bend;
    const midY = centerY - Math.cos(tiltAngle) * bend;
    ctx.quadraticCurveTo(midX, midY, q1X, q1Y);
    ctx.stroke();
  }

  // 4. Negative Charge (-q, Blue)
  ctx.fillStyle = "#38bdf8";
  ctx.shadowColor = "#38bdf8";
  ctx.shadowBlur = 12;
  ctx.beginPath();
  ctx.arc(q1X, q1Y, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 13px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("-q", q1X, q1Y);

  // 5. Positive Charge (+q, Red)
  ctx.fillStyle = "#f43f5e";
  ctx.shadowColor = "#f43f5e";
  ctx.shadowBlur = 12;
  ctx.beginPath();
  ctx.arc(q2X, q2Y, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 13px sans-serif";
  ctx.fillText("+q", q2X, q2Y);

  // 6. Dipole Moment Vector (p = q * 2a, directed from -q to +q)
  ctx.strokeStyle = "#f59e0b";
  ctx.fillStyle = "#f59e0b";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(q1X, q1Y - 18);
  ctx.lineTo(q2X, q2Y - 18);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(q2X - 6, q2Y - 22);
  ctx.lineTo(q2X, q2Y - 18);
  ctx.lineTo(q2X - 6, q2Y - 14);
  ctx.fill();

  ctx.font = "bold 11px sans-serif";
  ctx.fillText("Dipole Vector p = q·2a", centerX, centerY - 28);

  // 7. Live HUD Card
  const pVal = ((qVal * sep) / 10).toFixed(1);
  const torqueVal = ((Number(pVal) * extField * Math.sin(tiltAngle)) / 10).toFixed(2);
  ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
  ctx.strokeStyle = "#38bdf8";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(14, 12, 230, 48, 8);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.fillStyle = "#38bdf8";
  ctx.font = "bold 11px monospace";
  ctx.fillText(`p = ${pVal} × 10⁻³⁰ C·m`, 22, 28);
  ctx.fillStyle = "#f59e0b";
  ctx.fillText(`Torque τ = ${torqueVal} N·m`, 22, 45);

  ctx.restore();
}
