export function renderPythagorasSimulation(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  params: Record<string, number>,
  simTime: number
) {
  const a = Math.max(3, Math.min(12, Math.round(params.sideA ?? 6)));
  const b = Math.max(3, Math.min(12, Math.round(params.sideB ?? 8)));
  const proofMode = Math.round(params.dissectProof ?? 1);

  const c = Math.sqrt(a * a + b * b);
  const isTriplet = Math.abs(c - Math.round(c)) < 1e-4;

  ctx.save();

  // Unit scale to fit all 3 squares neatly inside the canvas
  const totalSpan = a + b + c;
  const scale = Math.min(width, height) / (totalSpan * 1.05 + 8);

  const cx = width * 0.44;
  const cy = height * 0.52;

  const aLen = a * scale;
  const bLen = b * scale;
  const cLen = c * scale;
  const theta = Math.atan2(b, a);

  // Triangle vertices:
  // Right Angle corner at O(cx, cy)
  // Vertex A on horizontal base: (cx + aLen, cy)
  // Vertex B on vertical altitude: (cx, cy - bLen)
  const oX = cx;
  const oY = cy;
  const aX = cx + aLen;
  const aY = cy;
  const bX = cx;
  const bY = cy - bLen;

  // 1. Square on Base (a x a, below horizontal leg)
  ctx.fillStyle = "rgba(59, 130, 246, 0.25)";
  ctx.strokeStyle = "#3b82f6";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.rect(oX, oY, aLen, aLen);
  ctx.fill();
  ctx.stroke();

  // Grid unit tiles inside Square A if mode 1
  if (proofMode === 1 && a <= 10) {
    ctx.strokeStyle = "rgba(59, 130, 246, 0.4)";
    ctx.lineWidth = 1;
    for (let i = 1; i < a; i++) {
      const gx = oX + i * scale;
      const gy = oY + i * scale;
      ctx.beginPath();
      ctx.moveTo(gx, oY);
      ctx.lineTo(gx, oY + aLen);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(oX, gy);
      ctx.lineTo(oX + aLen, gy);
      ctx.stroke();
    }
  }

  // Label for Square A
  ctx.fillStyle = "#60a5fa";
  ctx.font = "bold 11px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(`a² = ${a * a}`, oX + aLen / 2, oY + aLen / 2 + 4);

  // 2. Square on Altitude (b x b, left of vertical leg)
  ctx.fillStyle = "rgba(16, 185, 129, 0.25)";
  ctx.strokeStyle = "#10b981";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.rect(oX - bLen, bY, bLen, bLen);
  ctx.fill();
  ctx.stroke();

  // Grid unit tiles inside Square B
  if (proofMode === 1 && b <= 10) {
    ctx.strokeStyle = "rgba(16, 185, 129, 0.4)";
    ctx.lineWidth = 1;
    for (let i = 1; i < b; i++) {
      const gx = oX - bLen + i * scale;
      const gy = bY + i * scale;
      ctx.beginPath();
      ctx.moveTo(gx, bY);
      ctx.lineTo(gx, bY + bLen);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(oX - bLen, gy);
      ctx.lineTo(oX, gy);
      ctx.stroke();
    }
  }

  // Label for Square B
  ctx.fillStyle = "#34d399";
  ctx.font = "bold 11px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(`b² = ${b * b}`, oX - bLen / 2, bY + bLen / 2 + 4);

  // 3. Square on Hypotenuse (c x c, constructed outward along hypotenuse)
  ctx.save();
  ctx.translate(aX, aY);
  ctx.rotate(-Math.PI + theta);

  ctx.fillStyle = "rgba(245, 158, 11, 0.22)";
  ctx.strokeStyle = "#f59e0b";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.rect(0, 0, cLen, cLen);
  ctx.fill();
  ctx.stroke();

  // Grid tiles inside Square C if integer
  if (proofMode === 1 && isTriplet && Math.round(c) <= 10) {
    const cInt = Math.round(c);
    ctx.strokeStyle = "rgba(245, 158, 11, 0.35)";
    ctx.lineWidth = 1;
    for (let i = 1; i < cInt; i++) {
      const gx = i * scale;
      const gy = i * scale;
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, cLen);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(cLen, gy);
      ctx.stroke();
    }
  }

  // Hypotenuse square center label
  ctx.fillStyle = "#fbbf24";
  ctx.font = "bold 12px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(`c² = ${a * a + b * b}`, cLen / 2, cLen / 2 + 4);
  ctx.restore();

  // 4. Central Right-Angled Triangle
  ctx.fillStyle = "rgba(255, 255, 255, 0.1)";
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(oX, oY);
  ctx.lineTo(aX, aY);
  ctx.lineTo(bX, bY);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Right-angle 90° square marker at corner O
  const raSize = Math.max(10, 14 * (scale / 20));
  ctx.strokeStyle = "#facc15";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.rect(oX, oY - raSize, raSize, raSize);
  ctx.stroke();

  // Side length labels
  ctx.fillStyle = "#60a5fa";
  ctx.font = "bold 12px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(`a = ${a}`, oX + aLen / 2, oY - 6);

  ctx.fillStyle = "#34d399";
  ctx.fillText(`b = ${b}`, oX + 16, bY + bLen / 2);

  ctx.fillStyle = "#fbbf24";
  ctx.fillText(`c = ${c.toFixed(2)}`, (aX + bX) / 2 + 16, (aY + bY) / 2 - 10);

  // 5. Area Conservation Animated Stream in Mode 2
  if (proofMode === 2) {
    const flowT = (simTime * 1.5) % 1.0;
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);

    // Flow from A to C
    ctx.beginPath();
    ctx.moveTo(oX + aLen / 2, oY + aLen / 2);
    ctx.lineTo(oX + aLen / 2 + (aX - oX) * flowT, oY - (bLen * 0.5) * flowT);
    ctx.stroke();

    // Flow from B to C
    ctx.beginPath();
    ctx.moveTo(oX - bLen / 2, bY + bLen / 2);
    ctx.lineTo(oX - bLen / 2 + (aLen * 0.5) * flowT, bY + (bLen * 0.5) * flowT);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // 6. Header HUD Card
  ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
  ctx.strokeStyle = "#3b82f6";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(14, 14, Math.min(width - 28, 290), 70, 8);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 13px monospace";
  ctx.fillText(`a² + b² = c²`, 24, 34);

  ctx.fillStyle = "#93c5fd";
  ctx.font = "11px monospace";
  ctx.fillText(`${a}² + ${b}² = ${a * a} + ${b * b} = ${a * a + b * b} = (${c.toFixed(2)})²`, 24, 50);

  ctx.fillStyle = isTriplet ? "#34d399" : "#fbbf24";
  ctx.font = "bold 10px sans-serif";
  ctx.fillText(
    isTriplet ? `✨ Pythagorean Triplet: (${a}, ${b}, ${Math.round(c)})` : `Hypotenuse c = √(${a * a + b * b}) ≈ ${c.toFixed(3)}`,
    24,
    66
  );

  ctx.restore();
}
