export function renderArchimedesSimulation(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  params: Record<string, number>,
  simTime: number
) {
  const depthPct = (params.immersionDepth ?? 60) / 100;
  const matId = params.objectMaterial ?? 1; // 1: Al (2.7), 2: Wood (0.6), 3: Iron (7.8)
  const liqId = params.liquidType ?? 1; // 1: Water (1.0), 2: Brine (1.2), 3: Oil (0.8)
  const volumeCm3 = params.objectVolume ?? 100;

  const matDensities: Record<number, { name: string; rho: number; color: string }> = {
    1: { name: "Aluminum", rho: 2.7, color: "#94a3b8" },
    2: { name: "Pine Wood", rho: 0.6, color: "#b45309" },
    3: { name: "Cast Iron", rho: 7.8, color: "#475569" },
  };

  const liqDensities: Record<number, { name: string; rho: number; color: string }> = {
    1: { name: "Fresh Water", rho: 1.0, color: "rgba(56, 189, 248, 0.35)" },
    2: { name: "Saline Brine", rho: 1.2, color: "rgba(14, 165, 233, 0.45)" },
    3: { name: "Vegetable Oil", rho: 0.8, color: "rgba(234, 179, 8, 0.35)" },
  };

  const curMat = matDensities[matId] || matDensities[1];
  const curLiq = liqDensities[liqId] || liqDensities[1];

  const objMassG = curMat.rho * volumeCm3;
  const weightAirN = (objMassG / 1000) * 9.8;
  const dispVolMl = volumeCm3 * depthPct;
  const buoyantForceN = (curLiq.rho * dispVolMl / 1000) * 9.8;
  const scaleWeightN = Math.max(0, weightAirN - buoyantForceN);

  const cx = width * 0.45;
  const beakerW = 140;
  const beakerH = 160;
  const beakerY = height * 0.42;

  ctx.save();

  // 1. Big Glass Beaker
  ctx.fillStyle = curLiq.color;
  ctx.fillRect(cx - beakerW / 2, beakerY + 30, beakerW, beakerH - 30);
  ctx.strokeStyle = "#94a3b8";
  ctx.lineWidth = 3;
  ctx.strokeRect(cx - beakerW / 2, beakerY, beakerW, beakerH);

  // Overflow spout on right
  ctx.fillStyle = curLiq.color;
  ctx.beginPath();
  ctx.moveTo(cx + beakerW / 2, beakerY + 32);
  ctx.lineTo(cx + beakerW / 2 + 25, beakerY + 52);
  ctx.lineTo(cx + beakerW / 2 + 25, beakerY + 62);
  ctx.lineTo(cx + beakerW / 2, beakerY + 42);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Water level waves
  ctx.fillStyle = "rgba(255, 255, 255, 0.3)";
  for (let wx = cx - beakerW / 2; wx < cx + beakerW / 2; wx += 10) {
    const wy = beakerY + 30 + Math.sin(wx * 0.1 + simTime * 3) * 2;
    ctx.fillRect(wx, wy, 8, 2);
  }

  // 2. Small Overflow Measuring Cylinder on the right
  const cylX = cx + beakerW / 2 + 30;
  const cylY = beakerY + 70;
  const cylW = 40;
  const cylH = 90;

  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = 2;
  ctx.strokeRect(cylX, cylY, cylW, cylH);

  // Collected displaced water inside cylinder
  const waterHeight = Math.min(cylH - 4, (dispVolMl / volumeCm3) * (cylH - 10));
  ctx.fillStyle = curLiq.color;
  ctx.fillRect(cylX + 2, cylY + cylH - waterHeight - 2, cylW - 4, waterHeight);

  ctx.fillStyle = "#38bdf8";
  ctx.font = "bold 9px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(`${dispVolMl.toFixed(0)} mL`, cylX + cylW / 2, cylY + cylH + 14);

  // 3. Submerged Solid Cylinder hanging from string
  const objW = 50;
  const objH = 65;
  const submergeY = beakerY + 20 + depthPct * (objH * 0.9);

  // Spring scale line
  ctx.strokeStyle = "#f8fafc";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx, 40);
  ctx.lineTo(cx, submergeY - objH / 2);
  ctx.stroke();

  // Spring Scale Display above
  ctx.fillStyle = "#1e293b";
  ctx.fillRect(cx - 30, 20, 60, 42);
  ctx.strokeStyle = "#f59e0b";
  ctx.strokeRect(cx - 30, 20, 60, 42);

  ctx.fillStyle = "#fbbf24";
  ctx.font = "bold 11px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(`${scaleWeightN.toFixed(2)} N`, cx, 44);

  // Solid Cylinder Block
  ctx.fillStyle = curMat.color;
  ctx.fillRect(cx - objW / 2, submergeY - objH / 2, objW, objH);
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(cx - objW / 2, submergeY - objH / 2, objW, objH);

  // Material text inside block
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 9px sans-serif";
  ctx.fillText(curMat.name, cx, submergeY);

  // 4. Force Vectors (Upthrust F_b vs Weight W)
  ctx.strokeStyle = "#22c55e";
  ctx.fillStyle = "#22c55e";
  ctx.lineWidth = 2.5;
  // Buoyant Force arrow pointing up
  ctx.beginPath();
  ctx.moveTo(cx - objW / 2 - 12, submergeY + 15);
  ctx.lineTo(cx - objW / 2 - 12, submergeY - 20);
  ctx.stroke();
  ctx.font = "bold 9px sans-serif";
  ctx.fillText(`F_b = ${buoyantForceN.toFixed(2)}N`, cx - objW / 2 - 38, submergeY - 5);

  ctx.restore();
}
