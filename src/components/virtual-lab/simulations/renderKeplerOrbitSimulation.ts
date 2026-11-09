export function renderKeplerOrbitSimulation(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  params: Record<string, number>,
  simTime: number
) {
  ctx.save();
  const a = params.semiMajorAxis ?? 2.5;
  const e = Math.min(0.85, Math.max(0, params.eccentricity ?? 0.45));
  const starMass = params.starMass ?? 1.0;

  const centerX = width * 0.52;
  const centerY = height * 0.52;
  const aPx = Math.min(width, height) * 0.36;
  const bPx = aPx * Math.sqrt(Math.max(0.01, 1 - e * e));
  const fDist = aPx * e;
  const sunX = centerX - fDist;
  const sunY = centerY;

  // Draw star (Sun at focus 1)
  const sunGrad = ctx.createRadialGradient(sunX, sunY, 3, sunX, sunY, 20);
  sunGrad.addColorStop(0, "#fbbf24");
  sunGrad.addColorStop(0.5, "#f59e0b");
  sunGrad.addColorStop(1, "rgba(245, 158, 11, 0)");
  ctx.fillStyle = sunGrad;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 20, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(sunX, sunY, 8, 0, Math.PI * 2);
  ctx.fill();

  // Draw Elliptical Orbit
  ctx.strokeStyle = "rgba(56, 189, 248, 0.4)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(centerX, centerY, aPx, bPx, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Kepler sweep angle (mean to true anomaly approximation)
  const T = Math.sqrt(Math.pow(a, 3) / starMass);
  const meanAnomaly = (simTime * (2 * Math.PI / Math.max(1, T))) % (Math.PI * 2);
  // Eccentric anomaly approximation
  const theta = meanAnomaly + 2 * e * Math.sin(meanAnomaly);

  // Planet coordinates
  const r = (aPx * (1 - e * e)) / (1 + e * Math.cos(theta));
  const planetX = sunX + r * Math.cos(theta);
  const planetY = sunY + r * Math.sin(theta);

  // Equal area sector slice
  ctx.fillStyle = "rgba(251, 191, 36, 0.15)";
  ctx.beginPath();
  ctx.moveTo(sunX, sunY);
  ctx.arc(sunX, sunY, r, theta - 0.25, theta);
  ctx.closePath();
  ctx.fill();

  // Radius vector
  ctx.strokeStyle = "rgba(251, 191, 36, 0.6)";
  ctx.lineWidth = 1;
  ctx.setLineDash([2, 2]);
  ctx.beginPath();
  ctx.moveTo(sunX, sunY);
  ctx.lineTo(planetX, planetY);
  ctx.stroke();
  ctx.setLineDash([]);

  // Planet sphere
  ctx.fillStyle = "#38bdf8";
  ctx.shadowColor = "#38bdf8";
  ctx.shadowBlur = 8;
  ctx.beginPath();
  ctx.arc(planetX, planetY, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  // Instantaneous velocity vector (tangential)
  const vMag = 25 * Math.sqrt(2 / Math.max(0.1, r / aPx) - 1);
  const vAngle = theta + Math.PI / 2 + e * Math.sin(theta) * 0.5;
  ctx.strokeStyle = "#10b981";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(planetX, planetY);
  ctx.lineTo(planetX + Math.cos(vAngle) * vMag, planetY + Math.sin(vAngle) * vMag);
  ctx.stroke();

  // HUD Card
  ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
  ctx.strokeStyle = "#f59e0b";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(14, 14, Math.min(width - 28, 320), 74, 8);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 13px sans-serif";
  ctx.fillText("Kepler's Planetary Laws: Orbits & Areas", 24, 34);

  ctx.fillStyle = "#fbbf24";
  ctx.font = "bold 11px monospace";
  ctx.fillText(`Period T = ${T.toFixed(2)} yrs (T² ∝ a³) | e = ${e.toFixed(2)}`, 24, 52);

  ctx.fillStyle = "#94a3b8";
  ctx.font = "10px sans-serif";
  ctx.fillText(`Equal Areas in Equal Times (dA/dt = Const) | Sun at Focus`, 24, 68);

  ctx.restore();
}
