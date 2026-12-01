export function renderProjectileSimulation(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  params: Record<string, number>,
  simTime: number
) {
  const u = params.initialSpeed || 30; // m/s
  const thetaDeg = params.launchAngle || 45;
  const g = params.gravity || 9.8;
  const thetaRad = (thetaDeg * Math.PI) / 180;

  const launchX = width * 0.12;
  const groundY = height * 0.82;

  // Theoretical metrics
  const T_flight = (2 * u * Math.sin(thetaRad)) / g;
  const R_max = (u * u * Math.sin(2 * thetaRad)) / g;
  const H_max = (u * u * Math.pow(Math.sin(thetaRad), 2)) / (2 * g);

  // Visual scaling factors
  const scaleX = (width * 0.75) / Math.max(40, R_max * 1.2);
  const scaleY = (height * 0.6) / Math.max(20, H_max * 1.3);

  ctx.save();

  // 1. Ground Surface
  ctx.strokeStyle = "#475569";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(width * 0.05, groundY);
  ctx.lineTo(width * 0.95, groundY);
  ctx.stroke();

  // 2. Parabolic Trajectory Path (Dotted Arc)
  ctx.strokeStyle = "rgba(139, 92, 246, 0.65)";
  ctx.lineWidth = 2.5;
  ctx.setLineDash([5, 4]);
  ctx.beginPath();

  const steps = 60;
  for (let s = 0; s <= steps; s++) {
    const t = (s / steps) * T_flight;
    const x = u * Math.cos(thetaRad) * t;
    const y = u * Math.sin(thetaRad) * t - 0.5 * g * t * t;
    const px = launchX + x * scaleX;
    const py = groundY - y * scaleY;
    if (s === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();
  ctx.setLineDash([]);

  // 3. Apex Height Marker
  const apexX = launchX + (R_max / 2) * scaleX;
  const apexY = groundY - H_max * scaleY;
  ctx.fillStyle = "#f59e0b";
  ctx.beginPath(); ctx.arc(apexX, apexY, 4, 0, Math.PI * 2); ctx.fill();
  ctx.font = "bold 10px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(`Apex H = ${H_max.toFixed(1)}m`, apexX, apexY - 10);

  // 4. Moving Projectile Ball
  const simT = simTime % (T_flight + 0.8);
  const activeT = Math.min(simT, T_flight);

  const curX = u * Math.cos(thetaRad) * activeT;
  const curY = u * Math.sin(thetaRad) * activeT - 0.5 * g * activeT * activeT;
  const ballPx = launchX + curX * scaleX;
  const ballPy = groundY - Math.max(0, curY) * scaleY;

  // Glowing Projectile
  ctx.fillStyle = "#8b5cf6";
  ctx.shadowColor = "#8b5cf6";
  ctx.shadowBlur = 14;
  ctx.beginPath();
  ctx.arc(ballPx, ballPy, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  // Velocity Vector Arrows (v_x, v_y)
  const curVx = u * Math.cos(thetaRad);
  const curVy = u * Math.sin(thetaRad) - g * activeT;

  ctx.strokeStyle = "#38bdf8";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(ballPx, ballPy);
  ctx.lineTo(ballPx + curVx * 1.5, ballPy - curVy * 1.5);
  ctx.stroke();

  // Launcher Cannon
  ctx.save();
  ctx.translate(launchX, groundY);
  ctx.rotate(-thetaRad);
  ctx.fillStyle = "#64748b";
  ctx.fillRect(-8, -10, 36, 20);
  ctx.restore();

  // Range text at ground landing
  const landX = launchX + R_max * scaleX;
  ctx.fillStyle = "#10b981";
  ctx.font = "bold 11px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(`Landing: R = ${R_max.toFixed(1)}m`, landX, groundY + 22);

  ctx.restore();
}
