export function renderPendulumSHMSimulation(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  params: Record<string, number>,
  simTime: number
) {
  ctx.save();
  const L = params.pendulumLength ?? 1.5;
  const theta0Deg = params.initialAngle ?? 20;
  const g = params.gravityAcc ?? 9.8;
  const m = params.bobMass ?? 0.5;

  const pivotX = width * 0.5;
  const pivotY = 55;
  const L_px = Math.min(height * 0.58, 200);

  const omega = Math.sqrt(g / L);
  const theta0Rad = (theta0Deg * Math.PI) / 180;
  const theta = theta0Rad * Math.cos(omega * simTime);

  const bobX = pivotX + L_px * Math.sin(theta);
  const bobY = pivotY + L_px * Math.cos(theta);

  // Rigid pivot mount
  ctx.fillStyle = "#64748b";
  ctx.fillRect(pivotX - 30, pivotY - 8, 60, 8);
  ctx.fillStyle = "#cbd5e1";
  ctx.beginPath();
  ctx.arc(pivotX, pivotY, 4, 0, Math.PI * 2);
  ctx.fill();

  // Pendulum string
  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(pivotX, pivotY);
  ctx.lineTo(bobX, bobY);
  ctx.stroke();

  // Bob sphere
  const bobRadius = 12 + m * 4;
  const bobGrad = ctx.createRadialGradient(bobX - 4, bobY - 4, 2, bobX, bobY, bobRadius);
  bobGrad.addColorStop(0, "#38bdf8");
  bobGrad.addColorStop(1, "#0284c7");
  ctx.fillStyle = bobGrad;
  ctx.beginPath();
  ctx.arc(bobX, bobY, bobRadius, 0, Math.PI * 2);
  ctx.fill();

  // Velocity vector (tangential)
  const vInstant = -theta0Rad * omega * Math.sin(omega * simTime);
  const vScale = 30;
  ctx.strokeStyle = "#10b981";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(bobX, bobY);
  ctx.lineTo(bobX + Math.cos(theta) * vInstant * vScale, bobY - Math.sin(theta) * vInstant * vScale);
  ctx.stroke();

  // Energy Bar Display
  const T_sec = (2 * Math.PI) / omega;
  const vMax = Math.sqrt(2 * g * L * (1 - Math.cos(theta0Rad)));
  const totalE = m * g * L * (1 - Math.cos(theta0Rad));
  const currentKE = 0.5 * m * (vInstant * L) * (vInstant * L);
  const currentPE = Math.max(0, totalE - currentKE);

  // Energy gauges at bottom-right
  const gaugeW = 70;
  const gaugeX = width - 90;
  ctx.fillStyle = "rgba(15, 23, 42, 0.7)";
  ctx.fillRect(gaugeX - 8, height - 70, gaugeW + 16, 56);

  ctx.fillStyle = "#10b981";
  ctx.font = "9px monospace";
  ctx.fillText("KE (Kinetic)", gaugeX, height - 52);
  ctx.fillRect(gaugeX, height - 48, Math.min(gaugeW, (currentKE / Math.max(0.01, totalE)) * gaugeW), 6);

  ctx.fillStyle = "#38bdf8";
  ctx.fillText("PE (Potential)", gaugeX, height - 30);
  ctx.fillRect(gaugeX, height - 26, Math.min(gaugeW, (currentPE / Math.max(0.01, totalE)) * gaugeW), 6);

  ctx.restore();
}
