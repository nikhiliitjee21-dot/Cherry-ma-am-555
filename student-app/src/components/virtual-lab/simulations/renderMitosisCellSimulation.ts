/**
 * renderMitosisCellSimulation.ts
 * Interactive 2D Mitosis Cell Division Simulation (Prophase -> Metaphase -> Anaphase -> Telophase)
 * Shows centrioles, spindle fibers, sister chromatids separating, and cleavage furrow.
 */
export function renderMitosisCellSimulation(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  params: Record<string, number>,
  simTime: number
) {
  const centerX = width / 2;
  const centerY = height * 0.52;

  // Extract params
  const pKeys = Object.keys(params);
  // Stage Progress: 0-25% Prophase, 25-50% Metaphase, 50-75% Anaphase, 75-100% Telophase
  const stageRaw = params.mitosisPhase ?? params.stageProgress ?? params[pKeys[0]] ?? 50;
  const stage = (stageRaw + (simTime * 6) % 100) % 100;
  const spindleTension = params.spindleTension ?? params[pKeys[1]] ?? 65;

  ctx.save();

  // Determine stage name & color
  let phaseName = "Metaphase (Equatorial Plate)";
  let phaseColor = "#38bdf8";
  if (stage < 25) {
    phaseName = "Prophase (Chromatin Condensation)";
    phaseColor = "#f59e0b";
  } else if (stage < 50) {
    phaseName = "Metaphase (Equatorial Alignment)";
    phaseColor = "#38bdf8";
  } else if (stage < 75) {
    phaseName = "Anaphase (Sister Chromatid Disjunction)";
    phaseColor = "#10b981";
  } else {
    phaseName = "Telophase & Cytokinesis (Furrow Pinching)";
    phaseColor = "#ec4899";
  }

  // 1. Cell Membrane (Elongates and pinches in Anaphase/Telophase)
  const isFurrow = stage >= 60;
  const furrowDepth = isFurrow ? ((stage - 60) / 40) * 28 : 0;
  const cellRadiusX = 110 + (isFurrow ? 25 : 0);
  const cellRadiusY = 70 - furrowDepth * 0.4;

  ctx.fillStyle = "rgba(30, 41, 59, 0.75)";
  ctx.strokeStyle = "#4ade80";
  ctx.lineWidth = 2.5;

  ctx.beginPath();
  if (isFurrow && furrowDepth > 5) {
    // Pinched dumbbell shape for telophase
    ctx.ellipse(centerX - cellRadiusX * 0.45, centerY, cellRadiusX * 0.48, cellRadiusY, 0, 0, Math.PI * 2);
    ctx.ellipse(centerX + cellRadiusX * 0.45, centerY, cellRadiusX * 0.48, cellRadiusY, 0, 0, Math.PI * 2);
  } else {
    ctx.ellipse(centerX, centerY, cellRadiusX, cellRadiusY, 0, 0, Math.PI * 2);
  }
  ctx.fill();
  ctx.stroke();

  // 2. Centrosomes / Centrioles (Left & Right Poles)
  const poleLX = centerX - cellRadiusX * 0.75;
  const poleRX = centerX + cellRadiusX * 0.75;

  ctx.fillStyle = "#f59e0b";
  ctx.beginPath();
  ctx.arc(poleLX, centerY, 5, 0, Math.PI * 2);
  ctx.arc(poleRX, centerY, 5, 0, Math.PI * 2);
  ctx.fill();

  // 3. Spindle Fibers (Microtubules)
  ctx.strokeStyle = "rgba(56, 189, 248, 0.35)";
  ctx.lineWidth = 1;
  const chromatidPairs = 4;

  for (let i = 0; i < chromatidPairs; i++) {
    const yOff = (i - (chromatidPairs - 1) / 2) * 26;
    let sepDist = 0;

    if (stage >= 50 && stage < 75) {
      sepDist = ((stage - 50) / 25) * 50; // Pulling apart in Anaphase
    } else if (stage >= 75) {
      sepDist = 50 + ((stage - 75) / 25) * 20; // Arrived at poles in Telophase
    }

    const chrLX = centerX - sepDist;
    const chrRX = centerX + sepDist;

    // Spindle lines from poles to chromosomes
    ctx.beginPath();
    ctx.moveTo(poleLX, centerY);
    ctx.lineTo(chrLX, centerY + yOff);
    ctx.moveTo(poleRX, centerY);
    ctx.lineTo(chrRX, centerY + yOff);
    ctx.stroke();

    // 4. Chromosomes (V-shaped centromeres during Anaphase)
    const drawChromatid = (x: number, y: number, isLeft: boolean) => {
      ctx.fillStyle = i % 2 === 0 ? "#f43f5e" : "#818cf8";
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1;

      ctx.beginPath();
      if (sepDist > 10) {
        // V-shaped pulling toward pole
        const apexDir = isLeft ? -8 : 8;
        ctx.moveTo(x + apexDir, y);
        ctx.lineTo(x - apexDir, y - 7);
        ctx.lineTo(x - apexDir, y + 7);
      } else {
        // X-shaped sister chromatid pair on metaphase plate
        ctx.arc(x, y - 5, 3.5, 0, Math.PI * 2);
        ctx.arc(x, y + 5, 3.5, 0, Math.PI * 2);
      }
      ctx.fill();
      ctx.stroke();
    };

    drawChromatid(chrLX, centerY + yOff, true);
    drawChromatid(chrRX, centerY + yOff, false);
  }

  // 5. HUD Telemetry Card
  ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
  ctx.strokeStyle = phaseColor;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(14, 12, 250, 48, 8);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.fillStyle = phaseColor;
  ctx.font = "bold 11px monospace";
  ctx.fillText(phaseName, 22, 28);
  ctx.fillStyle = "#94a3b8";
  ctx.fillText(`Chromosomes: 2n = 4 | Spindle: ${spindleTension}%`, 22, 45);

  ctx.restore();
}
