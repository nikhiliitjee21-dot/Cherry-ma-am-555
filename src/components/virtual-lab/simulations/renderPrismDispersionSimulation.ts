export function renderPrismDispersionSimulation(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  params: Record<string, number>,
  simTime: number
) {
  const iAngleDeg = params.incidenceAngle ?? 48;
  const pAngleDeg = params.prismAngle ?? 60;
  const isWhiteLight = (params.lightMode ?? 1) === 1;

  const cx = width * 0.44;
  const cy = height * 0.52;
  const prismSize = Math.min(170, width * 0.28);

  ctx.save();

  // 1. Triangular Glass Prism (Equilateral)
  const topPoint = { x: cx, y: cy - prismSize * 0.75 };
  const leftPoint = { x: cx - prismSize * 0.65, y: cy + prismSize * 0.5 };
  const rightPoint = { x: cx + prismSize * 0.65, y: cy + prismSize * 0.5 };

  // Glass Translucent Body
  const glassGrad = ctx.createLinearGradient(leftPoint.x, topPoint.y, rightPoint.x, rightPoint.y);
  glassGrad.addColorStop(0, "rgba(56, 189, 248, 0.12)");
  glassGrad.addColorStop(0.5, "rgba(129, 140, 248, 0.22)");
  glassGrad.addColorStop(1, "rgba(56, 189, 248, 0.15)");

  ctx.fillStyle = glassGrad;
  ctx.beginPath();
  ctx.moveTo(topPoint.x, topPoint.y);
  ctx.lineTo(leftPoint.x, leftPoint.y);
  ctx.lineTo(rightPoint.x, rightPoint.y);
  ctx.closePath();
  ctx.fill();

  // Glass Edge Glow
  ctx.strokeStyle = "rgba(125, 211, 252, 0.75)";
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Prism Angle label at apex
  ctx.fillStyle = "#38bdf8";
  ctx.font = "bold 10px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(`A = ${pAngleDeg}°`, topPoint.x, topPoint.y - 12);

  // 2. Incident Light Source (Slit / Flashlight on Left)
  const sourceX = 35;
  const sourceY = cy - 20;
  const hitX = cx - prismSize * 0.32;
  const hitY = cy - 10;

  // Lamp Box
  ctx.fillStyle = "#334155";
  ctx.fillRect(sourceX - 25, sourceY - 14, 25, 28);
  ctx.fillStyle = isWhiteLight ? "#ffffff" : "#22c55e";
  ctx.beginPath();
  ctx.arc(sourceX, sourceY, 6, 0, Math.PI * 2);
  ctx.fill();

  // Incident Beam
  ctx.strokeStyle = isWhiteLight ? "#ffffff" : "#22c55e";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(sourceX, sourceY);
  ctx.lineTo(hitX, hitY);
  ctx.stroke();

  // Incident beam label
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 10px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(isWhiteLight ? "White Light Beam" : "Green Laser Ray", (sourceX + hitX) / 2, hitY - 14);

  // 3. Dispersion Spectrum inside and exiting the prism
  const colors = isWhiteLight
    ? [
        { name: "Red (R)", hex: "#ef4444", shift: 0 },
        { name: "Orange (O)", hex: "#f97316", shift: 4 },
        { name: "Yellow (Y)", hex: "#facc15", shift: 8 },
        { name: "Green (G)", hex: "#22c55e", shift: 12 },
        { name: "Blue (B)", hex: "#06b6d4", shift: 16 },
        { name: "Indigo (I)", hex: "#3b82f6", shift: 20 },
        { name: "Violet (V)", hex: "#a855f7", shift: 24 },
      ]
    : [{ name: "Green (532nm)", hex: "#22c55e", shift: 12 }];

  const screenX = width - 45;

  colors.forEach((c, idx) => {
    // Internal refraction to right face
    const internalX = cx + prismSize * 0.28;
    const internalY = cy - 18 + c.shift * 0.9;

    ctx.strokeStyle = c.hex;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(hitX, hitY);
    ctx.lineTo(internalX, internalY);
    ctx.stroke();

    // Emergent ray to observation screen
    const screenY = cy - 40 + idx * 16 + (iAngleDeg - 48) * 0.8;
    ctx.beginPath();
    ctx.moveTo(internalX, internalY);
    ctx.lineTo(screenX, screenY);
    ctx.stroke();

    // Spectrum spot on screen
    ctx.fillStyle = c.hex;
    ctx.fillRect(screenX, screenY - 5, 8, 10);

    // Color name label
    ctx.font = "9px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(c.name, screenX - 65, screenY + 3);
  });

  // 4. White Observation Screen on the right
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(screenX + 8, cy - 60, 6, 140);
  ctx.fillStyle = "#94a3b8";
  ctx.font = "bold 9px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("SCREEN", screenX + 11, cy + 96);

  ctx.restore();
}
