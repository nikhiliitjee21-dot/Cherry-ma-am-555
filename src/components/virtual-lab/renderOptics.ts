export interface OpticsInteractiveState {
  isDraggingObject: boolean;
  objX: number;
  objY: number;
  hoveringObject: boolean;
}

export function drawOpticsLens(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  p: Record<string, number>,
  interactiveState?: OpticsInteractiveState
) {
  const cx = w / 2;
  // Position optical axis at 44% height to leave ample room for downward-pointing inverted real image
  const cy = Math.round(h * 0.44);

  const scale = Math.min(1, (w * 0.44) / 180);
  const rawF = p.focalLength || 105;
  const rawU = p.objectDistance || 160;
  const rawHo = p.objectHeight || 50;

  const f = rawF * scale;
  const u = rawU * scale;
  const ho = Math.min(40, rawHo * Math.min(1, (h * 0.28) / 70));
  const isConvex = (p.lensType ?? 1) === 1;

  let v = 0;
  let hi = 0;
  let isVirtual = false;

  if (isConvex) {
    if (Math.abs(u - f) < 1) {
      v = 9999;
      hi = 9999;
    } else if (u < f) {
      v = (f * u) / (f - u);
      hi = (v / u) * ho;
      isVirtual = true;
    } else {
      v = (f * u) / (u - f);
      hi = -(v / u) * ho;
      isVirtual = false;
    }
  } else {
    v = (f * u) / (u + f);
    hi = (v / u) * ho;
    isVirtual = true;
  }

  // Bound hi so it never overflows the bottom boundary
  const maxHi = h * 0.34;
  if (Math.abs(hi) > maxHi && hi !== 9999) {
    hi = (hi > 0 ? 1 : -1) * maxHi;
  }

  // 1. Principal Optical Axis
  ctx.strokeStyle = "rgba(148, 163, 184, 0.4)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(15, cy);
  ctx.lineTo(w - 15, cy);
  ctx.stroke();

  // 2. Optical Center O and Focal Point Markers
  ctx.font = "10px monospace";
  ctx.textAlign = "center";
  ctx.fillStyle = "#38bdf8";
  [
    { x: cx - f, label: "F₁" },
    { x: cx - 2 * f, label: "2F₁" },
    { x: cx + f, label: "F₂" },
    { x: cx + 2 * f, label: "2F₂" },
  ].forEach((pt) => {
    ctx.beginPath();
    ctx.arc(pt.x, cy, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillText(pt.label, pt.x, cy + 15);
  });
  ctx.fillStyle = "#94a3b8";
  ctx.fillText("O (0,0)", cx, cy + 15);

  // 3. Draw Lens Body with Top and Bottom Arrows
  ctx.save();
  const lensH = Math.max(10, Math.min(cy - 26, 84));
  if (isConvex) {
    ctx.strokeStyle = "#38bdf8";
    ctx.fillStyle = "rgba(56, 189, 248, 0.15)";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 13, lensH, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Convex lens symbol arrows at top and bottom
    ctx.fillStyle = "#38bdf8";
    ctx.beginPath();
    ctx.moveTo(cx, cy - lensH - 7);
    ctx.lineTo(cx - 5, cy - lensH);
    ctx.lineTo(cx + 5, cy - lensH);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(cx, cy + lensH + 7);
    ctx.lineTo(cx - 5, cy + lensH);
    ctx.lineTo(cx + 5, cy + lensH);
    ctx.fill();
  } else {
    ctx.strokeStyle = "#38bdf8";
    ctx.fillStyle = "rgba(56, 189, 248, 0.15)";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(cx - 10, cy - lensH);
    ctx.lineTo(cx + 10, cy - lensH);
    ctx.quadraticCurveTo(cx + 3, cy, cx + 10, cy + lensH);
    ctx.lineTo(cx - 10, cy + lensH);
    ctx.quadraticCurveTo(cx - 3, cy, cx - 10, cy - lensH);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();

  // 4. Draw Luminous Object Arrow (AB)
  const objX = cx - u;
  const objTopY = cy - ho;

  ctx.save();
  const isHovered = interactiveState?.hoveringObject || interactiveState?.isDraggingObject;
  ctx.strokeStyle = isHovered ? "#ffffff" : "#c4f500";
  ctx.fillStyle = isHovered ? "#ffffff" : "#c4f500";
  ctx.lineWidth = isHovered ? 4 : 3;

  ctx.beginPath();
  ctx.moveTo(objX, cy);
  ctx.lineTo(objX, objTopY);
  ctx.stroke();

  // Arrowhead A
  ctx.beginPath();
  ctx.moveTo(objX - 5, objTopY + 9);
  ctx.lineTo(objX, objTopY);
  ctx.lineTo(objX + 5, objTopY + 9);
  ctx.fill();

  ctx.font = "bold 10.5px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("Object (AB)", objX, objTopY - 11);
  ctx.font = "9px monospace";
  ctx.fillStyle = "rgba(196, 245, 0, 0.85)";
  ctx.fillText(`u = ${rawU}cm`, objX, objTopY - 2);
  ctx.restore();

  // 5. Ray Tracing Paths
  if (isConvex && u !== f) {
    // Ray 1: Yellow (#facc15) - Parallel then passes F2
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 1.5;
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(objX, objTopY);
    ctx.lineTo(cx, objTopY);
    ctx.stroke();

    const imgX = isVirtual ? cx - v : cx + v;
    const imgTopY = cy - hi;

    if (!isVirtual) {
      ctx.beginPath();
      ctx.moveTo(cx, objTopY);
      ctx.lineTo(imgX, imgTopY);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(cx, objTopY);
      ctx.lineTo(cx + 220, objTopY + ((cy - objTopY) / f) * 220);
      ctx.stroke();
      ctx.strokeStyle = "rgba(250, 204, 21, 0.5)";
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(cx, objTopY);
      ctx.lineTo(imgX, imgTopY);
      ctx.stroke();
    }

    // Ray 2: Cyan (#38bdf8) - Passes O undeviated
    ctx.strokeStyle = "#38bdf8";
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(objX, objTopY);
    ctx.lineTo(cx, cy);
    ctx.stroke();

    if (!isVirtual) {
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(imgX, imgTopY);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + 200, cy + ((cy - objTopY) / (cx - objX)) * 200);
      ctx.stroke();
      ctx.strokeStyle = "rgba(56, 189, 248, 0.5)";
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(imgX, imgTopY);
      ctx.stroke();
    }

    // Ray 3: Magenta (#ec4899) - Passes F1 then parallel
    if (!isVirtual && u > f) {
      ctx.strokeStyle = "#ec4899";
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.moveTo(objX, objTopY);
      const slopeF1 = (cy - objTopY) / (cx - f - objX);
      ctx.lineTo(cx, cy + slopeF1 * f);
      ctx.lineTo(imgX, imgTopY);
      ctx.stroke();
    }
  } else if (!isConvex) {
    // Concave Ray Tracing
    const imgX = cx - v;
    const imgTopY = cy - hi;
    ctx.strokeStyle = "#facc15";
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(objX, objTopY);
    ctx.lineTo(cx, objTopY);
    ctx.lineTo(cx + 180, objTopY + ((objTopY - cy) / f) * 180);
    ctx.stroke();
    ctx.strokeStyle = "rgba(250, 204, 21, 0.5)";
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(cx, objTopY);
    ctx.lineTo(cx - f, cy);
    ctx.stroke();
    ctx.strokeStyle = "#38bdf8";
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(objX, objTopY);
    ctx.lineTo(cx + 180, cy + ((cy - objTopY) / (cx - objX)) * 180);
    ctx.stroke();
  }

  // 6. Draw Formed Image Arrow (A'B')
  ctx.setLineDash([]);
  const realV = v / scale;
  if (v < 9000 && Math.abs(v) > 5) {
    const imgX = isVirtual ? cx - v : cx + v;
    const imgTopY = cy - hi;

    ctx.save();
    ctx.strokeStyle = isVirtual ? "#38bdf8" : "#fb923c";
    ctx.fillStyle = isVirtual ? "#38bdf8" : "#fb923c";
    if (isVirtual) ctx.setLineDash([5, 4]);
    ctx.lineWidth = 2.5;

    ctx.beginPath();
    ctx.moveTo(imgX, cy);
    ctx.lineTo(imgX, imgTopY);
    ctx.stroke();

    // Image Arrowhead
    ctx.setLineDash([]);
    const arrowDir = hi > 0 ? -1 : 1;
    ctx.beginPath();
    ctx.moveTo(imgX - 4.5, imgTopY - 7 * arrowDir);
    ctx.lineTo(imgX, imgTopY);
    ctx.lineTo(imgX + 4.5, imgTopY - 7 * arrowDir);
    ctx.fill();

    // Label with safe Y positioning
    ctx.font = "bold 9.5px sans-serif";
    ctx.textAlign = "center";
    const labelY = hi > 0 ? Math.max(14, imgTopY - 12) : Math.min(h - 12, imgTopY + 14);
    ctx.fillText(isVirtual ? "Virtual (A'B')" : "Real (A'B')", imgX, labelY);
    ctx.font = "8.5px monospace";
    ctx.fillText(`v = ${isVirtual ? "-" : "+"}${realV.toFixed(0)}cm`, imgX, labelY + 9);
    ctx.restore();
  }
}
