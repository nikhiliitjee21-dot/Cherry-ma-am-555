export function renderDNAReplicationSimulation(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  params: Record<string, number>,
  simTime: number
) {
  ctx.save();
  const helicaseSpeed = params.helicaseSpeed ?? 50;
  const polySpeed = params.polymeraseRate ?? 60;

  const centerY = height * 0.52;
  const forkX = width * 0.46;

  // Unzipped double helix on left side
  const basePairs = [
    { name: "A", color: "#22c55e", comp: "T", compColor: "#ef4444" },
    { name: "T", color: "#ef4444", comp: "A", compColor: "#22c55e" },
    { name: "G", color: "#3b82f6", comp: "C", compColor: "#eab308" },
    { name: "C", color: "#eab308", comp: "G", compColor: "#3b82f6" }
  ];

  // Draw parental duplex before fork
  const leftStart = 30;
  for (let x = leftStart; x < forkX - 25; x += 18) {
    const idx = Math.floor((x + simTime * 20) / 18) % basePairs.length;
    const bp = basePairs[Math.abs(idx)];
    const waveY = Math.sin((x + simTime * 30) * 0.05) * 18;

    // Hydrogen bond rung
    ctx.strokeStyle = "rgba(203, 213, 225, 0.4)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, centerY - 20 + waveY);
    ctx.lineTo(x, centerY + 20 + waveY);
    ctx.stroke();

    // Top base
    ctx.fillStyle = bp.color;
    ctx.beginPath();
    ctx.arc(x, centerY - 20 + waveY, 3.5, 0, Math.PI * 2);
    ctx.fill();

    // Bottom base
    ctx.fillStyle = bp.compColor;
    ctx.beginPath();
    ctx.arc(x, centerY + 20 + waveY, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Fork opening strands (Y-junction)
  ctx.strokeStyle = "#38bdf8";
  ctx.lineWidth = 3;
  // Leading arm (top)
  ctx.beginPath();
  ctx.moveTo(forkX - 25, centerY - 20);
  ctx.bezierCurveTo(forkX, centerY - 25, forkX + 60, centerY - 55, width - 40, centerY - 55);
  ctx.stroke();

  // Lagging arm (bottom)
  ctx.beginPath();
  ctx.moveTo(forkX - 25, centerY + 20);
  ctx.bezierCurveTo(forkX, centerY + 25, forkX + 60, centerY + 55, width - 40, centerY + 55);
  ctx.stroke();

  // Helicase Enzyme (Triangular Wedge at fork point)
  ctx.fillStyle = "#f59e0b";
  ctx.beginPath();
  ctx.moveTo(forkX - 20, centerY);
  ctx.lineTo(forkX + 15, centerY - 24);
  ctx.lineTo(forkX + 15, centerY + 24);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 9px sans-serif";
  ctx.fillText("Helicase", forkX - 8, centerY + 3);

  // Top Arm: Continuous Leading Strand (DNA Polymerase III)
  const polyLeadX = forkX + 80 + Math.sin(simTime * 2) * 15;
  ctx.fillStyle = "#10b981";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(forkX + 15, centerY - 45);
  ctx.lineTo(polyLeadX, centerY - 45);
  ctx.stroke();

  ctx.fillStyle = "#ec4899";
  ctx.beginPath();
  ctx.roundRect(polyLeadX, centerY - 62, 28, 16, 4);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 8px sans-serif";
  ctx.fillText("Pol III", polyLeadX + 4, centerY - 51);

  // Bottom Arm: Discontinuous Okazaki Fragments on Lagging Strand
  const okaStart = forkX + 40;
  for (let frag = 0; frag < 2; frag++) {
    const fx = okaStart + frag * 75;
    // RNA primer
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(fx, centerY + 45);
    ctx.lineTo(fx + 18, centerY + 45);
    ctx.stroke();
    // DNA fragment
    ctx.strokeStyle = "#10b981";
    ctx.beginPath();
    ctx.moveTo(fx + 18, centerY + 45);
    ctx.lineTo(fx + 65, centerY + 45);
    ctx.stroke();
  }

  // Floating dNTP nucleotides
  for (let n = 0; n < 8; n++) {
    const nx = forkX + 30 + Math.sin(simTime * 3 + n) * 80;
    const ny = centerY - 15 + Math.cos(simTime * 2 + n) * 35;
    ctx.fillStyle = basePairs[n % 4].color;
    ctx.beginPath();
    ctx.arc(nx, ny, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  // HUD Card
  ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
  ctx.strokeStyle = "#10b981";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(14, 14, Math.min(width - 28, 320), 74, 8);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 13px sans-serif";
  ctx.fillText("DNA Replication: Semi-Conservative Fork", 24, 34);

  ctx.fillStyle = "#10b981";
  ctx.font = "bold 11px monospace";
  ctx.fillText(`Top: Leading (Continuous 5'→3')`, 24, 52);

  ctx.fillStyle = "#94a3b8";
  ctx.font = "10px sans-serif";
  ctx.fillText(`Bottom: Lagging (Okazaki Fragments) | Helicase: ${helicaseSpeed} bp/s`, 24, 68);

  ctx.restore();
}
