export function renderPhotosynthesisSimulation(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  params: Record<string, number>,
  simTime: number
) {
  const light = params.lightIntensity || 75;
  const temp = params.temperature || 25;

  const membraneY = height * 0.52;
  const stromaY = height * 0.25;
  const lumenY = height * 0.78;

  ctx.save();

  // 1. Compartment Backgrounds
  // Stroma (Top - Light Green)
  ctx.fillStyle = "rgba(16, 185, 129, 0.08)";
  ctx.fillRect(0, 0, width, membraneY - 25);
  ctx.fillStyle = "#10b981";
  ctx.font = "bold 12px sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("STROMA (Low H⁺ Concentration / High pH ≈ 8.0)", 20, 30);

  // Thylakoid Lumen (Bottom - Dark Green)
  ctx.fillStyle = "rgba(5, 150, 105, 0.18)";
  ctx.fillRect(0, membraneY + 25, width, height - (membraneY + 25));
  ctx.fillStyle = "#34d399";
  ctx.fillText("THYLAKOID LUMEN (High H⁺ Proton Reservoir / Low pH ≈ 5.5)", 20, height - 20);

  // 2. Lipid Bilayer Membrane
  ctx.fillStyle = "#0f3a2f";
  ctx.strokeStyle = "#059669";
  ctx.lineWidth = 2;
  ctx.fillRect(0, membraneY - 22, width, 44);
  ctx.strokeRect(0, membraneY - 22, width, 44);

  // Lipid head circles
  ctx.fillStyle = "#10b981";
  for (let x = 10; x < width; x += 16) {
    ctx.beginPath(); ctx.arc(x, membraneY - 20, 4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x, membraneY + 20, 4, 0, Math.PI * 2); ctx.fill();
  }

  // 3. Protein Complexes along Membrane
  const ps2X = width * 0.22;
  const cytX = width * 0.44;
  const ps1X = width * 0.65;
  const atpX = width * 0.85;

  // PS II (P680)
  ctx.fillStyle = "#047857";
  ctx.strokeStyle = "#34d399";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(ps2X - 32, membraneY - 35, 64, 70, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 11px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("PS II", ps2X, membraneY - 5);
  ctx.fillText("P680", ps2X, membraneY + 12);

  // Incoming Photons (Yellow Energy Beams)
  const photonBeamCount = Math.round(light / 20);
  ctx.strokeStyle = "#fbbf24";
  ctx.lineWidth = 2;
  ctx.shadowColor = "#fbbf24";
  ctx.shadowBlur = 8;
  for (let p = 0; p < photonBeamCount; p++) {
    const py = ((simTime * 80 + p * 35) % (membraneY - 40));
    ctx.beginPath();
    ctx.moveTo(ps2X - 15 + p * 10, py);
    ctx.lineTo(ps2X - 5 + p * 10, py + 15);
    ctx.stroke();
  }
  ctx.shadowBlur = 0;

  // Cytochrome b6f
  ctx.fillStyle = "#1e3a8a";
  ctx.strokeStyle = "#60a5fa";
  ctx.beginPath();
  ctx.roundRect(cytX - 26, membraneY - 30, 52, 60, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#ffffff";
  ctx.fillText("Cyt b₆f", cytX, membraneY + 4);

  // PS I (P700)
  ctx.fillStyle = "#047857";
  ctx.strokeStyle = "#34d399";
  ctx.beginPath();
  ctx.roundRect(ps1X - 30, membraneY - 35, 60, 70, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#ffffff";
  ctx.fillText("PS I", ps1X, membraneY - 5);
  ctx.fillText("P700", ps1X, membraneY + 12);

  // ATP Synthase Rotary Engine
  ctx.fillStyle = "#b45309";
  ctx.strokeStyle = "#f59e0b";
  ctx.beginPath();
  ctx.roundRect(atpX - 28, membraneY - 45, 56, 90, 10);
  ctx.fill();
  ctx.stroke();

  // Spinning Rotor Head in Stroma
  const rotorAngle = simTime * 4.0;
  ctx.save();
  ctx.translate(atpX, membraneY - 50);
  ctx.rotate(rotorAngle);
  ctx.fillStyle = "#fbbf24";
  ctx.fillRect(-16, -6, 32, 12);
  ctx.fillRect(-6, -16, 12, 32);
  ctx.restore();

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 9px sans-serif";
  ctx.fillText("ATP Synthase", atpX, membraneY + 18);

  // 4. Photolysis (Water Splitting) Reaction at PS II bottom
  ctx.fillStyle = "#38bdf8";
  ctx.font = "bold 10px sans-serif";
  ctx.fillText("2H₂O → O₂ + 4H⁺ + 4e⁻", ps2X, membraneY + 52);

  // 5. Electron Traveling Particles (Glowing Yellow e⁻)
  const eStep = (simTime * 120) % (ps1X - ps2X + 60);
  ctx.fillStyle = "#fde047";
  ctx.shadowColor = "#fde047";
  ctx.shadowBlur = 10;
  ctx.beginPath();
  ctx.arc(ps2X + eStep, membraneY - 15 + Math.sin(simTime * 8) * 6, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  // 6. Protons (H⁺) accumulating in Lumen & Flowing through ATP Synthase
  const protonCount = 14;
  ctx.fillStyle = "#ec4899";
  for (let i = 0; i < protonCount; i++) {
    const hx = 60 + ((i * 65 + simTime * 25) % (width - 120));
    const hy = membraneY + 35 + Math.sin(i * 2 + simTime * 3) * 16;
    ctx.beginPath();
    ctx.arc(hx, hy, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 8px sans-serif";
    ctx.fillText("H⁺", hx, hy + 3);
    ctx.fillStyle = "#ec4899";
  }

  // ATP Generation Output Callout
  ctx.fillStyle = "#fbbf24";
  ctx.font = "bold 12px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("⚡ ADP + Pi ➔ ATP (Produced)", atpX, membraneY - 70);

  ctx.restore();
}
