export function renderNewtonsCradleSimulation(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  params: Record<string, number>,
  simTime: number
) {
  const N_lifted = Math.min(3, Math.max(1, Math.round(params.liftedBalls || 1)));
  const thetaDeg = params.releaseAngle || 35;
  const elasticity = params.elasticity || 0.98;
  const mass_g = params.ballMass || 100;

  const totalBalls = 5;
  const radius = Math.min(32, width / 20);
  const stringLength = height * 0.48;
  const topBarY = height * 0.22;
  const centerX = width / 2;

  // Frame Top Bar
  ctx.save();
  ctx.fillStyle = "#334155";
  ctx.strokeStyle = "#64748b";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(centerX - (totalBalls * radius * 1.6), topBarY - 12, totalBalls * radius * 3.2, 14, 4);
  ctx.fill();
  ctx.stroke();

  // Simple harmonic oscillation model for cradle
  const period = 1.4; // seconds
  const omega = (2 * Math.PI) / period;
  const phase = (simTime * omega) % (2 * Math.PI);
  const maxAngleRad = (thetaDeg * Math.PI) / 180;

  // Determine active swinging balls based on half cycle
  let currentAngleLeft = 0;
  let currentAngleRight = 0;

  if (phase < Math.PI) {
    // Left balls swinging
    currentAngleLeft = maxAngleRad * Math.sin(phase);
    currentAngleRight = 0;
  } else {
    // Right balls swinging
    currentAngleLeft = 0;
    currentAngleRight = -maxAngleRad * Math.sin(phase - Math.PI) * elasticity;
  }

  // Draw 5 balls
  for (let i = 0; i < totalBalls; i++) {
    const anchorX = centerX + (i - (totalBalls - 1) / 2) * (radius * 2);
    let ballAngle = 0;

    if (i < N_lifted) {
      ballAngle = currentAngleLeft;
    } else if (i >= totalBalls - N_lifted) {
      ballAngle = currentAngleRight;
    }

    const ballX = anchorX + stringLength * Math.sin(ballAngle);
    const ballY = topBarY + stringLength * Math.cos(ballAngle);

    // Strings (dual V-suspension)
    ctx.strokeStyle = "rgba(226, 232, 240, 0.7)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(anchorX - 10, topBarY);
    ctx.lineTo(ballX, ballY);
    ctx.moveTo(anchorX + 10, topBarY);
    ctx.lineTo(ballX, ballY);
    ctx.stroke();

    // Steel Ball (Chrome Radial Gradient)
    const ballGrad = ctx.createRadialGradient(
      ballX - radius * 0.35,
      ballY - radius * 0.35,
      radius * 0.1,
      ballX,
      ballY,
      radius
    );
    ballGrad.addColorStop(0, "#ffffff");
    ballGrad.addColorStop(0.3, "#cbd5e1");
    ballGrad.addColorStop(0.7, "#64748b");
    ballGrad.addColorStop(1, "#1e293b");

    ctx.fillStyle = ballGrad;
    ctx.beginPath();
    ctx.arc(ballX, ballY, radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 1;
    ctx.stroke();

    // Mass badge
    ctx.fillStyle = "rgba(15, 23, 42, 0.8)";
    ctx.font = "bold 9px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`${mass_g}g`, ballX, ballY + 3);

    // Impulse Transfer Flash at collision bottom
    if (Math.abs(phase - Math.PI) < 0.15 || Math.abs(phase) < 0.15) {
      ctx.fillStyle = "rgba(56, 189, 248, 0.25)";
      ctx.beginPath();
      ctx.arc(ballX, ballY, radius * 1.3, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Kinetic Energy and Momentum Meters at bottom
  const meterY = height - 45;
  const currentSpeed = Math.abs(Math.cos(phase)) * Math.sqrt(2 * 9.8 * (stringLength * 0.01) * (1 - Math.cos(maxAngleRad)));
  const totalMomentum = N_lifted * (mass_g / 1000) * currentSpeed;

  ctx.fillStyle = "#1e293b";
  ctx.strokeStyle = "#38bdf8";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(width * 0.15, meterY - 15, width * 0.7, 34, 8);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#38bdf8";
  ctx.font = "bold 12px sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(`⚡ Conservation Status: Perfect Elastic Transfer (e = ${elasticity.toFixed(2)})`, width * 0.18, meterY + 6);
  ctx.textAlign = "right";
  ctx.fillText(`P_total = ${totalMomentum.toFixed(3)} kg·m/s`, width * 0.82, meterY + 6);

  ctx.restore();
}
