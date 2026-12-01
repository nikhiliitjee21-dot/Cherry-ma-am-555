export function renderFaradayInductionSimulation(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  params: Record<string, number>,
  simTime: number
) {
  const basePos = params.magnetPos ?? -60;
  const turns = Math.max(1, Math.min(4, Math.round(params.coilTurns ?? 3)));
  const speed = params.magnetSpeed ?? 2;
  const polarity = params.magnetPolarity === -1 ? -1 : 1; // 1 = North leading, -1 = South leading

  // Dynamic oscillation if speed > 0
  const oscFreq = speed * 1.8;
  const oscAmp = speed > 0 ? 35 : 0;
  const oscX = oscAmp > 0 ? Math.sin(simTime * oscFreq) * oscAmp : 0;
  const currentX = basePos + oscX; // magnet center X in mm (-100 to +100)
  const currentVel = oscAmp > 0 ? Math.cos(simTime * oscFreq) * oscAmp * oscFreq * 0.1 : 0;

  // Magnetic flux model through coil at x=0:
  // Flux peaks when magnet enters coil center x=0
  const dCoil = 40; // characteristic spatial scale in mm
  const normX = currentX / dCoil;
  const flux = (1.0 / Math.pow(1 + normX * normX, 1.5)) * polarity;
  // dFlux/dt derivative
  const dFlux_dt = (-3.0 * normX / Math.pow(1 + normX * normX, 2.5)) * (currentVel / dCoil) * polarity;
  // Induced EMF by Faraday-Lenz law: EMF = -N * dFlux/dt
  const inducedEMF = -turns * dFlux_dt * 12.0; // scaled Volts
  const bulbPower = Math.min(1.0, (inducedEMF * inducedEMF) * 0.08);

  ctx.save();

  const centerX = width * 0.5;
  const centerY = height * 0.48;
  const scaleMm = Math.min(width, height) / 230; // pixels per mm

  // 1. Solenoid Coil Body (Helical Copper Loops)
  const coilWidth = 60 * scaleMm;
  const coilHeight = 70 * scaleMm;
  const coilX = centerX - coilWidth / 2;
  const coilY = centerY - coilHeight / 2;

  // Coil core back shadow
  ctx.fillStyle = "rgba(30, 41, 59, 0.6)";
  ctx.fillRect(coilX - 4, coilY + 6, coilWidth + 8, coilHeight - 12);

  // Magnetic Field Lines (Looping vector lines around magnet)
  const magPx = centerX + currentX * scaleMm;
  const magPy = centerY;
  ctx.strokeStyle = "rgba(56, 189, 248, 0.22)";
  ctx.lineWidth = 1.2;
  for (let r = 24; r <= 80; r += 16) {
    ctx.beginPath();
    ctx.ellipse(magPx, magPy, (r * 1.5) * scaleMm, (r * 0.8) * scaleMm, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  // 2. Bar Magnet (Cylindrical with North and South Poles)
  const magW = 70 * scaleMm;
  const magH = 28 * scaleMm;
  const northOnRight = polarity === 1;

  // South Pole Rect
  ctx.fillStyle = northOnRight ? "#2563eb" : "#dc2626";
  ctx.fillRect(magPx - magW / 2, magPy - magH / 2, magW / 2, magH);
  // North Pole Rect
  ctx.fillStyle = northOnRight ? "#dc2626" : "#2563eb";
  ctx.fillRect(magPx, magPy - magH / 2, magW / 2, magH);

  // Magnet Border & Metallic Sheen
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(magPx - magW / 2, magPy - magH / 2, magW, magH);

  // Magnet Pole Labels
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 13px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  if (northOnRight) {
    ctx.fillText("S", magPx - magW / 4, magPy);
    ctx.fillText("N", magPx + magW / 4, magPy);
  } else {
    ctx.fillText("N", magPx - magW / 4, magPy);
    ctx.fillText("S", magPx + magW / 4, magPy);
  }

  // Magnet Motion Velocity Arrow
  if (Math.abs(currentVel) > 0.5) {
    const arrowDir = currentVel > 0 ? 1 : -1;
    const arrowLen = Math.min(30, Math.abs(currentVel) * 5);
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(magPx, magPy - magH / 2 - 12);
    ctx.lineTo(magPx + arrowDir * arrowLen, magPy - magH / 2 - 12);
    ctx.lineTo(magPx + arrowDir * (arrowLen - 6), magPy - magH / 2 - 16);
    ctx.moveTo(magPx + arrowDir * arrowLen, magPy - magH / 2 - 12);
    ctx.lineTo(magPx + arrowDir * (arrowLen - 6), magPy - magH / 2 - 8);
    ctx.stroke();

    ctx.fillStyle = "#facc15";
    ctx.font = "bold 9px sans-serif";
    ctx.fillText(`v = ${currentVel.toFixed(1)} m/s`, magPx, magPy - magH / 2 - 22);
  }

  // 3. Solenoid Copper Turns (Front Loops layered over magnet)
  const loopSpacing = coilWidth / (turns + 1);
  for (let i = 1; i <= turns; i++) {
    const lx = coilX + i * loopSpacing;

    // Copper turn loop
    ctx.strokeStyle = "#f97316";
    ctx.lineWidth = 5 * scaleMm;
    ctx.beginPath();
    ctx.ellipse(lx, centerY, 5 * scaleMm, coilHeight / 2, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Metallic Copper highlight
    ctx.strokeStyle = "#fdba74";
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  // 4. Electrical Circuit Connecting Solenoid to Galvanometer & Bulb
  const wireTopY = centerY - coilHeight / 2 - 25;
  const wireBotY = centerY + coilHeight / 2 + 35;
  const meterX = centerX - 60;
  const bulbX = centerX + 60;

  // Circuit Wires
  ctx.strokeStyle = "#64748b";
  ctx.lineWidth = 2;
  // Top circuit wire
  ctx.beginPath();
  ctx.moveTo(coilX, centerY - coilHeight / 2 + 5);
  ctx.lineTo(coilX - 15, wireTopY);
  ctx.lineTo(bulbX, wireTopY);
  ctx.lineTo(bulbX, wireBotY - 45);
  ctx.stroke();

  // Bottom circuit wire
  ctx.beginPath();
  ctx.moveTo(coilX + coilWidth, centerY + coilHeight / 2 - 5);
  ctx.lineTo(coilX + coilWidth + 15, wireBotY);
  ctx.lineTo(bulbX, wireBotY);
  ctx.stroke();

  // Branch to galvanometer
  ctx.beginPath();
  ctx.moveTo(meterX, wireTopY);
  ctx.lineTo(meterX, wireBotY - 50);
  ctx.moveTo(meterX, wireBotY);
  ctx.lineTo(meterX, wireBotY - 10);
  ctx.stroke();

  // Animated Current Flow Dots (if EMF active)
  if (Math.abs(inducedEMF) > 0.1) {
    const electronSpeed = inducedEMF * 2.0;
    const dotPhase = (simTime * electronSpeed) % 1.0;
    ctx.fillStyle = "#38bdf8";
    for (let d = 0; d < 6; d++) {
      const frac = ((d / 6) + dotPhase + 1.0) % 1.0;
      const wirePx = coilX - 15 + frac * (bulbX - coilX + 15);
      ctx.beginPath();
      ctx.arc(wirePx, wireTopY, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 5. Center-Zero Sensitive Galvanometer
  const meterY = wireBotY - 30;
  const meterR = 26;
  ctx.fillStyle = "#0f172a";
  ctx.strokeStyle = "#38bdf8";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(meterX, meterY, meterR, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Dial scale ticks (-G, 0, +G)
  ctx.fillStyle = "#94a3b8";
  ctx.font = "8px monospace";
  ctx.fillText("0", meterX, meterY - meterR + 8);
  ctx.fillText("-", meterX - 14, meterY - meterR + 12);
  ctx.fillText("+", meterX + 14, meterY - meterR + 12);
  ctx.fillText("G", meterX, meterY + 12);

  // Needle Deflection
  const maxDeflectAngle = Math.PI / 4; // 45 deg
  const needleAngle = Math.max(-maxDeflectAngle, Math.min(maxDeflectAngle, inducedEMF * 0.4));
  ctx.save();
  ctx.translate(meterX, meterY);
  ctx.rotate(needleAngle);
  ctx.strokeStyle = "#f43f5e";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 4);
  ctx.lineTo(0, -meterR + 4);
  ctx.stroke();
  // Pivot dot
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(0, 0, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 6. Miniature Incandescent Bulb
  const bulbY = wireBotY - 22;
  // Bulb Glow Aura
  if (bulbPower > 0.05) {
    const bulbGlow = ctx.createRadialGradient(bulbX, bulbY, 2, bulbX, bulbY, 26 * bulbPower + 8);
    bulbGlow.addColorStop(0, "rgba(254, 240, 138, 0.9)");
    bulbGlow.addColorStop(0.5, "rgba(250, 204, 21, 0.45)");
    bulbGlow.addColorStop(1, "rgba(250, 204, 21, 0)");
    ctx.fillStyle = bulbGlow;
    ctx.beginPath();
    ctx.arc(bulbX, bulbY, 26 * bulbPower + 8, 0, Math.PI * 2);
    ctx.fill();
  }

  // Glass Bulb Outline
  ctx.fillStyle = bulbPower > 0.1 ? "#fef08a" : "rgba(255, 255, 255, 0.15)";
  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(bulbX, bulbY, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Filament
  ctx.strokeStyle = bulbPower > 0.1 ? "#f59e0b" : "#64748b";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(bulbX - 4, bulbY + 5);
  ctx.lineTo(bulbX, bulbY - 3);
  ctx.lineTo(bulbX + 4, bulbY + 5);
  ctx.stroke();

  // 7. Top Header HUD Card
  ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
  ctx.strokeStyle = "#ef4444";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(14, 14, Math.min(width - 28, 300), 72, 8);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 13px sans-serif";
  ctx.fillText("Faraday's Law: ℰ = -N (dΦ_B / dt)", 24, 34);

  const emfSign = inducedEMF >= 0 ? "+" : "";
  ctx.fillStyle = Math.abs(inducedEMF) > 0.05 ? "#34d399" : "#94a3b8";
  ctx.font = "bold 11px monospace";
  ctx.fillText(`Induced EMF: ${emfSign}${inducedEMF.toFixed(2)} V | Turns N = ${turns}`, 24, 52);

  ctx.fillStyle = "#cbd5e1";
  ctx.font = "10px sans-serif";
  const lenzTag = Math.abs(inducedEMF) < 0.05 ? "Equilibrium (dΦ/dt = 0)" : inducedEMF > 0 ? "Lenz: Opposing flux decrease" : "Lenz: Opposing flux increase";
  ctx.fillText(`Flux Φ_B = ${flux.toFixed(3)} Wb | ${lenzTag}`, 24, 68);

  ctx.restore();
}
