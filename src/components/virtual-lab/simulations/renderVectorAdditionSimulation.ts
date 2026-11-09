export function renderVectorAdditionSimulation(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  params: Record<string, number>,
  simTime: number
) {
  ctx.save();
  const magA = params.vectorAMag ?? params.magA ?? 50;
  const angADeg = params.vectorAAngle ?? params.angleA ?? 0;
  const magB = params.vectorBMag ?? params.magB ?? 45;
  const angBDeg = params.vectorBAngle ?? params.angleB ?? 60;

  const radA = (angADeg * Math.PI) / 180;
  const radB = (angBDeg * Math.PI) / 180;

  const Ax = magA * Math.cos(radA);
  const Ay = magA * Math.sin(radA);
  const Bx = magB * Math.cos(radB);
  const By = magB * Math.sin(radB);

  const Rx = Ax + Bx;
  const Ry = Ay + By;
  const magR = Math.sqrt(Rx * Rx + Ry * Ry);
  const angRDeg = ((Math.atan2(Ry, Rx) * 180) / Math.PI + 360) % 360;

  const originX = width * 0.38;
  const originY = height * 0.62;
  const scale = Math.min(width, height) / 220;

  // Grid / axes
  ctx.strokeStyle = "rgba(148, 163, 184, 0.25)";
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(20, originY);
  ctx.lineTo(width - 20, originY);
  ctx.moveTo(originX, 20);
  ctx.lineTo(originX, height - 20);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = "rgba(148, 163, 184, 0.6)";
  ctx.font = "bold 11px sans-serif";
  ctx.fillText("+X", width - 30, originY - 6);
  ctx.fillText("+Y", originX + 8, 30);
  ctx.fillText("O", originX - 16, originY + 16);

  const ptA = { x: originX + Ax * scale, y: originY - Ay * scale };
  const ptB_from_O = { x: originX + Bx * scale, y: originY - By * scale };
  const ptR = { x: originX + Rx * scale, y: originY - Ry * scale };

  // Parallelogram ghost lines
  ctx.strokeStyle = "rgba(244, 63, 94, 0.35)";
  ctx.lineWidth = 1.5;
  ctx.setLineDash([5, 5]);
  ctx.beginPath();
  ctx.moveTo(originX, originY);
  ctx.lineTo(ptB_from_O.x, ptB_from_O.y);
  ctx.lineTo(ptR.x, ptR.y);
  ctx.moveTo(ptA.x, ptA.y);
  ctx.lineTo(ptR.x, ptR.y);
  ctx.stroke();
  ctx.setLineDash([]);

  const drawVectorArrow = (fromX: number, fromY: number, toX: number, toY: number, color: string, widthLine: number, label: string) => {
    const headLen = 12;
    const dx = toX - fromX;
    const dy = toY - fromY;
    const angle = Math.atan2(dy, dx);

    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = widthLine;

    ctx.beginPath();
    ctx.moveTo(fromX, fromY);
    ctx.lineTo(toX, toY);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(toX, toY);
    ctx.lineTo(toX - headLen * Math.cos(angle - Math.PI / 6), toY - headLen * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(toX - headLen * Math.cos(angle + Math.PI / 6), toY - headLen * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fill();

    const midX = (fromX + toX) / 2;
    const midY = (fromY + toY) / 2;
    ctx.font = "bold 12px sans-serif";
    ctx.fillText(label, midX - 8, midY - 10);
  };

  drawVectorArrow(originX, originY, ptA.x, ptA.y, "#38bdf8", 3, `A⃗ (${magA.toFixed(0)})`);
  drawVectorArrow(ptA.x, ptA.y, ptR.x, ptR.y, "#f43f5e", 3, `B⃗ (${magB.toFixed(0)})`);

  ctx.shadowColor = "#10b981";
  ctx.shadowBlur = 8;
  drawVectorArrow(originX, originY, ptR.x, ptR.y, "#10b981", 4, `R⃗ = A⃗ + B⃗ (${magR.toFixed(1)})`);
  ctx.shadowBlur = 0;

  // Angle arc for Resultant
  ctx.strokeStyle = "rgba(16, 185, 129, 0.6)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(originX, originY, 32, -((angRDeg * Math.PI) / 180), 0);
  ctx.stroke();

  // HUD Card
  ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
  ctx.strokeStyle = "#10b981";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(14, 14, Math.min(width - 28, 320), 74, 8);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 13px sans-serif";
  ctx.fillText("Vector Addition: Head-to-Tail Law", 24, 34);

  ctx.fillStyle = "#10b981";
  ctx.font = "bold 11px monospace";
  ctx.fillText(`|R⃗| = ${magR.toFixed(1)} units  |  θ_R = ${angRDeg.toFixed(1)}°`, 24, 52);

  ctx.fillStyle = "#94a3b8";
  ctx.font = "10px sans-serif";
  ctx.fillText(`A = (${Ax.toFixed(1)}, ${Ay.toFixed(1)}) | B = (${Bx.toFixed(1)}, ${By.toFixed(1)}) | R = (${Rx.toFixed(1)}, ${Ry.toFixed(1)})`, 24, 68);

  ctx.restore();
}
