export function renderNormalDistributionSimulation(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  params: Record<string, number>,
  simTime: number
) {
  const mu = params.mean ?? 0;
  const sigma = Math.max(0.5, params.stdDev ?? 1.5);
  const sampleN = Math.round(params.sampleSize ?? 400);
  const kInterval = Math.max(1, Math.min(3, Math.round(params.shadeInterval ?? 1))); // 1: 68.3%, 2: 95.4%, 3: 99.7%

  ctx.save();

  const originX = width * 0.5;
  const baseY = height * 0.72;
  const scaleX = width / 26; // approx -13 to +13 range on X
  const scaleY = (height * 0.45) / 0.45; // scale PDF height (peak for std=1 is ~0.4)

  // 1. Coordinate Grid & X-Axis
  ctx.strokeStyle = "#475569";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(15, baseY);
  ctx.lineTo(width - 15, baseY);
  ctx.stroke();

  // X Axis Ticks
  ctx.fillStyle = "#94a3b8";
  ctx.font = "9px monospace";
  ctx.textAlign = "center";
  for (let x = -12; x <= 12; x += 2) {
    const px = originX + x * scaleX;
    if (px > 20 && px < width - 20) {
      ctx.beginPath();
      ctx.moveTo(px, baseY);
      ctx.lineTo(px, baseY + 4);
      ctx.stroke();
      ctx.fillText(`${x}`, px, baseY + 14);
    }
  }

  // Gaussian PDF function: f(x) = (1 / (sigma * sqrt(2*PI))) * exp(-(x - mu)^2 / (2*sigma^2))
  const gaussianPDF = (x: number) => {
    const z = (x - mu) / sigma;
    return (1 / (sigma * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * z * z);
  };

  const lowerK = mu - kInterval * sigma;
  const upperK = mu + kInterval * sigma;

  // 2. Shaded Confidence Interval Region (μ ± kσ)
  const xLeftPx = originX + lowerK * scaleX;
  const xRightPx = originX + upperK * scaleX;

  const shadeGrad = ctx.createLinearGradient(0, baseY - 120, 0, baseY);
  if (kInterval === 1) {
    shadeGrad.addColorStop(0, "rgba(56, 189, 248, 0.55)");
    shadeGrad.addColorStop(1, "rgba(56, 189, 248, 0.1)");
  } else if (kInterval === 2) {
    shadeGrad.addColorStop(0, "rgba(129, 140, 248, 0.55)");
    shadeGrad.addColorStop(1, "rgba(129, 140, 248, 0.1)");
  } else {
    shadeGrad.addColorStop(0, "rgba(236, 72, 153, 0.55)");
    shadeGrad.addColorStop(1, "rgba(236, 72, 153, 0.1)");
  }

  ctx.fillStyle = shadeGrad;
  ctx.beginPath();
  ctx.moveTo(xLeftPx, baseY);
  for (let x = lowerK; x <= upperK; x += 0.1) {
    const px = originX + x * scaleX;
    const py = baseY - gaussianPDF(x) * scaleY;
    ctx.lineTo(px, py);
  }
  ctx.lineTo(xRightPx, baseY);
  ctx.closePath();
  ctx.fill();

  // 3. Bell Curve Line
  ctx.strokeStyle = "#38bdf8";
  ctx.lineWidth = 3;
  ctx.shadowColor = "#0284c7";
  ctx.shadowBlur = 8;
  ctx.beginPath();

  const minPlotX = -13;
  const maxPlotX = 13;
  let firstPt = true;
  for (let x = minPlotX; x <= maxPlotX; x += 0.1) {
    const px = originX + x * scaleX;
    const py = baseY - gaussianPDF(x) * scaleY;
    if (firstPt) {
      ctx.moveTo(px, py);
      firstPt = false;
    } else {
      ctx.lineTo(px, py);
    }
  }
  ctx.stroke();
  ctx.shadowBlur = 0;

  // 4. Vertical Standard Deviation Markers (μ - 3σ, μ - 2σ, μ - σ, μ, μ + σ, μ + 2σ, μ + 3σ)
  const sigmas = [-3, -2, -1, 0, 1, 2, 3];
  sigmas.forEach((s) => {
    const xVal = mu + s * sigma;
    const px = originX + xVal * scaleX;
    const isCenter = s === 0;

    ctx.strokeStyle = isCenter ? "#facc15" : Math.abs(s) <= kInterval ? "rgba(56, 189, 248, 0.7)" : "rgba(100, 116, 139, 0.4)";
    ctx.lineWidth = isCenter ? 2 : 1.2;
    ctx.setLineDash(isCenter ? [] : [3, 3]);

    const py = baseY - gaussianPDF(xVal) * scaleY;
    ctx.beginPath();
    ctx.moveTo(px, baseY);
    ctx.lineTo(px, isCenter ? py - 8 : py);
    ctx.stroke();
    ctx.setLineDash([]);

    // Tick Label
    ctx.fillStyle = isCenter ? "#facc15" : "#94a3b8";
    ctx.font = isCenter ? "bold 10px sans-serif" : "9px sans-serif";
    ctx.textAlign = "center";
    const label = isCenter ? "μ" : s > 0 ? `+${s}σ` : `${s}σ`;
    ctx.fillText(label, px, baseY + 26);
  });

  // 5. Stochastic Sample Scatter Dots (Galton Board / Monte Carlo Demonstration)
  const pseudoSeed = Math.round(sampleN);
  for (let i = 0; i < Math.min(80, pseudoSeed); i++) {
    // Box-Muller transform for pseudo-random Gaussian
    const u1 = ((i * 37 + 13) % 97) / 97;
    const u2 = ((i * 53 + 29) % 101) / 101;
    const z0 = Math.sqrt(-2.0 * Math.log(u1 + 0.001)) * Math.cos(2.0 * Math.PI * u2);
    const sampleX = mu + z0 * sigma;
    const px = originX + sampleX * scaleX;
    const py = baseY + 36 + (i % 4) * 6;

    if (px > 20 && px < width - 20) {
      ctx.fillStyle = Math.abs(sampleX - mu) <= kInterval * sigma ? "#38bdf8" : "#94a3b8";
      ctx.beginPath();
      ctx.arc(px, py, 2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 6. Header HUD Card: Empirical Rule Details
  ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
  ctx.strokeStyle = "#0284c7";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(14, 14, Math.min(width - 28, 300), 72, 8);
  ctx.fill();
  ctx.stroke();

  const areaPercentStr = kInterval === 1 ? "68.27% (1σ)" : kInterval === 2 ? "95.45% (2σ)" : "99.73% (3σ)";
  const badgeColor = kInterval === 1 ? "#38bdf8" : kInterval === 2 ? "#818cf8" : "#f472b6";

  ctx.textAlign = "left";
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 13px sans-serif";
  ctx.fillText(`Normal Distribution N(μ = ${mu}, σ² = ${(sigma * sigma).toFixed(2)})`, 24, 34);

  ctx.fillStyle = badgeColor;
  ctx.font = "bold 11px monospace";
  ctx.fillText(`Empirical Area [μ - ${kInterval}σ, μ + ${kInterval}σ] = ${areaPercentStr}`, 24, 52);

  ctx.fillStyle = "#94a3b8";
  ctx.font = "10px sans-serif";
  ctx.fillText(
    `Peak: f(μ) = ${(1 / (sigma * Math.sqrt(2 * Math.PI))).toFixed(3)} | Bounds: [${lowerK.toFixed(1)}, ${upperK.toFixed(1)}]`,
    24,
    68
  );

  ctx.restore();
}
