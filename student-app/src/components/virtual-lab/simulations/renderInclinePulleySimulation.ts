/**
 * renderInclinePulleySimulation.ts
 * High-fidelity 2D Interactive Physics Simulation: Atwood's Machine & Incline Plane with Friction.
 * Features: Dynamic Angle Incline, Pulleys, Blocks m1 & m2, FBD Force Vectors, Real-Time Physics HUD.
 * Strict < 280 LOC.
 */
import { computeInclinePulleyPhysics } from "./physicsEngines/inclinePulleyPhysics";
import { drawBlockFBD, drawHangingFBD } from "./physicsEngines/drawFBDVectors";

export function renderInclinePulleySimulation(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  params: Record<string, number>,
  simTime: number
) {
  // Extract parameters with safe defaults matching textbook & screenshot values
  const thetaDeg = Math.max(10, Math.min(75, params.inclineAngle ?? params.theta ?? 35.3));
  const m2 = Math.max(0.5, Math.min(50, params.m2Mass ?? params.m2 ?? 10)); // kg on incline
  const m1 = Math.max(0.5, Math.min(50, params.m1Mass ?? params.m1 ?? 6.3)); // kg hanging
  const mu = Math.max(0, Math.min(1.2, params.frictionCoeff ?? params.mu ?? 0.28)); // friction
  const showFBD = params.showFBD !== undefined ? params.showFBD > 0.5 : true;
  const showValues = params.showValues !== undefined ? params.showValues > 0.5 : true;

  const physics = computeInclinePulleyPhysics(m1, m2, thetaDeg, mu, 9.8);
  const thetaRad = physics.thetaRad;

  // Geometry dimensions
  const groundY = height * 0.85;
  const wedgeStartX = width * 0.08;
  const wedgeW = Math.min(width * 0.46, 320);
  const wedgeHeight = wedgeW * Math.tan(thetaRad);
  const clampedWedgeH = Math.min(wedgeHeight, height * 0.6);
  const actualWedgeW = clampedWedgeH / Math.tan(thetaRad);
  const apexX = wedgeStartX + actualWedgeW;
  const apexY = groundY - clampedWedgeH;

  // Real-time animated displacement s = 0.5 * a * t^2 (capped within incline length)
  const maxDisplacement = actualWedgeW * 0.6;
  const timeFactor = (simTime * 0.6) % 8;
  const rawDist = 0.5 * physics.acceleration * timeFactor * timeFactor * 8;
  const currentDisplacement = physics.isStatic ? 0 : Math.min(maxDisplacement, rawDist);

  // Velocity v = a * t
  const currentVelocity = physics.isStatic ? 0 : physics.acceleration * timeFactor;

  ctx.save();

  // 1. INCLINED WEDGE
  ctx.beginPath();
  ctx.moveTo(wedgeStartX, groundY);
  ctx.lineTo(apexX, apexY);
  ctx.lineTo(apexX, groundY);
  ctx.closePath();
  const wedgeGrad = ctx.createLinearGradient(wedgeStartX, apexY, apexX, groundY);
  wedgeGrad.addColorStop(0, "#1e293b");
  wedgeGrad.addColorStop(1, "#0f172a");
  ctx.fillStyle = wedgeGrad;
  ctx.fill();
  ctx.strokeStyle = "#475569";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Ground baseline
  ctx.strokeStyle = "#334155";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(width * 0.04, groundY);
  ctx.lineTo(width * 0.94, groundY);
  ctx.stroke();

  // 2. ANGLE ARC & LABEL (theta)
  const arcRadius = 32;
  ctx.strokeStyle = "#22c55e";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(wedgeStartX, groundY, arcRadius, -thetaRad, 0, false);
  ctx.stroke();
  ctx.fillStyle = "#22c55e";
  ctx.font = "bold 11px ui-sans-serif, system-ui, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(`θ = ${thetaDeg.toFixed(1)}°`, wedgeStartX + arcRadius + 6, groundY - 10);

  // 3. PULLEY AT VERTEX
  const pulleyR = 18;
  const pulleyCenterX = apexX;
  const pulleyCenterY = apexY - pulleyR;
  // Pulley support bracket
  ctx.strokeStyle = "#64748b";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(apexX, apexY);
  ctx.lineTo(pulleyCenterX, pulleyCenterY);
  ctx.stroke();
  // Pulley wheel
  ctx.fillStyle = "#1e293b";
  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(pulleyCenterX, pulleyCenterY, pulleyR, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Pulley spokes (rotates with motion)
  const rotAngle = physics.isStatic ? 0 : (currentDisplacement / pulleyR) * physics.motionDirection;
  for (let i = 0; i < 6; i++) {
    const spk = rotAngle + (i * Math.PI) / 3;
    ctx.beginPath();
    ctx.moveTo(pulleyCenterX, pulleyCenterY);
    ctx.lineTo(pulleyCenterX + Math.cos(spk) * pulleyR, pulleyCenterY + Math.sin(spk) * pulleyR);
    ctx.strokeStyle = "#64748b";
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // 4. BLOCK m2 ON INCLINE
  // Base position on incline slope
  const baseFraction = 0.45;
  const slopeHypot = Math.hypot(actualWedgeW, clampedWedgeH);
  const parDistFromApex = slopeHypot * baseFraction - (physics.motionDirection * currentDisplacement);
  const blockX = apexX - Math.cos(thetaRad) * parDistFromApex;
  const blockY = apexY + Math.sin(thetaRad) * parDistFromApex;
  const blockSize = Math.min(38, Math.max(26, 20 + Math.sqrt(m2) * 2.8));

  ctx.save();
  ctx.translate(blockX, blockY);
  ctx.rotate(-thetaRad);
  // Block body
  ctx.fillStyle = "#312e81";
  ctx.strokeStyle = "#818cf8";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-blockSize / 2, -blockSize, blockSize, blockSize, 4);
  ctx.fill();
  ctx.stroke();
  // Label inside block
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 10px ui-sans-serif, system-ui";
  ctx.textAlign = "center";
  ctx.fillText("m₂", 0, -blockSize / 2 - 2);
  ctx.font = "9px ui-monospace, monospace";
  ctx.fillStyle = "#c7d2fe";
  ctx.fillText(`${m2}kg`, 0, -blockSize / 2 + 10);
  ctx.restore();

  // 5. HANGING BLOCK m1
  const hangingLineX = pulleyCenterX + pulleyR;
  const baseHangingY = apexY + 45;
  const hangingDisplacement = physics.motionDirection * currentDisplacement;
  const hangingBlockY = baseHangingY + hangingDisplacement;
  const hangingSize = Math.min(36, Math.max(24, 18 + Math.sqrt(m1) * 2.8));

  // Block body
  ctx.fillStyle = "#881337";
  ctx.strokeStyle = "#fb7185";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(hangingLineX - hangingSize / 2, hangingBlockY, hangingSize, hangingSize, 4);
  ctx.fill();
  ctx.stroke();
  // Label inside hanging block
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 10px ui-sans-serif, system-ui";
  ctx.textAlign = "center";
  ctx.fillText("m₁", hangingLineX, hangingBlockY + hangingSize / 2 - 2);
  ctx.font = "9px ui-monospace, monospace";
  ctx.fillStyle = "#fecdd3";
  ctx.fillText(`${m1}kg`, hangingLineX, hangingBlockY + hangingSize / 2 + 10);

  // 6. CONNECTING STRING
  ctx.strokeStyle = "#f8fafc";
  ctx.lineWidth = 2;
  // Incline string: from block m2 top face to pulley tangent
  const blockTopX = blockX - Math.sin(thetaRad) * (blockSize / 2);
  const blockTopY = blockY - Math.cos(thetaRad) * (blockSize / 2);
  ctx.beginPath();
  ctx.moveTo(blockTopX, blockTopY);
  ctx.lineTo(pulleyCenterX - Math.sin(thetaRad) * pulleyR, pulleyCenterY - Math.cos(thetaRad) * pulleyR);
  // Hanging string: from pulley right edge to hanging block
  ctx.lineTo(hangingLineX, hangingBlockY);
  ctx.stroke();

  // 7. DELTA H INDICATOR
  if (!physics.isStatic && Math.abs(hangingDisplacement) > 1) {
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 1;
    ctx.setLineDash([2, 3]);
    ctx.beginPath();
    ctx.moveTo(hangingLineX + hangingSize / 2 + 8, baseHangingY);
    ctx.lineTo(hangingLineX + hangingSize / 2 + 25, baseHangingY);
    ctx.moveTo(hangingLineX + hangingSize / 2 + 8, hangingBlockY);
    ctx.lineTo(hangingLineX + hangingSize / 2 + 25, hangingBlockY);
    ctx.moveTo(hangingLineX + hangingSize / 2 + 18, baseHangingY);
    ctx.lineTo(hangingLineX + hangingSize / 2 + 18, hangingBlockY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "9px ui-monospace, monospace";
    ctx.textAlign = "left";
    ctx.fillText(`Δh = ${(Math.abs(hangingDisplacement) / 20).toFixed(2)}m`, hangingLineX + hangingSize / 2 + 28, (baseHangingY + hangingBlockY) / 2);
  }

  // 8. FREE BODY DIAGRAM (FBD) VECTORS
  if (showFBD) {
    const m2CenterPerpY = blockY - Math.cos(thetaRad) * (blockSize / 2);
    const m2CenterPerpX = blockX + Math.sin(thetaRad) * (blockSize / 2);
    drawBlockFBD(
      ctx,
      m2CenterPerpX,
      m2CenterPerpY,
      thetaRad,
      physics.N,
      physics.tension,
      physics.frictionForce,
      m2 * physics.g,
      physics.motionDirection,
      showValues
    );
    drawHangingFBD(
      ctx,
      hangingLineX,
      hangingBlockY + hangingSize / 2,
      physics.tension,
      m1 * physics.g,
      showValues
    );
  }

  // 9. LIVE PHYSICS READOUT HUD (As shown in screenshot)
  const hudX = Math.max(width * 0.58, hangingLineX + 60);
  const hudY = height * 0.18;
  const hudLineH = 17;

  ctx.fillStyle = "rgba(15, 23, 42, 0.75)";
  ctx.strokeStyle = "rgba(148, 163, 184, 0.25)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(hudX - 10, hudY - 14, 180, 115, 8);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.textBaseline = "middle";

  const rows = [
    { label: physics.isStatic ? "Force of Static Friction" : "Force of Kinetic Friction", val: `${physics.frictionForce.toFixed(2)} N`, col: "#f59e0b" },
    { label: "Acceleration (a)", val: `${physics.acceleration.toFixed(2)} m/s²`, col: physics.isStatic ? "#94a3b8" : "#22c55e" },
    { label: "Tension in String (T)", val: `${physics.tension.toFixed(2)} N`, col: "#2dd4bf" },
    { label: "Time elapsed (t)", val: `${timeFactor.toFixed(1)} s`, col: "#cbd5e1" },
    { label: "Velocity (v)", val: `${currentVelocity.toFixed(2)} m/s`, col: "#38bdf8" },
    { label: "Status", val: physics.isStatic ? "Equilibrium (Rest)" : "Accelerating", col: physics.isStatic ? "#facc15" : "#34d399" },
  ];

  rows.forEach((row, i) => {
    const yPos = hudY + i * hudLineH;
    ctx.font = "bold 9.5px ui-sans-serif, system-ui";
    ctx.fillStyle = "#94a3b8";
    ctx.fillText(`${row.label} =`, hudX, yPos);
    ctx.font = "bold 10px ui-monospace, monospace";
    ctx.fillStyle = row.col;
    ctx.fillText(row.val, hudX + 115, yPos);
  });

  ctx.restore();
}
