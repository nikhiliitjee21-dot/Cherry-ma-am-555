export function renderCapacitorChargingSimulation(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  params: Record<string, number>,
  simTime: number
) {
  const V0 = params.supplyVoltage || 12;
  const R_k = params.resistance || 5;
  const C_u = params.capacitance || 100;
  const tau_sec = (R_k * C_u) / 1000; // Tau in seconds
  const isCharging = (params.switchMode ?? 1) === 1;

  // Time normalized to circuit charging cycle (0 to 5 tau)
  const cycleTime = simTime % 6.0;
  const fraction = isCharging ? (1 - Math.exp(-cycleTime / tau_sec)) : Math.exp(-cycleTime / tau_sec);
  const instantVoltage = V0 * fraction;
  const instantCurrent = (V0 / (R_k * 1000)) * Math.exp(-cycleTime / tau_sec) * 1000; // mA

  const circuitLeft = width * 0.08;
  const circuitRight = width * 0.52;
  const circuitTop = height * 0.22;
  const circuitBottom = height * 0.78;

  ctx.save();

  // 1. Circuit Wires
  ctx.strokeStyle = "#64748b";
  ctx.lineWidth = 4;
  ctx.lineJoin = "round";

  ctx.beginPath();
  // Top wire
  ctx.moveTo(circuitLeft, circuitTop);
  ctx.lineTo(circuitRight, circuitTop);
  // Right wire down to capacitor
  ctx.lineTo(circuitRight, circuitBottom);
  // Bottom wire to battery
  ctx.lineTo(circuitLeft, circuitBottom);
  // Left wire up
  ctx.lineTo(circuitLeft, circuitTop);
  ctx.stroke();

  // Moving electron particles on wire
  const electronCount = 20;
  const speed = instantCurrent * 0.8;
  ctx.fillStyle = "#38bdf8";
  ctx.shadowColor = "#38bdf8";
  ctx.shadowBlur = 6;

  for (let i = 0; i < electronCount; i++) {
    const progress = (simTime * speed * 0.3 + i / electronCount) % 1.0;
    let ex = circuitLeft, ey = circuitTop;
    if (progress < 0.25) {
      ex = circuitLeft + (progress / 0.25) * (circuitRight - circuitLeft);
      ey = circuitTop;
    } else if (progress < 0.5) {
      ex = circuitRight;
      ey = circuitTop + ((progress - 0.25) / 0.25) * (circuitBottom - circuitTop);
    } else if (progress < 0.75) {
      ex = circuitRight - ((progress - 0.5) / 0.25) * (circuitRight - circuitLeft);
      ey = circuitBottom;
    } else {
      ex = circuitLeft;
      ey = circuitBottom - ((progress - 0.75) / 0.25) * (circuitBottom - circuitTop);
    }
    ctx.beginPath();
    ctx.arc(ex, ey, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.shadowBlur = 0;

  // 2. Battery Source (Left)
  const batteryY = (circuitTop + circuitBottom) / 2;
  ctx.fillStyle = "#0f172a";
  ctx.fillRect(circuitLeft - 10, batteryY - 24, 20, 48);

  ctx.strokeStyle = "#f59e0b";
  ctx.lineWidth = 4;
  // Long plate (+)
  ctx.beginPath();
  ctx.moveTo(circuitLeft - 16, batteryY - 14);
  ctx.lineTo(circuitLeft + 16, batteryY - 14);
  ctx.stroke();
  // Short plate (-)
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(circuitLeft - 10, batteryY + 14);
  ctx.lineTo(circuitLeft + 10, batteryY + 14);
  ctx.stroke();

  ctx.fillStyle = "#f59e0b";
  ctx.font = "bold 11px sans-serif";
  ctx.textAlign = "right";
  ctx.fillText(`+`, circuitLeft - 22, batteryY - 10);
  ctx.fillText(`-`, circuitLeft - 22, batteryY + 18);
  ctx.fillText(`${V0}V DC`, circuitLeft - 24, batteryY + 4);

  // 3. Series Resistor (Top)
  const resistorX = (circuitLeft + circuitRight) / 2;
  ctx.fillStyle = "#0f172a";
  ctx.fillRect(resistorX - 35, circuitTop - 12, 70, 24);
  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 2;
  ctx.strokeRect(resistorX - 35, circuitTop - 12, 70, 24);

  // Resistor bands
  ctx.fillStyle = "#ef4444"; ctx.fillRect(resistorX - 22, circuitTop - 10, 5, 20);
  ctx.fillStyle = "#f59e0b"; ctx.fillRect(resistorX - 8, circuitTop - 10, 5, 20);
  ctx.fillStyle = "#10b981"; ctx.fillRect(resistorX + 6, circuitTop - 10, 5, 20);
  ctx.fillStyle = "#eab308"; ctx.fillRect(resistorX + 20, circuitTop - 10, 5, 20);

  ctx.fillStyle = "#cbd5e1";
  ctx.font = "bold 10px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(`R = ${R_k} kΩ`, resistorX, circuitTop - 18);

  // 4. Capacitor Plates (Right)
  const capY = (circuitTop + circuitBottom) / 2;
  const plateW = 44;
  const plateGap = 20;

  // Clear wire behind plates
  ctx.fillStyle = "#020617";
  ctx.fillRect(circuitRight - 25, capY - plateGap - 4, 50, plateGap * 2 + 8);

  // Top plate (+)
  ctx.fillStyle = "#38bdf8";
  ctx.fillRect(circuitRight - plateW / 2, capY - plateGap / 2 - 4, plateW, 4);
  // Bottom plate (-)
  ctx.fillStyle = "#ef4444";
  ctx.fillRect(circuitRight - plateW / 2, capY + plateGap / 2, plateW, 4);

  // Electric Field Lines inside capacitor
  const fieldDensity = Math.min(7, Math.max(1, Math.round(fraction * 7)));
  ctx.strokeStyle = `rgba(245, 158, 11, ${fraction * 0.9})`;
  ctx.lineWidth = 1.5;
  for (let f = 0; f < fieldDensity; f++) {
    const fx = circuitRight - plateW / 2 + 6 + (f * (plateW - 12)) / Math.max(1, fieldDensity - 1);
    ctx.beginPath();
    ctx.moveTo(fx, capY - plateGap / 2);
    ctx.lineTo(fx, capY + plateGap / 2);
    ctx.stroke();
  }

  // Capacitor Label
  ctx.fillStyle = "#38bdf8";
  ctx.font = "bold 11px sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(`C = ${C_u} μF`, circuitRight + 30, capY - 4);
  ctx.fillStyle = "#f59e0b";
  ctx.fillText(`V_c = ${instantVoltage.toFixed(2)} V`, circuitRight + 30, capY + 14);

  // 5. Live Oscilloscope Charging Graph (Right Panel)
  const scopeX = width * 0.62;
  const scopeY = height * 0.22;
  const scopeW = width * 0.34;
  const scopeH = height * 0.56;

  ctx.fillStyle = "#090d16";
  ctx.strokeStyle = "#334155";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(scopeX, scopeY, scopeW, scopeH, 8);
  ctx.fill();
  ctx.stroke();

  // Grid inside oscilloscope
  ctx.strokeStyle = "rgba(56, 189, 248, 0.12)";
  ctx.lineWidth = 1;
  for (let gx = scopeX + 20; gx < scopeX + scopeW; gx += 30) {
    ctx.beginPath(); ctx.moveTo(gx, scopeY); ctx.lineTo(gx, scopeY + scopeH); ctx.stroke();
  }
  for (let gy = scopeY + 20; gy < scopeY + scopeH; gy += 30) {
    ctx.beginPath(); ctx.moveTo(scopeX, gy); ctx.lineTo(scopeX + scopeW, gy); ctx.stroke();
  }

  // V_c(t) curve
  ctx.strokeStyle = "#38bdf8";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  const maxPlotTime = 5 * tau_sec;
  for (let px = 0; px < scopeW - 30; px += 2) {
    const t = (px / (scopeW - 30)) * maxPlotTime;
    const v = V0 * (1 - Math.exp(-t / tau_sec));
    const py = (scopeY + scopeH - 25) - (v / V0) * (scopeH - 50);
    if (px === 0) ctx.moveTo(scopeX + 20 + px, py);
    else ctx.lineTo(scopeX + 20 + px, py);
  }
  ctx.stroke();

  // Current time point marker
  const currentPlotX = scopeX + 20 + (Math.min(cycleTime, maxPlotTime) / maxPlotTime) * (scopeW - 30);
  const currentPlotY = (scopeY + scopeH - 25) - (instantVoltage / V0) * (scopeH - 50);

  ctx.fillStyle = "#f59e0b";
  ctx.shadowColor = "#f59e0b";
  ctx.shadowBlur = 10;
  ctx.beginPath();
  ctx.arc(currentPlotX, currentPlotY, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  // 63.2% V0 Mark (1 Tau)
  const tauX = scopeX + 20 + (tau_sec / maxPlotTime) * (scopeW - 30);
  const tauY = (scopeY + scopeH - 25) - (0.632) * (scopeH - 50);
  ctx.setLineDash([3, 3]);
  ctx.strokeStyle = "rgba(245, 158, 11, 0.6)";
  ctx.beginPath();
  ctx.moveTo(tauX, scopeY + scopeH - 25);
  ctx.lineTo(tauX, tauY);
  ctx.lineTo(scopeX + 20, tauY);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = "#f59e0b";
  ctx.font = "bold 9px sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(`63.2% (τ = ${(tau_sec * 1000).toFixed(0)}ms)`, tauX + 4, tauY - 4);

  // Scope Header
  ctx.fillStyle = "#38bdf8";
  ctx.font = "bold 11px sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("OSCILLOSCOPE: V_C(t) = V₀(1 - e⁻ᵗ/ᴿᶜ)", scopeX + 15, scopeY + 18);

  ctx.restore();
}
