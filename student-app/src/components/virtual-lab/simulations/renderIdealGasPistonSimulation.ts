export function renderIdealGasPistonSimulation(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  params: Record<string, number>,
  simTime: number
) {
  const T = params.temperature || 300;
  const V_L = params.chamberVolume || 5;
  const n = params.moleCount || 1.0;

  // Pressure P = nRT / V
  const P_kPa = (n * 8.314 * T) / V_L;
  const rmsSpeed = Math.sqrt((3 * 8.314 * T) / 0.028); // Speed scale

  const chamberX = width * 0.12;
  const chamberW = width * 0.42;
  const chamberBottomY = height * 0.82;
  const chamberMaxH = height * 0.6;
  const pistonH = (V_L / 10) * chamberMaxH;
  const pistonY = chamberBottomY - pistonH;

  ctx.save();

  // 1. Cylinder Chamber Walls
  ctx.fillStyle = "#0f172a";
  ctx.strokeStyle = "#64748b";
  ctx.lineWidth = 6;
  ctx.beginPath();
  // Left wall
  ctx.moveTo(chamberX, chamberBottomY - chamberMaxH - 20);
  ctx.lineTo(chamberX, chamberBottomY);
  // Bottom base
  ctx.lineTo(chamberX + chamberW, chamberBottomY);
  // Right wall
  ctx.lineTo(chamberX + chamberW, chamberBottomY - chamberMaxH - 20);
  ctx.stroke();

  // 2. Gas Chamber Interior
  const tempRatio = Math.min(1, Math.max(0, (T - 100) / 500));
  const gasR = Math.round(56 + tempRatio * 180);
  const gasB = Math.round(248 - tempRatio * 180);
  ctx.fillStyle = `rgba(${gasR}, 60, ${gasB}, 0.18)`;
  ctx.fillRect(chamberX + 3, pistonY, chamberW - 6, chamberBottomY - pistonY);

  // 3. Movable Piston Head
  ctx.fillStyle = "#475569";
  ctx.strokeStyle = "#94a3b8";
  ctx.lineWidth = 2;
  ctx.fillRect(chamberX + 3, pistonY - 18, chamberW - 6, 18);
  ctx.strokeRect(chamberX + 3, pistonY - 18, chamberW - 6, 18);

  // Piston Rod
  ctx.fillStyle = "#64748b";
  ctx.fillRect(chamberX + chamberW / 2 - 10, pistonY - 90, 20, 72);

  // 4. Bouncing Gas Particles (Kinetic Theory)
  const particleCount = 35;
  const speedScale = (rmsSpeed / 500) * 80;

  for (let i = 0; i < particleCount; i++) {
    // Pseudo-chaotic particle positions inside current chamber bounds
    const seedX = (Math.sin(i * 17.3 + simTime * speedScale * 0.05) + 1) / 2;
    const seedY = (Math.cos(i * 31.7 + simTime * speedScale * 0.05) + 1) / 2;
    const px = chamberX + 12 + seedX * (chamberW - 24);
    const py = pistonY + 10 + seedY * (chamberBottomY - pistonY - 20);

    ctx.fillStyle = `rgb(${gasR}, 180, ${gasB})`;
    ctx.beginPath();
    ctx.arc(px, py, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // 5. Pressure Gauge Dial (Center Right)
  const dialX = width * 0.72;
  const dialY = height * 0.45;
  const dialR = Math.min(65, width * 0.12);

  ctx.fillStyle = "#1e293b";
  ctx.strokeStyle = "#ef4444";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(dialX, dialY, dialR, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Dial Ticks
  ctx.strokeStyle = "#94a3b8";
  ctx.lineWidth = 1.5;
  for (let a = -Math.PI * 0.75; a <= Math.PI * 0.75; a += Math.PI * 0.25) {
    const tx1 = dialX + (dialR - 10) * Math.cos(a);
    const ty1 = dialY + (dialR - 10) * Math.sin(a);
    const tx2 = dialX + dialR * Math.cos(a);
    const ty2 = dialY + dialR * Math.sin(a);
    ctx.beginPath(); ctx.moveTo(tx1, ty1); ctx.lineTo(tx2, ty2); ctx.stroke();
  }

  // Dial Needle
  const maxP = 1200; // kPa
  const pRatio = Math.min(1, P_kPa / maxP);
  const needleAngle = -Math.PI * 0.75 + pRatio * (Math.PI * 1.5);

  ctx.strokeStyle = "#ef4444";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(dialX, dialY);
  ctx.lineTo(dialX + (dialR - 14) * Math.cos(needleAngle), dialY + (dialR - 14) * Math.sin(needleAngle));
  ctx.stroke();

  // Dial Center Cap
  ctx.fillStyle = "#ffffff";
  ctx.beginPath(); ctx.arc(dialX, dialY, 5, 0, Math.PI * 2); ctx.fill();

  // Pressure readout text
  ctx.fillStyle = "#ef4444";
  ctx.font = "bold 13px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(`${P_kPa.toFixed(1)} kPa`, dialX, dialY + dialR + 25);
  ctx.fillStyle = "#94a3b8";
  ctx.font = "10px sans-serif";
  ctx.fillText("PRESSURE GAUGE", dialX, dialY - dialR - 12);

  ctx.restore();
}
