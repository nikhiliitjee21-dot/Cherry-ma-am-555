export function renderRutherfordSimulation(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  params: Record<string, number>,
  simTime: number
) {
  const K = params.alphaEnergy || 5.5;
  const Z = params.atomicNumber || 79;

  const nucleusX = width * 0.62;
  const nucleusY = height / 2;

  ctx.save();

  // 1. Gold Nucleus (+Ze concentrated core)
  const nucleusGrad = ctx.createRadialGradient(nucleusX, nucleusY, 4, nucleusX, nucleusY, 28);
  nucleusGrad.addColorStop(0, "#fde047");
  nucleusGrad.addColorStop(0.5, "#eab308");
  nucleusGrad.addColorStop(1, "#ca8a04");

  ctx.fillStyle = nucleusGrad;
  ctx.shadowColor = "#eab308";
  ctx.shadowBlur = 18;
  ctx.beginPath();
  ctx.arc(nucleusX, nucleusY, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  ctx.fillStyle = "#000000";
  ctx.font = "bold 10px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(`+${Z}e`, nucleusX, nucleusY + 4);

  ctx.fillStyle = "#eab308";
  ctx.font = "bold 11px sans-serif";
  ctx.fillText(`Gold Nucleus (Z=${Z})`, nucleusX, nucleusY + 34);

  // 2. Alpha Particle Trajectories with various impact parameters 'b'
  const impactParams = [-80, -50, -25, -8, 0, 8, 25, 50, 80];

  ctx.lineWidth = 2;
  for (let idx = 0; idx < impactParams.length; idx++) {
    const b = impactParams[idx];
    const initialY = nucleusY + b;

    ctx.strokeStyle = "rgba(253, 224, 71, 0.45)";
    ctx.beginPath();
    ctx.moveTo(50, initialY);

    if (b === 0) {
      // Head-on collision (180 deg rebound)
      const closestX = nucleusX - 35 * (79 / Z) * (5.5 / K);
      ctx.lineTo(closestX, initialY);
      // Rebound line back
      ctx.stroke();

      // Moving particle dot
      const cycle = (simTime * 2.0) % 2.0;
      let px = 50 + cycle * (closestX - 50);
      if (cycle > 1.0) {
        px = closestX - (cycle - 1.0) * (closestX - 50);
      }
      ctx.fillStyle = "#ec4899";
      ctx.beginPath(); ctx.arc(px, initialY, 4, 0, Math.PI * 2); ctx.fill();
    } else {
      // Hyperbolic deflection path
      const theta = 2 * Math.atan((1.44 * Z) / (Math.abs(b) * K * 0.4));
      const deflAngle = b > 0 ? theta : -theta;

      ctx.quadraticCurveTo(nucleusX - 25, initialY, nucleusX + 160 * Math.cos(deflAngle), nucleusY + 160 * Math.sin(deflAngle));
      ctx.stroke();

      // Moving particle along hyperbolic trajectory
      const tProgress = ((simTime * 1.6 + idx * 0.22) % 1.5) / 1.5;
      const curX = 50 + tProgress * (width * 0.85);
      const curY = initialY + Math.sin(tProgress * Math.PI) * (b > 0 ? 50 : -50) * Math.sin(deflAngle);

      ctx.fillStyle = "#facc15";
      ctx.beginPath(); ctx.arc(curX, curY, 3.5, 0, Math.PI * 2); ctx.fill();
    }
  }

  // Alpha Gun Source
  ctx.fillStyle = "#334155";
  ctx.fillRect(20, height * 0.35, 30, height * 0.3);
  ctx.fillStyle = "#facc15";
  ctx.font = "bold 10px sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("Alpha (He²⁺)", 15, height * 0.32);
  ctx.fillText(`${K} MeV`, 15, height * 0.69);

  ctx.restore();
}
