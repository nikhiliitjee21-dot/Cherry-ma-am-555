export function renderOsmosisCellsSimulation(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  params: Record<string, number>,
  simTime: number
) {
  const solutePercent = params.soluteConcentration ?? 0.9;
  const cellType = Math.round(params.cellType ?? 1); // 1: Plant, 2: Animal RBC
  const isPlant = cellType === 1;

  // Tonicity determination
  const isHypotonic = solutePercent < 0.8;
  const isIsotonic = solutePercent >= 0.8 && solutePercent <= 1.1;
  const isHypertonic = solutePercent > 1.1;

  // Osmotic contraction / swelling factor
  let cellScale = 1.0;
  if (isHypotonic) {
    cellScale = 1.0 + (0.9 - solutePercent) * 0.18; // swell
  } else if (isHypertonic) {
    cellScale = Math.max(0.62, 1.0 - (solutePercent - 0.9) * 0.05); // shrink / plasmolysis
  }

  const cx = width * 0.48;
  const cy = height * 0.52;
  const scale = Math.min(width, height) / 440;

  ctx.save();

  // 1. Surrounding Beaker / Fluid Container
  const beakerW = Math.min(width - 30, 360 * scale);
  const beakerH = Math.min(height - 70, 300 * scale);
  const beakerX = cx - beakerW / 2;
  const beakerY = cy - beakerH / 2;

  // Solution fluid background color depending on salinity
  const fluidGrad = ctx.createLinearGradient(0, beakerY, 0, beakerY + beakerH);
  if (isHypotonic) {
    fluidGrad.addColorStop(0, "rgba(56, 189, 248, 0.15)");
    fluidGrad.addColorStop(1, "rgba(14, 165, 233, 0.25)");
  } else if (isIsotonic) {
    fluidGrad.addColorStop(0, "rgba(52, 211, 153, 0.15)");
    fluidGrad.addColorStop(1, "rgba(16, 185, 129, 0.25)");
  } else {
    fluidGrad.addColorStop(0, "rgba(245, 158, 11, 0.2)");
    fluidGrad.addColorStop(1, "rgba(217, 119, 6, 0.35)");
  }

  ctx.fillStyle = fluidGrad;
  ctx.strokeStyle = "#475569";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(beakerX, beakerY, beakerW, beakerH, 16);
  ctx.fill();
  ctx.stroke();

  // Beaker Salinity Header Badge
  ctx.fillStyle = isHypotonic ? "#38bdf8" : isIsotonic ? "#34d399" : "#f59e0b";
  ctx.font = "bold 11px sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(
    `ENVIRONMENT: ${solutePercent.toFixed(1)}% NaCl (${isHypotonic ? "HYPOTONIC - Pure/Dilute Water" : isIsotonic ? "ISOTONIC - Physiological Saline" : "HYPERTONIC - High Salt Solution"})`,
    beakerX + 14,
    beakerY - 10
  );

  // Floating solute salt ions (amber/green dots) in surrounding beaker
  const numSaltIons = Math.round(solutePercent * 8);
  for (let s = 0; s < numSaltIons; s++) {
    const sx = beakerX + 15 + ((s * 47 + simTime * 12) % (beakerW - 30));
    const sy = beakerY + 15 + ((s * 61 + simTime * 8) % (beakerH - 30));
    // Avoid drawing directly over cell center
    if (Math.abs(sx - cx) > 80 * scale || Math.abs(sy - cy) > 60 * scale) {
      ctx.fillStyle = "#fbbf24";
      ctx.beginPath();
      ctx.arc(sx, sy, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 2. Cell Rendering (Plant Cell vs Animal RBC)
  if (isPlant) {
    // A. Rigid Outer Cellulose Cell Wall (Constant shape)
    const wallW = 160 * scale;
    const wallH = 120 * scale;

    ctx.strokeStyle = "#10b981";
    ctx.lineWidth = 6 * scale;
    ctx.beginPath();
    ctx.roundRect(cx - wallW / 2, cy - wallH / 2, wallW, wallH, 12);
    ctx.stroke();

    ctx.fillStyle = "#10b981";
    ctx.font = "bold 9.5px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Rigid Cellulose Cell Wall", cx, cy - wallH / 2 - 8);

    // B. Inner Protoplast & Plasma Membrane
    const protoW = Math.min(wallW - 8 * scale, (wallW - 10 * scale) * cellScale);
    const protoH = Math.min(wallH - 8 * scale, (wallH - 10 * scale) * cellScale);

    ctx.fillStyle = isHypertonic ? "rgba(16, 185, 129, 0.15)" : "rgba(16, 185, 129, 0.35)";
    ctx.strokeStyle = "#34d399";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(cx - protoW / 2, cy - protoH / 2, protoW, protoH, isHypertonic ? 24 : 10);
    ctx.fill();
    ctx.stroke();

    // C. Central Vacuole
    const vacW = protoW * 0.65;
    const vacH = protoH * 0.6;
    ctx.fillStyle = isHypertonic ? "rgba(99, 102, 241, 0.3)" : "rgba(99, 102, 241, 0.65)";
    ctx.beginPath();
    ctx.roundRect(cx - vacW / 2 + 5 * scale, cy - vacH / 2, vacW, vacH, 14);
    ctx.fill();

    // D. Nucleus
    ctx.fillStyle = "#f43f5e";
    ctx.beginPath();
    ctx.arc(cx - protoW / 2 + 20 * scale, cy, 7 * scale, 0, Math.PI * 2);
    ctx.fill();

    // Plasmolysis label if contracted
    if (isHypertonic) {
      ctx.fillStyle = "#f87171";
      ctx.font = "bold 11px sans-serif";
      ctx.fillText("⚠️ PLASMOLYSIS: Protoplast Shrunk Away from Wall!", cx, cy + wallH / 2 + 20);
    } else if (isHypotonic) {
      ctx.fillStyle = "#34d399";
      ctx.font = "bold 11px sans-serif";
      ctx.fillText("🌱 TURGID: Turgor Pressure Pushes Against Cell Wall", cx, cy + wallH / 2 + 20);
    } else {
      ctx.fillStyle = "#38bdf8";
      ctx.font = "bold 11px sans-serif";
      ctx.fillText("⚖️ FLACCID: In Dynamic Osmotic Equilibrium", cx, cy + wallH / 2 + 20);
    }
  } else {
    // Animal Red Blood Cell (No Cell Wall)
    if (isHypotonic && solutePercent <= 0.3) {
      // Cell Bursts (Hemolysis / Lysis)
      ctx.fillStyle = "rgba(239, 68, 68, 0.4)";
      ctx.strokeStyle = "#ef4444";
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.arc(cx, cy, 65 * scale, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Released Hemoglobin specks
      for (let h = 0; h < 20; h++) {
        const hx = cx + Math.cos(h * 0.7) * (70 * scale + (h % 3) * 12);
        const hy = cy + Math.sin(h * 0.7) * (70 * scale + (h % 3) * 12);
        ctx.fillStyle = "#dc2626";
        ctx.beginPath();
        ctx.arc(hx, hy, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = "#ef4444";
      ctx.font = "bold 12px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("💥 CELL LYSIS (HEMOLYSIS): RBC Burst in Hypotonic Solution!", cx, cy + 90 * scale);
    } else {
      // Intact or Crenated RBC
      const rbcR = (isHypertonic ? 42 : 55) * scale * cellScale;
      ctx.fillStyle = "#ef4444";
      ctx.shadowColor = "#dc2626";
      ctx.shadowBlur = 10;
      ctx.beginPath();

      if (isHypertonic) {
        // Spiky Crenated star appearance
        for (let p = 0; p < 12; p++) {
          const a = (p / 12) * Math.PI * 2;
          const r = p % 2 === 0 ? rbcR : rbcR * 0.75;
          const px = cx + Math.cos(a) * r;
          const py = cy + Math.sin(a) * r;
          if (p === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
      } else {
        // Biconcave disc
        ctx.arc(cx, cy, rbcR, 0, Math.PI * 2);
      }
      ctx.fill();
      ctx.shadowBlur = 0;

      // Central biconcave depression
      ctx.fillStyle = "#991b1b";
      ctx.beginPath();
      ctx.arc(cx, cy, rbcR * 0.45, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = isHypertonic ? "#fbbf24" : "#38bdf8";
      ctx.font = "bold 11px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(
        isHypertonic ? "⚠️ CRENATION: RBC Shriveled & Spiky (Exosmosis)" : "🔴 Normal Biconcave Disc RBC",
        cx,
        cy + 80 * scale
      );
    }
  }

  // 3. Directional Osmotic Water Flux Arrows
  const arrowSpeed = simTime * 2.5;
  const arrowDir = isHypotonic ? -1 : isHypertonic ? 1 : 0; // -1 = into cell, 1 = out of cell

  if (arrowDir !== 0) {
    ctx.strokeStyle = "#38bdf8";
    ctx.fillStyle = "#38bdf8";
    ctx.lineWidth = 2;
    for (let a = 0; a < 4; a++) {
      const angle = (a / 4) * Math.PI * 2;
      const startDist = arrowDir === -1 ? 140 * scale - ((arrowSpeed * 25) % 40) : 75 * scale + ((arrowSpeed * 25) % 40);
      const endDist = startDist + (arrowDir === -1 ? -22 : 22);
      const ax1 = cx + Math.cos(angle) * startDist;
      const ay1 = cy + Math.sin(angle) * startDist;
      const ax2 = cx + Math.cos(angle) * endDist;
      const ay2 = cy + Math.sin(angle) * endDist;

      ctx.beginPath();
      ctx.moveTo(ax1, ay1);
      ctx.lineTo(ax2, ay2);
      ctx.stroke();
    }
  }

  ctx.restore();
}
