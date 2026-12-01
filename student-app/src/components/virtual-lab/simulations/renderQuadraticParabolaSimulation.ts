export function renderQuadraticParabolaSimulation(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  params: Record<string, number>,
  simTime: number
) {
  const a = params.coeffA ?? 1;
  const b = params.coeffB ?? -2;
  const c = params.coeffC ?? -3;

  const isLinear = Math.abs(a) < 0.01;
  const D = b * b - 4 * a * c;
  const vertexX = isLinear ? 0 : -b / (2 * a);
  const vertexY = isLinear ? c : c - (b * b) / (4 * a);

  ctx.save();

  const originX = width * 0.5;
  const originY = height * 0.52;
  const scale = Math.min(width, height) / 24; // 1 unit in math = scale pixels

  // 1. Cartesian Grid & Axes
  const xMin = -11;
  const xMax = 11;
  const yMin = -10;
  const yMax = 10;

  // Grid lines
  ctx.strokeStyle = "rgba(100, 116, 139, 0.2)";
  ctx.lineWidth = 1;
  for (let x = xMin; x <= xMax; x++) {
    const px = originX + x * scale;
    ctx.beginPath();
    ctx.moveTo(px, originY + yMin * scale);
    ctx.lineTo(px, originY + yMax * scale);
    ctx.stroke();
  }
  for (let y = yMin; y <= yMax; y++) {
    const py = originY - y * scale;
    ctx.beginPath();
    ctx.moveTo(originX + xMin * scale, py);
    ctx.lineTo(originX + xMax * scale, py);
    ctx.stroke();
  }

  // Major Coordinate Axes X and Y
  ctx.strokeStyle = "#94a3b8";
  ctx.lineWidth = 2;
  // X Axis
  ctx.beginPath();
  ctx.moveTo(originX + xMin * scale - 10, originY);
  ctx.lineTo(originX + xMax * scale + 10, originY);
  ctx.stroke();
  // Y Axis
  ctx.beginPath();
  ctx.moveTo(originX, originY - yMax * scale - 10);
  ctx.lineTo(originX, originY - yMin * scale + 10);
  ctx.stroke();

  // Axis Labels & Unit Ticks
  ctx.fillStyle = "#cbd5e1";
  ctx.font = "9px monospace";
  ctx.textAlign = "center";
  for (let x = -10; x <= 10; x += 2) {
    if (x === 0) continue;
    const px = originX + x * scale;
    ctx.fillText(`${x}`, px, originY + 12);
  }
  ctx.textAlign = "right";
  for (let y = -8; y <= 8; y += 2) {
    if (y === 0) continue;
    const py = originY - y * scale;
    ctx.fillText(`${y}`, originX - 6, py + 3);
  }
  ctx.fillText("O", originX - 6, originY + 12);

  // 2. Axis of Symmetry (Dashed Rose Line)
  if (!isLinear) {
    const symPx = originX + vertexX * scale;
    ctx.strokeStyle = "rgba(244, 63, 94, 0.7)";
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(symPx, originY + yMin * scale);
    ctx.lineTo(symPx, originY + yMax * scale);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = "#fb7185";
    ctx.font = "bold 9px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`Axis: x = ${vertexX.toFixed(2)}`, symPx, originY - yMax * scale + 14);
  }

  // 3. Parabola Curve Path
  ctx.strokeStyle = "#818cf8";
  ctx.lineWidth = 3;
  ctx.shadowColor = "#6366f1";
  ctx.shadowBlur = 12;
  ctx.beginPath();

  let started = false;
  for (let x = xMin - 1; x <= xMax + 1; x += 0.1) {
    const yVal = a * x * x + b * x + c;
    const px = originX + x * scale;
    const py = originY - yVal * scale;

    if (py >= originY - (yMax + 4) * scale && py <= originY - (yMin - 4) * scale) {
      if (!started) {
        ctx.moveTo(px, py);
        started = true;
      } else {
        ctx.lineTo(px, py);
      }
    } else {
      started = false;
    }
  }
  ctx.stroke();
  ctx.shadowBlur = 0;

  // 4. Real Roots / X-Intercepts
  if (!isLinear) {
    if (D > 0) {
      const r1 = (-b - Math.sqrt(D)) / (2 * a);
      const r2 = (-b + Math.sqrt(D)) / (2 * a);
      [r1, r2].forEach((rVal, idx) => {
        const rpx = originX + rVal * scale;
        ctx.fillStyle = "#34d399";
        ctx.shadowColor = "#10b981";
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(rpx, originY, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.font = "bold 9.5px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(`x${idx + 1} = ${rVal.toFixed(2)}`, rpx, originY + (rVal >= 0 ? 24 : -14));
      });
    } else if (Math.abs(D) < 0.01) {
      const r0 = -b / (2 * a);
      const rpx = originX + r0 * scale;
      ctx.fillStyle = "#34d399";
      ctx.beginPath();
      ctx.arc(rpx, originY, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillText(`Root: x = ${r0.toFixed(2)} (Equal)`, rpx, originY + 24);
    }
  }

  // 5. Y-Intercept (0, c)
  const yIntPy = originY - c * scale;
  ctx.fillStyle = "#38bdf8";
  ctx.beginPath();
  ctx.arc(originX, yIntPy, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = "bold 9px sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(`(0, ${c})`, originX + 8, yIntPy + 3);

  // 6. Vertex Point Marker
  if (!isLinear) {
    const vpx = originX + vertexX * scale;
    const vpy = originY - vertexY * scale;
    ctx.fillStyle = "#facc15";
    ctx.shadowColor = "#eab308";
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(vpx, vpy, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Vertex Label Badge
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 10px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(
      `Vertex V(${vertexX.toFixed(1)}, ${vertexY.toFixed(1)})`,
      vpx,
      vpy + (a > 0 ? 18 : -10)
    );
  }

  // 7. Top-Left HUD Card
  ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
  ctx.strokeStyle = "#4f46e5";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(14, 14, Math.min(width - 28, 280), 72, 8);
  ctx.fill();
  ctx.stroke();

  // Equation display string
  const signB = b >= 0 ? "+" : "-";
  const signC = c >= 0 ? "+" : "-";
  const aStr = a === 1 ? "" : a === -1 ? "-" : `${a}`;
  const bStr = Math.abs(b) === 1 ? "" : `${Math.abs(b)}`;
  const eqStr = `y = ${aStr}x² ${signB} ${bStr}x ${signC} ${Math.abs(c)}`;

  ctx.textAlign = "left";
  ctx.fillStyle = "#818cf8";
  ctx.font = "bold 13px monospace";
  ctx.fillText(eqStr, 24, 34);

  // Discriminant badge
  const dTag = D > 0 ? "D > 0 (2 Real Distinct Roots)" : Math.abs(D) < 0.01 ? "D = 0 (1 Real Equal Root)" : "D < 0 (No Real Roots / Complex)";
  ctx.fillStyle = D > 0 ? "#34d399" : Math.abs(D) < 0.01 ? "#facc15" : "#f87171";
  ctx.font = "bold 10px sans-serif";
  ctx.fillText(`Discriminant D = ${D.toFixed(1)} | ${dTag}`, 24, 52);

  ctx.fillStyle = "#94a3b8";
  ctx.font = "10px sans-serif";
  ctx.fillText(
    `Orientation: ${a > 0 ? "Concave UP (Min Vertex)" : a < 0 ? "Concave DOWN (Max Vertex)" : "Linear Line"}`,
    24,
    68
  );

  ctx.restore();
}
