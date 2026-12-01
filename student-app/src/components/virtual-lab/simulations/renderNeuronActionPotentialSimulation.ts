/**
 * renderNeuronActionPotentialSimulation.ts
 * Interactive 2D Neuron Action Potential & Axon Ion Channels Simulation
 * Shows lipid bilayer, voltage-gated Na+/K+ channels, ion flux, and live oscilloscope Vm(t).
 */
export function renderNeuronActionPotentialSimulation(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  params: Record<string, number>,
  simTime: number
) {
  const pKeys = Object.keys(params);
  const stim = params.stimulusCurrent ?? params.stimulus ?? params[pKeys[0]] ?? 50;
  const kPerm = params.potassiumPerm ?? params[pKeys[1]] ?? 60;

  ctx.save();

  // Left half: Axon Membrane cross-section; Right half: Oscilloscope graph
  const midX = width * 0.52;
  const memY1 = height * 0.40;
  const memY2 = height * 0.56;

  // 1. Axon Bilayer Membrane (Upper and lower lipids)
  ctx.fillStyle = "rgba(30, 41, 59, 0.9)";
  ctx.fillRect(15, memY1, midX - 25, memY2 - memY1);

  ctx.strokeStyle = "#475569";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(15, memY1);
  ctx.lineTo(midX - 10, memY1);
  ctx.moveTo(15, memY2);
  ctx.lineTo(midX - 10, memY2);
  ctx.stroke();

  // Labels: Extracellular vs Intracellular
  ctx.fillStyle = "#94a3b8";
  ctx.font = "bold 9px monospace";
  ctx.textAlign = "left";
  ctx.fillText("EXTRACELLULAR FLUID (High Na+)", 20, memY1 - 8);
  ctx.fillText("INTRACELLULAR AXOPLASM (High K+)", 20, memY2 + 16);

  // 2. Voltage-Gated Na+ Channel (Red/Amber) & K+ Channel (Cyan)
  const naX = 75;
  const kX = 145;
  const pulse = (simTime * 2) % 4; // Action potential cycle [0..4] s
  const isDepol = pulse < 1.2;
  const isRepol = pulse >= 1.2 && pulse < 2.5;

  // Na+ Channel
  ctx.fillStyle = isDepol ? "#f59e0b" : "#b45309";
  ctx.beginPath();
  ctx.roundRect(naX - 14, memY1 - 4, 28, memY2 - memY1 + 8, 4);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 9px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("Na⁺", naX, (memY1 + memY2) / 2);

  // K+ Channel
  ctx.fillStyle = isRepol ? "#06b6d4" : "#0e7490";
  ctx.beginPath();
  ctx.roundRect(kX - 14, memY1 - 4, 28, memY2 - memY1 + 8, 4);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.fillText("K⁺", kX, (memY1 + memY2) / 2);

  // Flowing ions
  if (isDepol) {
    // Inward Na+ flow (gold particles moving downward)
    ctx.fillStyle = "#fcd34d";
    for (let i = 0; i < 3; i++) {
      const iy = memY1 - 6 + ((simTime * 80 + i * 15) % (memY2 - memY1 + 18));
      ctx.beginPath();
      ctx.arc(naX, iy, 3, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (isRepol) {
    // Outward K+ flow (cyan particles moving upward)
    ctx.fillStyle = "#67e8f9";
    for (let i = 0; i < 3; i++) {
      const iy = memY2 + 6 - ((simTime * 80 + i * 15) % (memY2 - memY1 + 18));
      ctx.beginPath();
      ctx.arc(kX, iy, 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 3. Right Side: Real-Time Oscilloscope Waveform (Vm vs Time)
  const oscX = midX + 15;
  const oscY = 25;
  const oscW = width - oscX - 15;
  const oscH = height - 45;

  ctx.fillStyle = "#020617";
  ctx.strokeStyle = "#1e293b";
  ctx.lineWidth = 1;
  ctx.fillRect(oscX, oscY, oscW, oscH);
  ctx.strokeRect(oscX, oscY, oscW, oscH);

  // Reference lines (-70mV resting, 0mV, +30mV peak)
  const yRest = oscY + oscH * 0.72;
  const yZero = oscY + oscH * 0.40;
  const yPeak = oscY + oscH * 0.16;

  ctx.strokeStyle = "rgba(148, 163, 184, 0.25)";
  ctx.setLineDash([3, 3]);
  ctx.beginPath();
  ctx.moveTo(oscX, yRest);
  ctx.lineTo(oscX + oscW, yRest);
  ctx.moveTo(oscX, yPeak);
  ctx.lineTo(oscX + oscW, yPeak);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = "#64748b";
  ctx.font = "8.5px monospace";
  ctx.textAlign = "left";
  ctx.fillText("+30mV", oscX + 4, yPeak - 2);
  ctx.fillText("-70mV", oscX + 4, yRest - 2);

  // Plot AP spike curve
  ctx.strokeStyle = "#10b981";
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let px = 0; px < oscW; px += 2) {
    const normT = (px / oscW) * 4;
    let vmY = yRest;
    if (normT < 0.6) {
      vmY = yRest;
    } else if (normT < 1.3) {
      // Depolarization spike
      const f = (normT - 0.6) / 0.7;
      vmY = yRest - (yRest - yPeak) * Math.sin(f * (Math.PI / 2));
    } else if (normT < 2.2) {
      // Repolarization
      const f = (normT - 1.3) / 0.9;
      vmY = yPeak + (yRest - yPeak + 10) * f;
    } else if (normT < 3.0) {
      // Hyperpolarization overshoot & recovery
      const f = (normT - 2.2) / 0.8;
      vmY = yRest + 10 * (1 - f);
    } else {
      vmY = yRest;
    }

    if (px === 0) ctx.moveTo(oscX + px, vmY);
    else ctx.lineTo(oscX + px, vmY);
  }
  ctx.stroke();

  // Moving oscilloscope tracer dot
  const curProg = (pulse / 4) * oscW;
  ctx.fillStyle = "#38bdf8";
  ctx.shadowColor = "#38bdf8";
  ctx.shadowBlur = 8;
  ctx.beginPath();
  ctx.arc(oscX + curProg, isDepol ? yPeak : isRepol ? yRest : yRest, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  // 4. Header HUD Card
  const currentVm = isDepol ? "+30 mV (Peak Depol)" : isRepol ? "-45 mV (Repolarizing)" : "-70 mV (Resting)";
  ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
  ctx.strokeStyle = "#10b981";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(14, 12, 190, 48, 8);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#10b981";
  ctx.font = "bold 11px monospace";
  ctx.fillText(currentVm, 22, 28);
  ctx.fillStyle = "#94a3b8";
  ctx.fillText(`Stimulus: ${stim} µA | K-Perm: ${kPerm}%`, 22, 45);

  ctx.restore();
}
