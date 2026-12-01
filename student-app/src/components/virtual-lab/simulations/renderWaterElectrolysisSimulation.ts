export function renderWaterElectrolysisSimulation(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  params: Record<string, number>,
  simTime: number
) {
  const voltage = params.cellVoltage ?? 12;
  const acidDrops = Math.max(1, Math.min(10, params.acidConcentration ?? 5));
  const timeSec = Math.max(10, Math.min(120, params.electrolysisTime ?? 40));
  const testMode = Math.round(params.testSplint ?? 1); // 1: normal, 2: cathode pop, 3: anode rekindle

  // Electrolysis rate scales with voltage and electrolyte ionic conductance
  const current = (voltage / 8) * (acidDrops / 5) * 0.45; // in Amperes
  const gasProductionRate = current * (timeSec / 30);
  const vO2 = Math.min(30, gasProductionRate * 2.5); // Oxygen volume in mL
  const vH2 = vO2 * 2; // Strict 2:1 stoichiometric ratio

  ctx.save();

  const centerX = width * 0.5;
  const centerY = height * 0.5;

  // Hofmann Voltameter dimensions
  const tubeWidth = 26;
  const tubeHeight = 150;
  const tubeSpacing = 65;
  const cathodeTubeX = centerX - tubeSpacing;
  const anodeTubeX = centerX + tubeSpacing;
  const tubeTopY = centerY - tubeHeight / 2 - 10;
  const tubeBotY = tubeTopY + tubeHeight;

  // 1. Central Reservoir Funnel
  ctx.fillStyle = "rgba(14, 165, 233, 0.25)";
  ctx.strokeStyle = "rgba(148, 163, 184, 0.5)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(centerX - 18, tubeTopY - 20);
  ctx.lineTo(centerX + 18, tubeTopY - 20);
  ctx.lineTo(centerX + 8, tubeBotY - 40);
  ctx.lineTo(centerX - 8, tubeBotY - 40);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Bottom connecting manifold
  ctx.fillRect(cathodeTubeX - 4, tubeBotY - 25, tubeSpacing * 2 + tubeWidth + 8, 22);
  ctx.strokeRect(cathodeTubeX - 4, tubeBotY - 25, tubeSpacing * 2 + tubeWidth + 8, 22);

  // 2. Left Column: Cathode Column (Hydrogen H₂)
  // Gas accumulation pushes water meniscus downward
  const h2WaterLevel = tubeTopY + 20 + vH2 * 1.5; // lower meniscus means more gas
  // Gas pocket at top
  ctx.fillStyle = "rgba(56, 189, 248, 0.15)";
  ctx.fillRect(cathodeTubeX, tubeTopY, tubeWidth, h2WaterLevel - tubeTopY);
  // Acidified water liquid below meniscus
  ctx.fillStyle = "rgba(14, 165, 233, 0.4)";
  ctx.fillRect(cathodeTubeX, h2WaterLevel, tubeWidth, tubeBotY - h2WaterLevel);
  // Glass tube outline
  ctx.strokeStyle = "rgba(226, 232, 240, 0.6)";
  ctx.lineWidth = 2;
  ctx.strokeRect(cathodeTubeX, tubeTopY, tubeWidth, tubeHeight);

  // 3. Right Column: Anode Column (Oxygen O₂)
  const o2WaterLevel = tubeTopY + 20 + vO2 * 1.5; // strictly half displacement of H₂!
  // Gas pocket
  ctx.fillStyle = "rgba(52, 211, 153, 0.15)";
  ctx.fillRect(anodeTubeX, tubeTopY, tubeWidth, o2WaterLevel - tubeTopY);
  // Liquid
  ctx.fillStyle = "rgba(14, 165, 233, 0.4)";
  ctx.fillRect(anodeTubeX, o2WaterLevel, tubeWidth, tubeBotY - o2WaterLevel);
  // Glass outline
  ctx.strokeRect(anodeTubeX, tubeTopY, tubeWidth, tubeHeight);

  // Column Volume Tick Marks
  ctx.strokeStyle = "rgba(255, 255, 255, 0.4)";
  ctx.lineWidth = 1;
  for (let y = tubeTopY + 20; y <= tubeBotY - 20; y += 12) {
    ctx.beginPath();
    ctx.moveTo(cathodeTubeX + tubeWidth - 6, y);
    ctx.lineTo(cathodeTubeX + tubeWidth, y);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(anodeTubeX, y);
    ctx.lineTo(anodeTubeX + 6, y);
    ctx.stroke();
  }

  // 4. Platinum Electrodes at Bottom of Tubes
  const ptH = 22;
  const ptW = 4;
  // Cathode (-) Platinum foil
  ctx.fillStyle = "#334155";
  ctx.fillRect(cathodeTubeX + tubeWidth / 2 - ptW / 2, tubeBotY - ptH - 6, ptW, ptH);
  // Anode (+) Platinum foil
  ctx.fillRect(anodeTubeX + tubeWidth / 2 - ptW / 2, tubeBotY - ptH - 6, ptW, ptH);

  // 5. Rising Effervescence Gas Bubbles
  const bubbleCount = Math.round(current * 10);
  // Hydrogen bubbles (twice as frequent)
  for (let i = 0; i < bubbleCount * 2; i++) {
    const bPhase = ((i / (bubbleCount * 2)) + simTime * 1.8) % 1.0;
    const by = tubeBotY - 8 - bPhase * (tubeBotY - h2WaterLevel - 4);
    const bx = cathodeTubeX + 6 + ((i * 7) % (tubeWidth - 12));

    ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
    ctx.beginPath();
    ctx.arc(bx, by, 1.8, 0, Math.PI * 2);
    ctx.fill();
  }

  // Oxygen bubbles (half volume)
  for (let i = 0; i < bubbleCount; i++) {
    const bPhase = ((i / bubbleCount) + simTime * 1.2) % 1.0;
    const by = tubeBotY - 8 - bPhase * (tubeBotY - o2WaterLevel - 4);
    const bx = anodeTubeX + 6 + ((i * 9) % (tubeWidth - 12));

    ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
    ctx.beginPath();
    ctx.arc(bx, by, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Stopcocks at top of tubes
  ctx.fillStyle = "#94a3b8";
  ctx.fillRect(cathodeTubeX + tubeWidth / 2 - 3, tubeTopY - 10, 6, 10);
  ctx.fillRect(anodeTubeX + tubeWidth / 2 - 3, tubeTopY - 10, 6, 10);

  // Column Labels
  ctx.fillStyle = "#38bdf8";
  ctx.font = "bold 11px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("Cathode (-)", cathodeTubeX + tubeWidth / 2, tubeBotY + 16);
  ctx.fillText(`H₂: ${vH2.toFixed(1)} mL`, cathodeTubeX + tubeWidth / 2, tubeBotY + 30);

  ctx.fillStyle = "#34d399";
  ctx.fillText("Anode (+)", anodeTubeX + tubeWidth / 2, tubeBotY + 16);
  ctx.fillText(`O₂: ${vO2.toFixed(1)} mL`, anodeTubeX + tubeWidth / 2, tubeBotY + 30);

  // 6. Diagnostic Spark Test Simulation
  if (testMode === 2) {
    // Cathode POP test
    const flameX = cathodeTubeX + tubeWidth / 2;
    const flameY = tubeTopY - 16;
    ctx.fillStyle = "#f97316";
    ctx.beginPath();
    ctx.arc(flameX, flameY, 8 + Math.sin(simTime * 20) * 3, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#fef08a";
    ctx.font = "bold 12px sans-serif";
    ctx.fillText("💥 SQUEAKY POP!", flameX, flameY - 14);
  } else if (testMode === 3) {
    // Anode Glowing Splint Rekindling
    const flameX = anodeTubeX + tubeWidth / 2;
    const flameY = tubeTopY - 16;
    ctx.fillStyle = "#facc15";
    ctx.shadowColor = "#eab308";
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.arc(flameX, flameY, 9 + Math.sin(simTime * 15) * 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.fillStyle = "#34d399";
    ctx.font = "bold 11px sans-serif";
    ctx.fillText("🔥 REKINDLED!", flameX, flameY - 14);
  }

  // 7. DC Power Supply Box at Bottom
  const psuY = tubeBotY + 44;
  ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
  ctx.strokeStyle = "#38bdf8";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(centerX - 50, psuY, 100, 24, 6);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 10px monospace";
  ctx.fillText(`DC ${voltage}V | ${current.toFixed(2)}A`, centerX, psuY + 16);

  // 8. Top Header HUD Card
  ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
  ctx.strokeStyle = "#0ea5e9";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(14, 14, Math.min(width - 28, 300), 72, 8);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 13px sans-serif";
  ctx.fillText("Water Electrolysis: 2H₂O → 2H₂ + O₂", 24, 34);

  ctx.fillStyle = "#38bdf8";
  ctx.font = "bold 11px monospace";
  ctx.fillText(`Volume Ratio H₂ : O₂ = ${(vH2 / Math.max(0.1, vO2)).toFixed(1)} : 1 (Exact 2 : 1)`, 24, 52);

  ctx.fillStyle = "#cbd5e1";
  ctx.font = "10px sans-serif";
  ctx.fillText(`H₂ = ${vH2.toFixed(1)} mL (Cathode) | O₂ = ${vO2.toFixed(1)} mL (Anode)`, 24, 68);

  ctx.restore();
}
