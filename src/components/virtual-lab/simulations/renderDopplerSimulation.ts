export function renderDopplerSimulation(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  params: Record<string, number>,
  simTime: number
) {
  const v_s = params.sourceSpeed || 120;
  const v_sound = params.soundSpeed || 340;
  const f0 = params.sourceFrequency || 440;

  const centerY = height / 2;
  const trackW = width * 0.75;
  const trackStartX = width * 0.12;

  // Source position traversing track
  const sourceCycleTime = (simTime * (v_s / 80)) % 5.0;
  const sourceX = trackStartX + (sourceCycleTime / 5.0) * trackW;

  ctx.save();

  // Wave emission history (Simulate moving sound waves)
  const waveCount = 12;
  const soundSpeedPx = 90; // px/sec
  ctx.lineWidth = 2;

  for (let w = 0; w < waveCount; w++) {
    const age = ((simTime * 1.5 + w * 0.35) % 3.0);
    const radius = age * soundSpeedPx;
    // Position where this wave was emitted in past
    const emitSourceProgress = Math.max(0, (sourceCycleTime / 5.0) - (age / 5.0) * (v_s / 80));
    const emitX = trackStartX + emitSourceProgress * trackW;

    const alpha = Math.max(0, 0.7 * (1 - age / 3.0));
    ctx.strokeStyle = `rgba(236, 72, 153, ${alpha})`;
    ctx.beginPath();
    ctx.arc(emitX, centerY, radius, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Moving Vehicle / Siren Source
  ctx.fillStyle = "#ec4899";
  ctx.shadowColor = "#ec4899";
  ctx.shadowBlur = 14;
  ctx.beginPath();
  ctx.arc(sourceX, centerY, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  // Velocity Vector Arrow
  ctx.strokeStyle = "#fde047";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(sourceX, centerY);
  ctx.lineTo(sourceX + 45, centerY);
  ctx.stroke();
  // Arrowhead
  ctx.fillStyle = "#fde047";
  ctx.beginPath();
  ctx.moveTo(sourceX + 45, centerY - 6);
  ctx.lineTo(sourceX + 55, centerY);
  ctx.lineTo(sourceX + 45, centerY + 6);
  ctx.fill();

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 11px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(`Source (v_s = ${v_s} m/s)`, sourceX, centerY - 22);

  // Observer Ahead (Right)
  const obsRightX = width * 0.9;
  ctx.fillStyle = "#38bdf8";
  ctx.beginPath();
  ctx.arc(obsRightX, centerY, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#38bdf8";
  ctx.font = "bold 11px sans-serif";
  ctx.fillText("Observer Ahead", obsRightX, centerY - 20);
  const f_ahead = f0 * (v_sound / Math.max(10, v_sound - v_s));
  ctx.fillText(`f' = ${Math.round(f_ahead)} Hz (High Pitch)`, obsRightX, centerY + 25);

  // Observer Behind (Left)
  const obsLeftX = width * 0.08;
  ctx.fillStyle = "#94a3b8";
  ctx.beginPath();
  ctx.arc(obsLeftX, centerY, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#94a3b8";
  ctx.fillText("Observer Behind", obsLeftX, centerY - 20);
  const f_behind = f0 * (v_sound / (v_sound + v_s));
  ctx.fillText(`f' = ${Math.round(f_behind)} Hz (Low Pitch)`, obsLeftX, centerY + 25);

  ctx.restore();
}
