/**
 * renderPulleySystemSimulation.ts
 * High-fidelity 2D Interactive Physics Simulation for Pulley Systems & Mechanical Advantage
 * Features: Block & Tackle (1 to 6 pulleys), Suspended Load, Effort Vector, String Tensions
 * Domain: STEM Mechanics & Machines (< 255 LOC)
 */
export function renderPulleySystemSimulation(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  params: Record<string, number>,
  simTime: number
) {
  const pKeys = Object.keys(params);
  const numPulleys = Math.max(1, Math.min(6, Math.round(params.numPulleys ?? params[pKeys[0]] ?? 4)));
  const loadMass = Math.max(5, params.loadMass ?? params[pKeys[1]] ?? 50); // kg
  const pulleyMass = Math.max(0, params.pulleyMass ?? params[pKeys[2]] ?? 2); // kg
  const friction = Math.max(0, Math.min(0.3, params.frictionCoeff ?? 0.05));

  const g = 9.8;
  const loadForce = loadMass * g;
  const movableBlockWeight = Math.floor(numPulleys / 2) * pulleyMass * g;
  const idealEffort = (loadForce + movableBlockWeight) / numPulleys;
  const realEffort = idealEffort / (1 - friction);
  const velocityRatio = numPulleys;
  const mechanicalAdvantage = loadForce / realEffort;
  const efficiency = Math.min(100, (mechanicalAdvantage / velocityRatio) * 100);

  ctx.save();

  // 1. CEILING / SUPPORT BEAM
  const ceilingY = 28;
  const centerX = width * 0.46;
  const beamW = 180;
  ctx.fillStyle = "#334155";
  ctx.fillRect(centerX - beamW / 2, ceilingY - 10, beamW, 10);
  ctx.strokeStyle = "#64748b";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(centerX - beamW / 2, ceilingY - 10, beamW, 10);

  ctx.strokeStyle = "#475569";
  ctx.lineWidth = 1;
  for (let x = centerX - beamW / 2 + 5; x < centerX + beamW / 2; x += 12) {
    ctx.beginPath();
    ctx.moveTo(x, ceilingY - 10);
    ctx.lineTo(x - 8, ceilingY - 18);
    ctx.stroke();
  }

  // 2. FIXED UPPER PULLEY BLOCK
  const fixedBlockY = ceilingY + 12;
  const numFixed = Math.ceil(numPulleys / 2);
  const numMovable = Math.floor(numPulleys / 2);
  const pulleyRadius = 14;

  ctx.strokeStyle = "#94a3b8";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(centerX, ceilingY);
  ctx.lineTo(centerX, fixedBlockY + 10);
  ctx.stroke();

  const fixedSpacing = 28;
  const fixedStartX = centerX - ((numFixed - 1) * fixedSpacing) / 2;
  const fixedCenters: { x: number; y: number }[] = [];

  for (let i = 0; i < numFixed; i++) {
    const px = fixedStartX + i * fixedSpacing;
    const py = fixedBlockY + 18;
    fixedCenters.push({ x: px, y: py });

    ctx.fillStyle = "#1e293b";
    ctx.beginPath();
    ctx.arc(px, py, pulleyRadius, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#796aef";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.fillStyle = "#fcd34d";
    ctx.beginPath();
    ctx.arc(px, py, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.strokeStyle = "#475569";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(fixedStartX - 6, fixedBlockY + 18);
  ctx.lineTo(fixedStartX + (numFixed - 1) * fixedSpacing + 6, fixedBlockY + 18);
  ctx.stroke();

  // 3. MOVABLE LOWER PULLEY BLOCK & SUSPENDED LOAD
  const liftCycle = (Math.sin(simTime * 1.5) + 1) * 0.5;
  const baseMovableY = height * 0.48;
  const movableBlockY = baseMovableY - liftCycle * 28;
  const movableCenters: { x: number; y: number }[] = [];

  if (numMovable > 0) {
    const movableSpacing = 26;
    const movableStartX = centerX - ((numMovable - 1) * movableSpacing) / 2;
    for (let i = 0; i < numMovable; i++) {
      const px = movableStartX + i * movableSpacing;
      const py = movableBlockY;
      movableCenters.push({ x: px, y: py });

      ctx.fillStyle = "#0f172a";
      ctx.beginPath();
      ctx.arc(px, py, pulleyRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.fillStyle = "#34d399";
      ctx.beginPath();
      ctx.arc(px, py, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = "#64748b";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(movableStartX - 6, movableBlockY);
    ctx.lineTo(movableStartX + (numMovable - 1) * movableSpacing + 6, movableBlockY);
    ctx.stroke();
  }

  // 4. SUSPENDED LOAD BOX (m_L)
  const hookY = (numMovable > 0 ? movableBlockY : fixedBlockY + 18) + 16;
  const loadBoxW = 76;
  const loadBoxH = 44;
  const loadBoxX = centerX - loadBoxW / 2;
  const loadBoxY = hookY + 12;

  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(centerX, hookY - 4);
  ctx.lineTo(centerX, loadBoxY);
  ctx.stroke();

  const loadGrad = ctx.createLinearGradient(loadBoxX, loadBoxY, loadBoxX, loadBoxY + loadBoxH);
  loadGrad.addColorStop(0, "#d97706");
  loadGrad.addColorStop(1, "#92400e");
  ctx.fillStyle = loadGrad;
  ctx.beginPath();
  ctx.roundRect(loadBoxX, loadBoxY, loadBoxW, loadBoxH, 6);
  ctx.fill();
  ctx.strokeStyle = "#fcd34d";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 11px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(`LOAD (${loadMass} kg)`, centerX, loadBoxY + 18);
  ctx.fillStyle = "#fef08a";
  ctx.font = "9px monospace";
  ctx.fillText(`L = ${loadForce.toFixed(0)} N`, centerX, loadBoxY + 32);

  // Load Downward Force Arrow W = mg
  ctx.strokeStyle = "#fb7185";
  ctx.fillStyle = "#fb7185";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(centerX, loadBoxY + loadBoxH);
  ctx.lineTo(centerX, loadBoxY + loadBoxH + 22);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(centerX, loadBoxY + loadBoxH + 22);
  ctx.lineTo(centerX - 4, loadBoxY + loadBoxH + 16);
  ctx.lineTo(centerX + 4, loadBoxY + loadBoxH + 16);
  ctx.closePath();
  ctx.fill();

  // 5. CONTINUOUS TENSION ROPE
  ctx.strokeStyle = "#f8fafc";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  for (let i = 0; i < fixedCenters.length; i++) {
    const fc = fixedCenters[i];
    const mc = movableCenters[i % movableCenters.length];
    if (i === 0 && movableCenters.length === 0) {
      ctx.moveTo(fc.x - pulleyRadius, loadBoxY);
      ctx.lineTo(fc.x - pulleyRadius, fc.y);
      ctx.arc(fc.x, fc.y, pulleyRadius, Math.PI, 0, false);
    } else if (mc) {
      ctx.moveTo(fc.x - pulleyRadius, fc.y);
      ctx.lineTo(mc.x - pulleyRadius, mc.y);
      ctx.arc(mc.x, mc.y, pulleyRadius, Math.PI, 0, true);
      ctx.lineTo(fc.x + pulleyRadius, fc.y);
      ctx.arc(fc.x, fc.y, pulleyRadius, 0, Math.PI, true);
    }
  }
  ctx.stroke();

  // Tension Vector Ticks (T = L / n)
  ctx.fillStyle = "#34d399";
  ctx.font = "bold 8.5px monospace";
  for (let s = 0; s < numPulleys; s++) {
    const sx = fixedStartX - 10 + s * (fixedSpacing * 0.85);
    const sy = (fixedBlockY + 18 + movableBlockY) / 2;
    ctx.fillText("▲ T", sx, sy);
  }

  // 6. EFFORT ROPE & DOWNWARD PULLING FORCE
  const lastFixed = fixedCenters[fixedCenters.length - 1];
  const effortRopeX = lastFixed.x + pulleyRadius + 18;
  const effortPullY = fixedBlockY + 40 + liftCycle * (velocityRatio * 18);

  ctx.strokeStyle = "#f8fafc";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(lastFixed.x + pulleyRadius, lastFixed.y);
  ctx.lineTo(effortRopeX, lastFixed.y + 12);
  ctx.lineTo(effortRopeX, effortPullY);
  ctx.stroke();

  ctx.strokeStyle = "#38bdf8";
  ctx.fillStyle = "#38bdf8";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(effortRopeX, effortPullY);
  ctx.lineTo(effortRopeX, effortPullY + 28);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(effortRopeX, effortPullY + 28);
  ctx.lineTo(effortRopeX - 5, effortPullY + 20);
  ctx.lineTo(effortRopeX + 5, effortPullY + 20);
  ctx.closePath();
  ctx.fill();

  ctx.font = "bold 9px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(`EFFORT E`, effortRopeX, effortPullY + 40);
  ctx.fillStyle = "#7dd3fc";
  ctx.fillText(`${realEffort.toFixed(1)} N`, effortRopeX, effortPullY + 52);

  // 7. LIVE HUD METRICS (MA, VR, Efficiency)
  const hudX = 14;
  const hudY = height - 72;
  const hudW = width - 28;

  ctx.fillStyle = "rgba(15, 23, 42, 0.92)";
  ctx.beginPath();
  ctx.roundRect(hudX, hudY, hudW, 62, 8);
  ctx.fill();
  ctx.strokeStyle = "rgba(121, 106, 239, 0.4)";
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.fillStyle = "#38bdf8";
  ctx.font = "bold 10px sans-serif";
  ctx.fillText("MECHANICAL ADVANTAGE & VELOCITY RATIO", hudX + 10, hudY + 16);
  ctx.fillStyle = "#f8fafc";
  ctx.font = "10px monospace";
  ctx.fillText(`VR = n = ${velocityRatio} | Load L = ${loadForce.toFixed(0)} N | Effort E = ${realEffort.toFixed(1)} N`, hudX + 10, hudY + 31);
  ctx.fillStyle = "#34d399";
  ctx.fillText(`MA = L/E = ${mechanicalAdvantage.toFixed(2)}  (Force Multiplier: ${mechanicalAdvantage.toFixed(1)}×)`, hudX + 10, hudY + 45);

  ctx.textAlign = "right";
  ctx.fillStyle = efficiency >= 80 ? "#34d399" : "#fcd34d";
  ctx.font = "bold 11px monospace";
  ctx.fillText(`η = ${efficiency.toFixed(1)}%`, hudX + hudW - 10, hudY + 20);
  ctx.fillStyle = "#94a3b8";
  ctx.font = "9px sans-serif";
  ctx.fillText(friction > 0 ? `Axle Friction: μ=${friction}` : "Ideal System", hudX + hudW - 10, hudY + 36);

  ctx.restore();
}
