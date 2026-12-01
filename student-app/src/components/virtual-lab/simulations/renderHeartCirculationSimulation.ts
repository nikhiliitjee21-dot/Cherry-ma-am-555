export function renderHeartCirculationSimulation(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  params: Record<string, number>,
  simTime: number
) {
  const bpm = params.heartRate ?? 72;
  const activity = params.exerciseLevel ?? 1;
  const resistance = (params.vascularResistance ?? 100) / 100;

  const cardiacCycle = 60 / bpm; // duration of 1 beat in seconds
  const beatProgress = (simTime % cardiacCycle) / cardiacCycle; // 0 to 1

  // Systole (0.1 to 0.4) vs Diastole (0.4 to 1.0)
  const isSystole = beatProgress >= 0.12 && beatProgress <= 0.42;
  const pumpFactor = isSystole ? 1.0 - 0.08 * Math.sin(((beatProgress - 0.12) / 0.3) * Math.PI) : 1.0;

  const cx = width * 0.44;
  const cy = height * 0.46;
  const scale = Math.min(width, height) / 440;

  ctx.save();

  // 1. Pulmonary Loop (Top to Lungs) & Systemic Loop (Bottom to Tissues)
  const lungY = cy - 135 * scale;
  const tissueY = cy + 135 * scale;

  // Organic Anatomical Lungs silhouette (Paired curved lobes replacing geometric box)
  ctx.fillStyle = "rgba(56, 189, 248, 0.15)";
  ctx.strokeStyle = "#38bdf8";
  ctx.lineWidth = 1.5;

  // Right lung lobe
  ctx.beginPath();
  ctx.moveTo(cx - 12 * scale, lungY - 14 * scale);
  ctx.bezierCurveTo(cx - 28 * scale, lungY - 24 * scale, cx - 72 * scale, lungY - 18 * scale, cx - 68 * scale, lungY + 5 * scale);
  ctx.bezierCurveTo(cx - 64 * scale, lungY + 20 * scale, cx - 24 * scale, lungY + 20 * scale, cx - 10 * scale, lungY + 12 * scale);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Left lung lobe
  ctx.beginPath();
  ctx.moveTo(cx + 12 * scale, lungY - 14 * scale);
  ctx.bezierCurveTo(cx + 28 * scale, lungY - 24 * scale, cx + 72 * scale, lungY - 18 * scale, cx + 68 * scale, lungY + 5 * scale);
  ctx.bezierCurveTo(cx + 64 * scale, lungY + 20 * scale, cx + 24 * scale, lungY + 20 * scale, cx + 10 * scale, lungY + 12 * scale);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#38bdf8";
  ctx.font = "bold 9.5px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("🫁 LUNGS (O₂ Inflow & CO₂ Exhale)", cx, lungY + 1 * scale);

  // Body Tissues representation
  ctx.fillStyle = "rgba(244, 63, 94, 0.15)";
  ctx.strokeStyle = "#f43f5e";
  ctx.beginPath();
  ctx.roundRect(cx - 70 * scale, tissueY - 15 * scale, 140 * scale, 30 * scale, 12);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#f43f5e";
  ctx.fillText("💪 BODY TISSUES (Cellular Respiration)", cx, tissueY + 4 * scale);

  // Connecting Great Vessels (Vena Cava Blue, Aorta Red)
  ctx.lineWidth = 12 * scale;
  // Pulmonary Artery (RV to Lungs - Blue deoxygenated!)
  ctx.strokeStyle = "rgba(30, 64, 175, 0.7)";
  ctx.beginPath();
  ctx.moveTo(cx - 28 * scale, cy - 25 * scale);
  ctx.lineTo(cx - 28 * scale, lungY + 12 * scale);
  ctx.stroke();

  // Pulmonary Vein (Lungs to LA - Red oxygenated!)
  ctx.strokeStyle = "rgba(225, 29, 72, 0.7)";
  ctx.beginPath();
  ctx.moveTo(cx + 28 * scale, lungY + 12 * scale);
  ctx.lineTo(cx + 28 * scale, cy - 25 * scale);
  ctx.stroke();

  // Aorta (LV to Body - Red oxygenated!)
  ctx.strokeStyle = "rgba(225, 29, 72, 0.7)";
  ctx.beginPath();
  ctx.moveTo(cx + 25 * scale, cy + 30 * scale);
  ctx.lineTo(cx + 25 * scale, tissueY - 15 * scale);
  ctx.stroke();

  // Vena Cava (Body to RA - Blue deoxygenated!)
  ctx.strokeStyle = "rgba(30, 64, 175, 0.7)";
  ctx.beginPath();
  ctx.moveTo(cx - 25 * scale, tissueY - 15 * scale);
  ctx.lineTo(cx - 25 * scale, cy + 30 * scale);
  ctx.stroke();

  // Moving blood cells along vessels
  const cellSpeed = (bpm / 60) * 60;
  for (let b = 0; b < 6; b++) {
    const tBlue = (simTime * cellSpeed + b * 40) % (tissueY - lungY);
    ctx.fillStyle = "#60a5fa";
    ctx.beginPath();
    ctx.arc(cx - 26 * scale, lungY + 20 * scale + tBlue, 3.5 * scale, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#f87171";
    ctx.beginPath();
    ctx.arc(cx + 26 * scale, lungY + 20 * scale + tBlue, 3.5 * scale, 0, Math.PI * 2);
    ctx.fill();
  }

  // 2. Anatomical 4-Chambered Heart Muscle
  const heartW = 120 * scale * pumpFactor;
  const heartH = 110 * scale * pumpFactor;

  // Outer Myocardium Wall
  ctx.fillStyle = "#881337";
  ctx.strokeStyle = "#be123c";
  ctx.lineWidth = 4 * scale;
  ctx.beginPath();
  ctx.roundRect(cx - heartW / 2, cy - heartH / 2, heartW, heartH, 20);
  ctx.fill();
  ctx.stroke();

  // Central Muscular Septum
  ctx.fillStyle = "#4c0519";
  ctx.fillRect(cx - 4 * scale, cy - heartH / 2, 8 * scale, heartH);

  // Four Internal Chambers
  const chW = (heartW - 20 * scale) / 2;
  const chH = (heartH - 18 * scale) / 2;

  // Right Atrium (Deoxygenated Blue)
  ctx.fillStyle = isSystole ? "#1e3a8a" : "#1d4ed8";
  ctx.beginPath();
  ctx.roundRect(cx - heartW / 2 + 5 * scale, cy - heartH / 2 + 4 * scale, chW, chH, 10);
  ctx.fill();

  // Left Atrium (Oxygenated Red)
  ctx.fillStyle = isSystole ? "#991b1b" : "#dc2626";
  ctx.beginPath();
  ctx.roundRect(cx + 5 * scale, cy - heartH / 2 + 4 * scale, chW, chH, 10);
  ctx.fill();

  // Right Ventricle (Deoxygenated Blue)
  ctx.fillStyle = isSystole ? "#1e40af" : "#2563eb";
  ctx.beginPath();
  ctx.roundRect(cx - heartW / 2 + 5 * scale, cy + 4 * scale, chW, chH, 10);
  ctx.fill();

  // Left Ventricle (Oxygenated Red - Thicker Wall)
  ctx.fillStyle = isSystole ? "#b91c1c" : "#ef4444";
  ctx.beginPath();
  ctx.roundRect(cx + 5 * scale, cy + 4 * scale, chW, chH, 10);
  ctx.fill();

  // Atrioventricular Valves (Tricuspid & Bicuspid/Mitral)
  const valveAngle = isSystole ? 0 : 0.4; // Flaps snap shut during systole
  ctx.strokeStyle = "#fef08a";
  ctx.lineWidth = 2.5;

  // Tricuspid (Right side)
  ctx.beginPath();
  ctx.moveTo(cx - heartW / 2 + 15 * scale, cy + 2 * scale);
  ctx.lineTo(cx - 15 * scale, cy + 2 * scale + Math.sin(valveAngle) * 6);
  ctx.stroke();

  // Bicuspid / Mitral (Left side)
  ctx.beginPath();
  ctx.moveTo(cx + 15 * scale, cy + 2 * scale);
  ctx.lineTo(cx + heartW / 2 - 15 * scale, cy + 2 * scale + Math.sin(valveAngle) * 6);
  ctx.stroke();

  // Chamber Text Labels
  ctx.fillStyle = "#ffffff";
  ctx.font = `bold ${Math.round(9.5 * scale)}px sans-serif`;
  ctx.textAlign = "center";
  ctx.fillText("RA", cx - heartW / 4, cy - heartH / 4);
  ctx.fillText("LA", cx + heartW / 4, cy - heartH / 4);
  ctx.fillText("RV", cx - heartW / 4, cy + heartH / 4 + 4);
  ctx.fillText("LV", cx + heartW / 4, cy + heartH / 4 + 4);

  // Heartbeat Sound indicator (LUB / DUB)
  ctx.fillStyle = isSystole ? "#facc15" : "#38bdf8";
  ctx.font = "bold 12px sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(isSystole ? "💓 LUB (AV Valves Closed)" : "💙 DUB (SL Valves Closed)", 15, cy + heartH / 2 + 20);

  // 3. Live ECG Oscilloscope Screen (Right / Bottom)
  const ecgW = Math.min(220 * scale, width - cx - heartW / 2 - 25);
  if (ecgW > 110) {
    const ecgX = width - ecgW - 15;
    const ecgY = 25;
    const ecgH = 85 * scale;

    ctx.fillStyle = "rgba(6, 78, 59, 0.4)";
    ctx.strokeStyle = "#10b981";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(ecgX, ecgY, ecgW, ecgH, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#34d399";
    ctx.font = "bold 9px monospace";
    ctx.textAlign = "left";
    ctx.fillText(`LEAD II ECG: ${bpm} BPM`, ecgX + 8, ecgY + 14);

    // Continuous ECG trace
    ctx.strokeStyle = "#4ade80";
    ctx.lineWidth = 2;
    ctx.beginPath();
    const ecgMidY = ecgY + ecgH * 0.6;
    for (let x = 0; x < ecgW - 16; x++) {
      const phase = ((x / (ecgW - 16)) + simTime * (bpm / 60)) % 1.0;
      let dy = 0;
      if (phase > 0.1 && phase < 0.2) dy = -Math.sin((phase - 0.1) * 10 * Math.PI) * 5; // P wave
      else if (phase > 0.25 && phase < 0.28) dy = 4; // Q wave
      else if (phase >= 0.28 && phase < 0.33) dy = -25; // R peak!
      else if (phase >= 0.33 && phase < 0.36) dy = 6; // S wave
      else if (phase > 0.5 && phase < 0.65) dy = -Math.sin((phase - 0.5) * 6.6 * Math.PI) * 7; // T wave

      const px = ecgX + 8 + x;
      const py = ecgMidY + dy;
      if (x === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }

  ctx.restore();
}
