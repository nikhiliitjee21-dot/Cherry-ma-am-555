import { wavelengthToRGB } from "./simulationUtils";

export function renderDoubleSlitSimulation(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  params: Record<string, number>,
  simTime: number
) {
  const lambda = params.wavelength || 532; // nm
  const d_mm = params.slitDistance || 0.25; // mm
  const D_m = params.screenDistance || 1.2; // m
  const laserColor = wavelengthToRGB(lambda);

  const centerY = height / 2;
  const laserSourceX = 50;
  const slitPlaneX = width * 0.32;
  const screenX = width * 0.78;
  const slitSeparationPx = Math.min(height * 0.45, Math.max(25, d_mm * 180));
  const s1Y = centerY - slitSeparationPx / 2;
  const s2Y = centerY + slitSeparationPx / 2;

  // 1. Incident Laser Beam
  ctx.save();
  const beamGrad = ctx.createLinearGradient(laserSourceX, 0, slitPlaneX, 0);
  beamGrad.addColorStop(0, `rgba(${laserColor.r}, ${laserColor.g}, ${laserColor.b}, 0.9)`);
  beamGrad.addColorStop(1, `rgba(${laserColor.r}, ${laserColor.g}, ${laserColor.b}, 0.5)`);

  ctx.fillStyle = beamGrad;
  ctx.fillRect(laserSourceX, centerY - 14, slitPlaneX - laserSourceX, 28);

  // Laser Source Box
  ctx.fillStyle = "#1e293b";
  ctx.strokeStyle = "#38bdf8";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(laserSourceX - 35, centerY - 25, 35, 50, 6);
  ctx.fill();
  ctx.stroke();

  // Laser Emitting Aperture
  ctx.fillStyle = laserColor.hex;
  ctx.shadowColor = laserColor.hex;
  ctx.shadowBlur = 12;
  ctx.fillRect(laserSourceX - 4, centerY - 12, 5, 24);
  ctx.shadowBlur = 0;

  // Source Label
  ctx.fillStyle = "#94a3b8";
  ctx.font = "bold 10px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("LASER", laserSourceX - 18, centerY - 32);
  ctx.fillText(`${lambda} nm`, laserSourceX - 18, centerY + 38);

  // 2. Double Slit Barrier
  ctx.fillStyle = "#334155";
  ctx.strokeStyle = "#64748b";
  ctx.lineWidth = 2;
  const barrierW = 12;

  // Top barrier
  ctx.fillRect(slitPlaneX - barrierW / 2, 0, barrierW, s1Y - 4);
  // Middle barrier between S1 and S2
  ctx.fillRect(slitPlaneX - barrierW / 2, s1Y + 4, barrierW, s2Y - s1Y - 8);
  // Bottom barrier
  ctx.fillRect(slitPlaneX - barrierW / 2, s2Y + 4, barrierW, height - (s2Y + 4));

  // Slit markers S1 and S2
  ctx.fillStyle = laserColor.hex;
  ctx.shadowColor = laserColor.hex;
  ctx.shadowBlur = 10;
  ctx.fillRect(slitPlaneX - 2, s1Y - 4, 4, 8);
  ctx.fillRect(slitPlaneX - 2, s2Y - 4, 4, 8);
  ctx.shadowBlur = 0;

  // Slit Labels
  ctx.fillStyle = "#38bdf8";
  ctx.font = "bold 11px sans-serif";
  ctx.textAlign = "right";
  ctx.fillText("S₁", slitPlaneX - 12, s1Y + 4);
  ctx.fillText("S₂", slitPlaneX - 12, s2Y + 4);

  // 3. Expanding Huygens Wavefronts from S1 & S2
  const numRings = 16;
  const maxRadius = screenX - slitPlaneX + 50;
  const ringSpeed = 45; // px/sec
  const wavelengthPx = 22; // visual scale

  ctx.lineWidth = 1.5;
  for (let i = 0; i < numRings; i++) {
    const r = ((simTime * ringSpeed + i * wavelengthPx) % maxRadius);
    const alpha = Math.max(0, 0.45 * (1 - r / maxRadius));
    ctx.strokeStyle = `rgba(${laserColor.r}, ${laserColor.g}, ${laserColor.b}, ${alpha})`;

    // S1 Wavefront arc
    ctx.beginPath();
    ctx.arc(slitPlaneX, s1Y, r, -Math.PI * 0.4, Math.PI * 0.4);
    ctx.stroke();

    // S2 Wavefront arc
    ctx.beginPath();
    ctx.arc(slitPlaneX, s2Y, r, -Math.PI * 0.4, Math.PI * 0.4);
    ctx.stroke();
  }

  // 4. Interference Rays (Constructive & Destructive Nodal Lines)
  ctx.setLineDash([4, 4]);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
  ctx.lineWidth = 1;
  // Central axis
  ctx.beginPath();
  ctx.moveTo(slitPlaneX, centerY);
  ctx.lineTo(screenX, centerY);
  ctx.stroke();
  ctx.setLineDash([]);

  // 5. Observation Screen & Fringe Pattern
  ctx.fillStyle = "#0f172a";
  ctx.strokeStyle = "#475569";
  ctx.lineWidth = 2;
  const screenW = 34;
  ctx.fillRect(screenX, 20, screenW, height - 40);
  ctx.strokeRect(screenX, 20, screenW, height - 40);

  // Calculate physical fringe width β = (λ * D) / d in mm
  // Visual scale mapping for screen fringes
  const fringeSeparationPx = Math.max(12, (lambda * 0.001 * D_m) / (d_mm * 0.05) * 4);

  for (let y = 25; y < height - 25; y += 2) {
    const deltaY = y - centerY;
    // Phase difference delta = (2*pi*d*y) / (lambda * D)
    const phase = (deltaY / fringeSeparationPx) * Math.PI;
    const intensity = Math.pow(Math.cos(phase), 2); // I = I_0 * cos^2(delta/2)

    if (intensity > 0.02) {
      ctx.fillStyle = `rgba(${laserColor.r}, ${laserColor.g}, ${laserColor.b}, ${intensity * 0.95})`;
      ctx.fillRect(screenX + 2, y, screenW - 4, 2);
    }
  }

  // Central Bright Fringe label
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 10px sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("y=0 (Central Max)", screenX + screenW + 8, centerY + 3);

  // 6. Intensity Curve Graph (Rightmost Panel)
  const graphX = screenX + screenW + 8;
  const graphMaxW = Math.max(40, width - graphX - 20);

  ctx.strokeStyle = `rgba(${laserColor.r}, ${laserColor.g}, ${laserColor.b}, 0.9)`;
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let y = 30; y < height - 30; y += 2) {
    const deltaY = y - centerY;
    const phase = (deltaY / fringeSeparationPx) * Math.PI;
    const intensity = Math.pow(Math.cos(phase), 2);
    const px = graphX + intensity * (graphMaxW - 10);
    if (y === 30) ctx.moveTo(px, y);
    else ctx.lineTo(px, y);
  }
  ctx.stroke();

  // Graph Intensity Label
  ctx.fillStyle = "#94a3b8";
  ctx.font = "10px sans-serif";
  ctx.fillText("Intensity I(y)", graphX + 5, 20);

  // Slit Distance Dimension Bracket
  ctx.strokeStyle = "#38bdf8";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(slitPlaneX - 20, s1Y);
  ctx.lineTo(slitPlaneX - 25, s1Y);
  ctx.lineTo(slitPlaneX - 25, s2Y);
  ctx.lineTo(slitPlaneX - 20, s2Y);
  ctx.stroke();
  ctx.fillStyle = "#38bdf8";
  ctx.font = "bold 11px sans-serif";
  ctx.textAlign = "right";
  ctx.fillText(`d = ${d_mm} mm`, slitPlaneX - 30, centerY + 4);

  // Screen Distance Dimension Arrow
  ctx.strokeStyle = "#f59e0b";
  ctx.beginPath();
  ctx.moveTo(slitPlaneX, height - 35);
  ctx.lineTo(screenX, height - 35);
  ctx.stroke();
  ctx.fillStyle = "#f59e0b";
  ctx.textAlign = "center";
  ctx.fillText(`D = ${D_m} m`, (slitPlaneX + screenX) / 2, height - 20);

  ctx.restore();
}
