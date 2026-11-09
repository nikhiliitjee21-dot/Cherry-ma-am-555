export function renderPhotoelectricSimulation(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  params: Record<string, number>,
  simTime: number
) {
  const wavelength = Math.max(200, Math.min(750, params.wavelength ?? 380));
  const intensity = Math.max(10, Math.min(100, params.intensity ?? 60));
  const voltage = params.stoppingVoltage ?? 0.0;
  const targetIdx = Math.max(1, Math.min(4, Math.round(params.targetMetal ?? 2)));

  // Target metals work function Φ₀ in eV
  const metals = [
    { name: "Cesium (Cs)", phi0: 2.14, color: "#d8b4fe" },
    { name: "Sodium (Na)", phi0: 2.75, color: "#cbd5e1" },
    { name: "Zinc (Zn)", phi0: 4.31, color: "#94a3b8" },
    { name: "Copper (Cu)", phi0: 4.70, color: "#f59e0b" },
  ];
  const metal = metals[targetIdx - 1];

  // Photon energy: E = 1240 / lambda eV
  const photonE = 1240 / wavelength;
  const isAboveThreshold = photonE > metal.phi0;
  const maxKE = isAboveThreshold ? photonE - metal.phi0 : 0;
  const stoppingPotential = maxKE; // in Volts

  // Photocurrent calculation:
  let photocurrent = 0;
  if (isAboveThreshold) {
    if (voltage < -stoppingPotential) {
      photocurrent = 0; // completely turned back by retarding potential
    } else {
      const satCurrent = (intensity / 100) * 1.5; // max saturation current in mA
      const vDiff = voltage - (-stoppingPotential);
      photocurrent = Math.min(satCurrent, satCurrent * Math.sqrt(vDiff / (stoppingPotential + 1.0)));
    }
  }

  // Wavelength to RGB color mapping
  const getWavelengthColor = (wl: number) => {
    if (wl < 380) return "#c084fc"; // UV Violet
    if (wl < 450) return "#818cf8"; // Violet-Blue
    if (wl < 495) return "#38bdf8"; // Cyan
    if (wl < 570) return "#4ade80"; // Green
    if (wl < 590) return "#facc15"; // Yellow
    if (wl < 620) return "#fb923c"; // Orange
    return "#f87171"; // Red
  };
  const beamColor = getWavelengthColor(wavelength);

  ctx.save();

  const centerX = width * 0.5;
  const centerY = height * 0.44;

  // 1. Evacuated Quartz Tube Envelope
  const tubeW = Math.min(width - 50, 310);
  const tubeH = 110;
  const tubeX = centerX - tubeW / 2;
  const tubeY = centerY - tubeH / 2;

  // Glass background with subtle glow
  ctx.fillStyle = "rgba(15, 23, 42, 0.75)";
  ctx.strokeStyle = "rgba(148, 163, 184, 0.4)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(tubeX, tubeY, tubeW, tubeH, 20);
  ctx.fill();
  ctx.stroke();

  // Vacuum tube quartz reflection highlight
  ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(tubeX + 15, tubeY + 8);
  ctx.lineTo(tubeX + tubeW - 15, tubeY + 8);
  ctx.stroke();

  // 2. Photosensitive Cathode (Emitter Plate) & Anode (Collector Plate)
  const plateW = 10;
  const plateH = 70;
  const cathodeX = tubeX + 45;
  const anodeX = tubeX + tubeW - 45;
  const plateY = centerY - plateH / 2;

  // Cathode plate
  ctx.fillStyle = metal.color;
  ctx.fillRect(cathodeX, plateY, plateW, plateH);
  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 1;
  ctx.strokeRect(cathodeX, plateY, plateW, plateH);

  // Anode plate
  ctx.fillStyle = "#94a3b8";
  ctx.fillRect(anodeX - plateW, plateY, plateW, plateH);
  ctx.strokeRect(anodeX - plateW, plateY, plateW, plateH);

  // Plate Labels
  ctx.fillStyle = "#cbd5e1";
  ctx.font = "bold 9px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("Cathode (-)", cathodeX + plateW / 2, plateY - 8);
  ctx.fillText(`${metal.name}`, cathodeX + plateW / 2, plateY + plateH + 12);
  ctx.fillText("Anode (+)", anodeX - plateW / 2, plateY - 8);

  // 3. Incident Monochromatic Light Beam shining through quartz window onto cathode
  const lightSourceX = tubeX - 10;
  const lightSourceY = tubeY - 30;

  ctx.strokeStyle = beamColor;
  ctx.lineWidth = (intensity / 100) * 8 + 2;
  ctx.shadowColor = beamColor;
  ctx.shadowBlur = 10;
  ctx.beginPath();
  ctx.moveTo(lightSourceX, lightSourceY);
  ctx.lineTo(cathodeX + 2, centerY);
  ctx.stroke();
  ctx.shadowBlur = 0;

  // Incident Photon Wave Packets
  const photonCount = Math.round((intensity / 100) * 5) + 2;
  for (let p = 0; p < photonCount; p++) {
    const tP = ((p / photonCount) + simTime * 1.5) % 1.0;
    const px = lightSourceX + tP * (cathodeX - lightSourceX);
    const py = lightSourceY + tP * (centerY - lightSourceY);

    ctx.fillStyle = beamColor;
    ctx.beginPath();
    ctx.arc(px, py + Math.sin(tP * Math.PI * 8) * 3, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // 4. Ejected Photoelectrons in Transit
  if (isAboveThreshold && maxKE > 0) {
    const electronCount = Math.round((intensity / 100) * 14) + 4;
    const electronSpeed = Math.sqrt(maxKE) * 0.8; // v proportional to sqrt(KE)

    for (let e = 0; e < electronCount; e++) {
      const ePhase = ((e / electronCount) + simTime * electronSpeed) % 1.0;
      const progress = ePhase;

      // Retarding potential decelerates or reverses electrons
      let eX = cathodeX + plateW + progress * (anodeX - cathodeX - plateW);
      if (voltage < 0) {
        const turnBackPoint = Math.max(0.1, 1.0 - Math.abs(voltage) / (stoppingPotential + 0.01));
        if (progress > turnBackPoint) {
          // Electron reflected back by retarding electric field
          eX = cathodeX + plateW + (turnBackPoint - (progress - turnBackPoint)) * (anodeX - cathodeX - plateW);
        }
      }

      const eY = plateY + 8 + ((e * 17) % (plateH - 16));

      ctx.fillStyle = "#38bdf8";
      ctx.shadowColor = "#0284c7";
      ctx.shadowBlur = 6;
      ctx.beginPath();
      ctx.arc(eX, eY, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  // 5. External Circuit with DC Voltage & Microammeter
  const circuitBotY = centerY + tubeH / 2 + 35;
  ctx.strokeStyle = "#64748b";
  ctx.lineWidth = 2;
  // Wires connecting cathode down to battery
  ctx.beginPath();
  ctx.moveTo(cathodeX + plateW / 2, plateY + plateH);
  ctx.lineTo(cathodeX + plateW / 2, circuitBotY);
  ctx.lineTo(centerX - 40, circuitBotY);
  ctx.stroke();

  // Wires connecting anode down to microammeter and battery
  ctx.beginPath();
  ctx.moveTo(anodeX - plateW / 2, plateY + plateH);
  ctx.lineTo(anodeX - plateW / 2, circuitBotY);
  ctx.lineTo(centerX + 40, circuitBotY);
  ctx.stroke();

  // Applied Voltage Battery Icon
  ctx.fillStyle = "#0f172a";
  ctx.strokeStyle = voltage < 0 ? "#f43f5e" : "#3b82f6";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(centerX - 40, circuitBotY - 14, 80, 28, 6);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 10px monospace";
  ctx.textAlign = "center";
  ctx.fillText(`V = ${voltage.toFixed(1)} V`, centerX, circuitBotY + 4);

  // Microammeter (Current indicator)
  const ammeterX = anodeX - plateW / 2;
  const ammeterY = circuitBotY - 18;
  ctx.fillStyle = "#0f172a";
  ctx.strokeStyle = "#38bdf8";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(ammeterX, ammeterY, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = photocurrent > 0 ? "#34d399" : "#94a3b8";
  ctx.font = "bold 8px monospace";
  ctx.fillText("μA", ammeterX, ammeterY + 3);

  // 6. Top Header HUD Card
  ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
  ctx.strokeStyle = "#a855f7";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(14, 14, Math.min(width - 28, 300), 74, 8);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 13px sans-serif";
  ctx.fillText(`Einstein Photoelectric: K_max = hν - Φ₀`, 24, 34);

  ctx.fillStyle = isAboveThreshold ? "#34d399" : "#f87171";
  ctx.font = "bold 11px monospace";
  ctx.fillText(
    `Photon hν = ${photonE.toFixed(2)} eV | Φ₀ = ${metal.phi0} eV | ${isAboveThreshold ? "EMISSION ACTIVE" : "E < Φ₀ (NO EMISSION)"}`,
    24,
    52
  );

  ctx.fillStyle = "#cbd5e1";
  ctx.font = "10px sans-serif";
  ctx.fillText(
    `K_max = ${maxKE.toFixed(2)} eV | Stopping V₀ = ${stoppingPotential.toFixed(2)} V | I = ${photocurrent.toFixed(2)} μA`,
    24,
    69
  );

  ctx.restore();
}
