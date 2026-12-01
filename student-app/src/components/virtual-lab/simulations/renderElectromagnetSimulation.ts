export function renderElectromagnetSimulation(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  params: Record<string, number>,
  simTime: number
) {
  const turns = params.coilTurns ?? 40;
  const voltage = params.batteryVoltage ?? 6;
  const isSwitchOn = (params.switchState ?? 1) === 1;
  const hasIronCore = (params.coreType ?? 1) === 1;

  const cx = width * 0.48;
  const cy = height * 0.46;
  const nailW = Math.min(220, width * 0.42);
  const nailH = 26;

  ctx.save();

  // 1. Soft Iron Nail (Core)
  const startX = cx - nailW / 2;
  const headW = 16;
  const headH = 46;

  // Nail Head on Left
  ctx.fillStyle = hasIronCore ? "#64748b" : "#f1f5f9";
  ctx.fillRect(startX - headW, cy - headH / 2, headW, headH);

  // Nail Body
  const bodyGrad = ctx.createLinearGradient(startX, cy - nailH / 2, startX, cy + nailH / 2);
  bodyGrad.addColorStop(0, hasIronCore ? "#94a3b8" : "#e2e8f0");
  bodyGrad.addColorStop(0.5, hasIronCore ? "#cbd5e1" : "#ffffff");
  bodyGrad.addColorStop(1, hasIronCore ? "#64748b" : "#cbd5e1");
  ctx.fillStyle = bodyGrad;
  ctx.fillRect(startX, cy - nailH / 2, nailW - 30, nailH);

  // Pointed Tip on Right
  ctx.beginPath();
  ctx.moveTo(startX + nailW - 30, cy - nailH / 2);
  ctx.lineTo(startX + nailW, cy);
  ctx.lineTo(startX + nailW - 30, cy + nailH / 2);
  ctx.closePath();
  ctx.fill();

  // 2. Copper Wire Coils wound tightly around the nail body
  const coilStart = startX + 20;
  const coilEnd = startX + nailW - 50;
  const coilWidth = coilEnd - coilStart;
  const visualLoops = Math.min(28, Math.max(8, Math.round(turns * 0.35)));
  const step = coilWidth / visualLoops;

  ctx.lineWidth = 4;
  ctx.strokeStyle = isSwitchOn ? "#ea580c" : "#b45309";
  ctx.lineCap = "round";

  for (let i = 0; i < visualLoops; i++) {
    const lx = coilStart + i * step;
    ctx.beginPath();
    ctx.moveTo(lx, cy - nailH / 2 - 5);
    ctx.bezierCurveTo(lx + step * 0.4, cy - nailH / 2 - 9, lx + step * 0.6, cy + nailH / 2 + 9, lx + step, cy + nailH / 2 + 5);
    ctx.stroke();

    // If current is flowing, draw animated glowing current electron sparkles
    if (isSwitchOn) {
      const sparkT = (simTime * 4 + i * 0.3) % 1;
      const spX = lx + step * sparkT;
      const spY = cy - nailH / 2 + (nailH + 10) * sparkT;
      ctx.fillStyle = "#fde047";
      ctx.beginPath();
      ctx.arc(spX, spY, 2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 3. Magnetic Field Lines & Tip Glow when Switch is ON
  if (isSwitchOn) {
    const strengthFactor = (turns / 40) * (voltage / 6) * (hasIronCore ? 1 : 0.2);
    const tipX = startX + nailW;

    // Glowing magnetic halo around tip
    ctx.fillStyle = "rgba(250, 204, 21, 0.18)";
    ctx.shadowColor = "#facc15";
    ctx.shadowBlur = 18 * strengthFactor;
    ctx.beginPath();
    ctx.arc(tipX, cy, 26 * strengthFactor, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Concentric magnetic flux arcs
    ctx.strokeStyle = "rgba(250, 204, 21, 0.45)";
    ctx.lineWidth = 1.5;
    for (let a = 1; a <= 3; a++) {
      ctx.beginPath();
      ctx.arc(tipX, cy, 20 + a * 16, -Math.PI / 3, Math.PI / 3);
      ctx.stroke();
    }
  }

  // 4. Paperclips Tray and Attracted Paperclips
  const trayY = cy + 78;
  ctx.fillStyle = "#334155";
  ctx.fillRect(cx - 100, trayY, 200, 8);

  const totalClips = 7;
  const liftedCount = isSwitchOn
    ? Math.min(totalClips, Math.max(1, Math.floor((turns / 100) * (voltage / 12) * (hasIronCore ? 7 : 1))))
    : 0;

  for (let c = 0; c < totalClips; c++) {
    const isLifted = c < liftedCount;
    const clipX = isLifted ? (startX + nailW - 4 - c * 5) : (cx - 80 + c * 25);
    const clipY = isLifted ? (cy + 4 + (c % 3) * 7) : (trayY - 6);

    ctx.save();
    ctx.translate(clipX, clipY);
    if (isLifted) ctx.rotate(0.3 + (c * 0.18));

    // Metallic Paperclip SVG path
    ctx.strokeStyle = isLifted ? "#e2e8f0" : "#94a3b8";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-6, -10, 12, 20, 5);
    ctx.stroke();
    ctx.restore();
  }

  // 5. Battery and Switch Schematic below
  const batX = cx - 110;
  const batY = cy + 120;

  // Connecting Wires
  ctx.strokeStyle = isSwitchOn ? "#22c55e" : "#64748b";
  ctx.lineWidth = 2.5;

  // Wire from left coil end to battery
  ctx.beginPath();
  ctx.moveTo(coilStart, cy + nailH / 2 + 5);
  ctx.lineTo(coilStart, batY);
  ctx.lineTo(batX, batY);
  ctx.stroke();

  // Battery icon
  ctx.fillStyle = "#f59e0b";
  ctx.fillRect(batX - 25, batY - 12, 50, 24);
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 10px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(`${voltage.toFixed(1)}V`, batX, batY);

  // Wire from battery to knife switch
  const swX = cx + 80;
  ctx.beginPath();
  ctx.moveTo(batX + 25, batY);
  ctx.lineTo(swX - 20, batY);
  ctx.stroke();

  // Knife Switch
  ctx.fillStyle = "#475569";
  ctx.beginPath();
  ctx.arc(swX - 20, batY, 4, 0, Math.PI * 2);
  ctx.arc(swX + 20, batY, 4, 0, Math.PI * 2);
  ctx.fill();

  // Switch lever
  ctx.strokeStyle = isSwitchOn ? "#22c55e" : "#ef4444";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(swX - 20, batY);
  if (isSwitchOn) {
    ctx.lineTo(swX + 20, batY);
  } else {
    ctx.lineTo(swX + 12, batY - 18);
  }
  ctx.stroke();

  // Wire from switch back to right coil end
  ctx.beginPath();
  ctx.moveTo(swX + 20, batY);
  ctx.lineTo(coilEnd, batY);
  ctx.lineTo(coilEnd, cy + nailH / 2 + 5);
  ctx.stroke();

  // Labels
  ctx.fillStyle = "#f8fafc";
  ctx.font = "bold 11px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(hasIronCore ? "Soft Iron Nail Core" : "Plastic Core (No Magnetism)", cx, cy - 26);
  ctx.font = "9px sans-serif";
  ctx.fillStyle = isSwitchOn ? "#4ade80" : "#f87171";
  ctx.fillText(isSwitchOn ? `SWITCH ON: ${liftedCount} CLIPS ATTRACTED` : "SWITCH OFF: NO MAGNETIC FORCE", cx, trayY + 22);

  ctx.restore();
}
