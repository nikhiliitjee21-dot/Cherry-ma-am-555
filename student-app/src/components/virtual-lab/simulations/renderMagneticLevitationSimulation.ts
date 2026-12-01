/**
 * renderMagneticLevitationSimulation.ts
 * Interactive 2D Magnetic Levitation & Superconductor Meissner Effect Simulation
 * Shows hovering puck, dynamic levitation gap, magnetic flux pinning, and forces.
 */
export function renderMagneticLevitationSimulation(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  params: Record<string, number>,
  simTime: number
) {
  const centerX = width / 2;
  const baseY = height * 0.72;

  // Extract params
  const pKeys = Object.keys(params);
  const strength = params.magnetStrength ?? params.fieldStrength ?? params[pKeys[0]] ?? 60;
  const gapParam = params.levitationGap ?? params.gap ?? params[pKeys[1]] ?? 40;
  const mass = params.payloadMass ?? params.mass ?? params[pKeys[2]] ?? 50;

  ctx.save();

  // 1. Superconductor Base Track (Cold glowing blue / slate slab)
  const trackW = Math.min(width * 0.75, 320);
  const trackH = 34;
  const trackX = centerX - trackW / 2;

  const trackGrad = ctx.createLinearGradient(0, baseY, 0, baseY + trackH);
  trackGrad.addColorStop(0, "#1e293b");
  trackGrad.addColorStop(1, "#0f172a");
  ctx.fillStyle = trackGrad;
  ctx.strokeStyle = "#38bdf8";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(trackX, baseY, trackW, trackH, 6);
  ctx.fill();
  ctx.stroke();

  // Track Label
  ctx.fillStyle = "#94a3b8";
  ctx.font = "bold 10px monospace";
  ctx.textAlign = "center";
  ctx.fillText("YBCO SUPERCONDUCTOR TRACK (77 K)", centerX, baseY + 20);

  // 2. Levitation Gap Calculation with Harmonic Damped Bounce
  const baseGap = 20 + (strength / 100) * 45 - (mass / 100) * 15;
  const bounce = Math.sin(simTime * 3) * 3;
  const currentGap = Math.max(12, baseGap + bounce);
  const puckY = baseY - currentGap - 22;

  // 3. Magnetic Repulsion Flux Lines (Pinning & Curved Field)
  ctx.lineWidth = 1.5;
  const fluxArcs = 6;
  for (let i = 0; i < fluxArcs; i++) {
    const xOffset = (i - (fluxArcs - 1) / 2) * 26;
    const fluxAlpha = 0.2 + (strength / 100) * 0.4;
    ctx.strokeStyle = `rgba(56, 189, 248, ${fluxAlpha})`;

    ctx.beginPath();
    ctx.moveTo(centerX + xOffset * 0.7, puckY + 22);
    ctx.quadraticCurveTo(
      centerX + xOffset * 1.3,
      baseY - currentGap * 0.5,
      centerX + xOffset * 1.1,
      baseY
    );
    ctx.stroke();
  }

  // 4. Floating Magnet Puck (Neodymium N/S block)
  const puckW = 100;
  const puckH = 22;
  const puckX = centerX - puckW / 2;

  // North Pole (Red)
  ctx.fillStyle = "#ef4444";
  ctx.fillRect(puckX, puckY, puckW / 2, puckH);
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 11px sans-serif";
  ctx.fillText("N", puckX + puckW * 0.25, puckY + 15);

  // South Pole (Blue)
  ctx.fillStyle = "#3b82f6";
  ctx.fillRect(puckX + puckW / 2, puckY, puckW / 2, puckH);
  ctx.fillStyle = "#ffffff";
  ctx.fillText("S", puckX + puckW * 0.75, puckY + 15);

  // Puck border
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(puckX, puckY, puckW, puckH);

  // 5. Force Vectors: Upward F_mag, Downward F_gravity
  // Upward Magnetic Repulsion Arrow
  ctx.strokeStyle = "#10b981";
  ctx.fillStyle = "#10b981";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(centerX - 35, puckY);
  ctx.lineTo(centerX - 35, puckY - 30);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(centerX - 39, puckY - 26);
  ctx.lineTo(centerX - 35, puckY - 32);
  ctx.lineTo(centerX - 31, puckY - 26);
  ctx.fill();

  ctx.font = "bold 10px sans-serif";
  ctx.fillText("F_mag", centerX - 35, puckY - 36);

  // Downward Gravity Arrow
  ctx.strokeStyle = "#f59e0b";
  ctx.fillStyle = "#f59e0b";
  ctx.beginPath();
  ctx.moveTo(centerX + 35, puckY + puckH);
  ctx.lineTo(centerX + 35, puckY + puckH + 30);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(centerX + 31, puckY + puckH + 26);
  ctx.lineTo(centerX + 35, puckY + puckH + 32);
  ctx.lineTo(centerX + 39, puckY + puckH + 26);
  ctx.fill();

  ctx.fillText("m·g", centerX + 35, puckY + puckH + 44);

  // 6. Levitation Gap Dimension Indicator
  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 1;
  ctx.setLineDash([2, 2]);
  ctx.beginPath();
  ctx.moveTo(puckX + puckW + 10, puckY + puckH);
  ctx.lineTo(puckX + puckW + 10, baseY);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = "#38bdf8";
  ctx.font = "bold 10px monospace";
  ctx.textAlign = "left";
  ctx.fillText(`Gap: ${currentGap.toFixed(1)} mm`, puckX + puckW + 14, (puckY + puckH + baseY) / 2);

  // 7. Telemetry Box
  ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
  ctx.strokeStyle = "#10b981";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(14, 12, 210, 48, 8);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#10b981";
  ctx.font = "bold 11px monospace";
  ctx.fillText(`F_mag = ${(strength * 0.48).toFixed(1)} N (Equilibrium)`, 22, 28);
  ctx.fillStyle = "#94a3b8";
  ctx.fillText(`Payload = ${mass} g | Stable Meissner`, 22, 45);

  ctx.restore();
}
