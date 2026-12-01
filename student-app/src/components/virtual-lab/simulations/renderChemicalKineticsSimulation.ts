export function renderChemicalKineticsSimulation(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  params: Record<string, number>,
  simTime: number
) {
  const tempK = params.temperature ?? 300;
  const conc = params.concentration ?? 1.5;
  const hasCatalyst = (params.catalyst ?? 0) === 1;
  const baseEa = params.activationEnergy ?? 55; // kJ/mol
  const effectiveEa = hasCatalyst ? baseEa * 0.6 : baseEa; // 40% reduction

  // Kinetics physics calculations
  const R = 8.314; // J/(mol·K)
  const boltzmannFactor = Math.exp((-effectiveEa * 1000) / (R * tempK));
  const rateConstant = 1e5 * boltzmannFactor;
  const reactionVelocity = rateConstant * conc;

  ctx.save();

  // Layout: Chamber on left/top, Potential Energy Curve on right
  const isCompact = width < 600;
  const chamberW = isCompact ? width - 30 : Math.round(width * 0.54);
  const chamberH = isCompact ? Math.round(height * 0.48) : Math.round(height * 0.75);
  const chamberX = 15;
  const chamberY = 35;

  // 1. Reaction Chamber Glass Vessel
  ctx.fillStyle = "rgba(15, 23, 42, 0.75)";
  ctx.strokeStyle = hasCatalyst ? "#10b981" : "#475569";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(chamberX, chamberY, chamberW, chamberH, 10);
  ctx.fill();
  ctx.stroke();

  // Chamber Header Label
  ctx.fillStyle = "#94a3b8";
  ctx.font = "bold 11px sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(`REACTION VESSEL (T = ${tempK} K, [A] = ${conc.toFixed(2)} M)`, chamberX + 12, chamberY - 12);

  // Catalyst Bed at bottom if enabled
  if (hasCatalyst) {
    const bedH = 18;
    ctx.fillStyle = "rgba(16, 185, 129, 0.25)";
    ctx.fillRect(chamberX + 2, chamberY + chamberH - bedH, chamberW - 4, bedH - 2);
    ctx.strokeStyle = "#10b981";
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(chamberX + 2, chamberY + chamberH - bedH);
    ctx.lineTo(chamberX + chamberW - 2, chamberY + chamberH - bedH);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = "#34d399";
    ctx.font = "bold 9.5px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("⚡ Solid Platinum Catalyst Bed (Lowers Eₐ)", chamberX + chamberW / 2, chamberY + chamberH - 5);
  }

  // 2. Molecular Reactant & Product Particles
  const numParticles = Math.round(18 + conc * 8);
  const speedMult = Math.sqrt(tempK / 300) * 45;

  for (let i = 0; i < numParticles; i++) {
    const isProduct = (i % 5 === 0) && (boltzmannFactor > 0.0001);
    const seedX = (i * 97) % (chamberW - 30) + 15;
    const seedY = (i * 61) % (chamberH - 45) + 15;
    const dirX = Math.cos(i * 1.7) * speedMult;
    const dirY = Math.sin(i * 1.3) * speedMult;

    // Bounce position calculation inside chamber
    const spanX = chamberW - 24;
    const spanY = chamberH - (hasCatalyst ? 40 : 24);
    let px = chamberX + 12 + Math.abs((seedX + dirX * simTime) % (spanX * 2) - spanX);
    let py = chamberY + 12 + Math.abs((seedY + dirY * simTime) % (spanY * 2) - spanY);

    ctx.beginPath();
    if (isProduct) {
      // Product AB molecule (Green/Violet diatomic)
      ctx.fillStyle = "#a855f7";
      ctx.arc(px, py, 4.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (i % 2 === 0) {
      // Reactant A₂ (Blue sphere)
      ctx.fillStyle = "#38bdf8";
      ctx.arc(px, py, 4, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Reactant B₂ (Orange sphere)
      ctx.fillStyle = "#fb923c";
      ctx.arc(px, py, 4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Collision Spark Burst Animation
  const sparkCycle = (simTime * 3) % 1.0;
  if (sparkCycle < 0.35) {
    const sparkX = chamberX + chamberW * 0.45;
    const sparkY = chamberY + chamberH * 0.4;
    ctx.strokeStyle = hasCatalyst ? "#4ade80" : "#facc15";
    ctx.lineWidth = 1.5;
    for (let s = 0; s < 6; s++) {
      const a = (s / 6) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(sparkX, sparkY);
      ctx.lineTo(sparkX + Math.cos(a) * 14 * sparkCycle, sparkY + Math.sin(a) * 14 * sparkCycle);
      ctx.stroke();
    }
  }

  // 3. Potential Energy vs Reaction Coordinate Graph (Right / Bottom)
  const graphX = isCompact ? chamberX : chamberX + chamberW + 20;
  const graphY = isCompact ? chamberY + chamberH + 30 : chamberY;
  const graphW = isCompact ? chamberW : width - graphX - 20;
  const graphH = isCompact ? height - graphY - 15 : chamberH;

  if (graphW > 100 && graphH > 80) {
    ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(graphX, graphY, graphW, graphH, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#cbd5e1";
    ctx.font = "bold 10.5px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("POTENTIAL ENERGY DIAGRAM", graphX + 12, graphY + 18);

    // Coordinate Axes
    const originX = graphX + 35;
    const originY = graphY + graphH - 28;
    const axisW = graphW - 50;
    const axisH = graphH - 55;

    ctx.strokeStyle = "#64748b";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(originX, originY - axisH);
    ctx.lineTo(originX, originY);
    ctx.lineTo(originX + axisW, originY);
    ctx.stroke();

    // Axis Labels
    ctx.fillStyle = "#94a3b8";
    ctx.font = "9px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Reaction Coordinate →", originX + axisW / 2, originY + 18);
    ctx.save();
    ctx.translate(originX - 20, originY - axisH / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText("Energy (E) →", 0, 0);
    ctx.restore();

    // Reaction Energy Profile Curves
    const rY = originY - axisH * 0.35; // Reactant Level
    const pY = originY - axisH * 0.18; // Product Level (Exothermic)
    const uncatalyzedPeakY = originY - axisH * (0.35 + (baseEa / 100) * 0.55);
    const catalyzedPeakY = originY - axisH * (0.35 + (effectiveEa / 100) * 0.55);

    // Uncatalyzed Curve (Orange)
    ctx.strokeStyle = "#fb923c";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(originX + 10, rY);
    ctx.bezierCurveTo(originX + axisW * 0.3, rY, originX + axisW * 0.35, uncatalyzedPeakY, originX + axisW * 0.5, uncatalyzedPeakY);
    ctx.bezierCurveTo(originX + axisW * 0.65, uncatalyzedPeakY, originX + axisW * 0.7, pY, originX + axisW - 10, pY);
    ctx.stroke();

    // Catalyzed Curve (Green dashed if catalyst present)
    if (hasCatalyst) {
      ctx.strokeStyle = "#34d399";
      ctx.lineWidth = 2.5;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(originX + 10, rY);
      ctx.bezierCurveTo(originX + axisW * 0.3, rY, originX + axisW * 0.35, catalyzedPeakY, originX + axisW * 0.5, catalyzedPeakY);
      ctx.bezierCurveTo(originX + axisW * 0.65, catalyzedPeakY, originX + axisW * 0.7, pY, originX + axisW - 10, pY);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Peak labels
    ctx.fillStyle = "#fb923c";
    ctx.font = "bold 9px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`Eₐ = ${baseEa} kJ`, originX + axisW * 0.5, uncatalyzedPeakY - 6);

    if (hasCatalyst) {
      ctx.fillStyle = "#34d399";
      ctx.fillText(`Eₐ' (Cat) = ${effectiveEa.toFixed(0)} kJ`, originX + axisW * 0.5, catalyzedPeakY - 6);
    }
  }

  ctx.restore();
}
