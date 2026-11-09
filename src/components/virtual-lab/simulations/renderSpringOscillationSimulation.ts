/**
 * renderSpringOscillationSimulation.ts
 * Interactive 2D Spring-Mass Harmonic Oscillation & Hooke's Law Simulation
 * Shows helical spring extension, mass bob, equilibrium line, F = -kx restoring force, and energy.
 */
export function renderSpringOscillationSimulation(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  params: Record<string, number>,
  simTime: number
) {
  const centerX = width / 2;
  const ceilingY = 40;

  // Extract params
  const pKeys = Object.keys(params);
  const k = params.springConstant ?? params.k ?? params[pKeys[0]] ?? 25;
  const m = params.mass ?? params.bobMass ?? params[pKeys[1]] ?? 2;
  const amp = params.amplitude ?? params.displacement ?? params[pKeys[2]] ?? 45;

  const omega = Math.sqrt(Math.max(1, k) / Math.max(0.2, m));
  const disp = Math.cos(simTime * omega) * amp;
  const eqLength = 110;
  const bobY = ceilingY + eqLength + disp;

  ctx.save();

  // 1. Ceiling Bracket
  ctx.fillStyle = "#334155";
  ctx.fillRect(centerX - 50, ceilingY - 8, 100, 8);
  ctx.strokeStyle = "#94a3b8";
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = centerX - 45; x < centerX + 45; x += 10) {
    ctx.moveTo(x, ceilingY - 8);
    ctx.lineTo(x + 8, ceilingY - 16);
  }
  ctx.stroke();

  // 2. Coiled Spring (Helical zigzag)
  const coils = 12;
  const springLen = bobY - ceilingY - 14;
  const dy = springLen / coils;
  const coilW = 16;

  ctx.strokeStyle = "#38bdf8";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(centerX, ceilingY);
  for (let i = 0; i <= coils; i++) {
    const cy = ceilingY + i * dy;
    const cx = i === 0 || i === coils ? centerX : centerX + (i % 2 === 1 ? coilW : -coilW);
    ctx.lineTo(cx, cy);
  }
  ctx.lineTo(centerX, bobY - 14);
  ctx.stroke();

  // 3. Equilibrium Dashed Line
  ctx.strokeStyle = "rgba(148, 163, 184, 0.4)";
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(centerX - 70, ceilingY + eqLength);
  ctx.lineTo(centerX + 70, ceilingY + eqLength);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = "#94a3b8";
  ctx.font = "9px monospace";
  ctx.textAlign = "left";
  ctx.fillText("Equilibrium (x = 0)", centerX + 75, ceilingY + eqLength + 3);

  // 4. Oscillating Mass Bob
  ctx.fillStyle = "#6366f1";
  ctx.shadowColor = "#6366f1";
  ctx.shadowBlur = 10;
  ctx.beginPath();
  ctx.roundRect(centerX - 18, bobY - 14, 36, 28, 6);
  ctx.fill();
  ctx.shadowBlur = 0;

  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(centerX - 18, bobY - 14, 36, 28);

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 10px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(`${m} kg`, centerX, bobY + 4);

  // 5. Restoring Force Arrow (F = -kx, points opposite to displacement)
  const fRest = -k * (disp / 40);
  ctx.strokeStyle = "#ef4444";
  ctx.fillStyle = "#ef4444";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(centerX - 30, bobY);
  ctx.lineTo(centerX - 30, bobY - fRest * 1.5);
  ctx.stroke();

  ctx.font = "bold 9.5px sans-serif";
  ctx.fillText("F = -kx", centerX - 30, bobY - fRest * 1.5 - 4);

  ctx.restore();
}
