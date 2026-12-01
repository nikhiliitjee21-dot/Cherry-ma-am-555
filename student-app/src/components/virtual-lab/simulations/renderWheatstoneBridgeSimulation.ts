/**
 * renderWheatstoneBridgeSimulation.ts
 * Interactive 2D Wheatstone Bridge Circuit Simulation
 * Shows 4 bridge arms (P, Q, R, S), galvanometer null deflection, battery EMF, and current.
 */
export function renderWheatstoneBridgeSimulation(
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
  const P = params.ratioArmP ?? params.p ?? params[pKeys[0]] ?? 50;
  const Q = params.ratioArmQ ?? params.q ?? params[pKeys[1]] ?? 50;
  const R = params.knownResistanceR ?? params.r ?? params[pKeys[2]] ?? 40;
  const S_unknown = 40; // Target unknown resistance to balance

  // Balance condition: P/Q = R/S => S_balanced = (Q/P) * R
  const S_calc = (Q / P) * R;
  const balanceError = (S_calc - S_unknown) / S_unknown; // 0 when balanced
  const needleAngle = Math.max(-0.6, Math.min(0.6, balanceError * 1.8));

  ctx.save();

  // Diamond Vertices: Top (A), Right (B), Bottom (C), Left (D)
  const dW = Math.min(width * 0.35, 110);
  const dH = 65;
  const topV = { x: centerX, y: centerY - dH };
  const rightV = { x: centerX + dW, y: centerY };
  const bottomV = { x: centerX, y: centerY + dH };
  const leftV = { x: centerX - dW, y: centerY };

  // 1. Diamond Circuit Wires
  ctx.strokeStyle = "#94a3b8";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(leftV.x, leftV.y);
  ctx.lineTo(topV.x, topV.y);
  ctx.lineTo(rightV.x, rightV.y);
  ctx.lineTo(bottomV.x, bottomV.y);
  ctx.lineTo(leftV.x, leftV.y);
  ctx.stroke();

  // 2. Resistors on 4 Arms (P: Top-Left, Q: Top-Right, R: Bottom-Left, S: Bottom-Right)
  const drawResistorBox = (x: number, y: number, label: string, val: number, isVar = false) => {
    ctx.fillStyle = "#1e293b";
    ctx.strokeStyle = isVar ? "#f59e0b" : "#38bdf8";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(x - 22, y - 10, 44, 20, 4);
    ctx.fill();
    ctx.stroke();

    if (isVar) {
      // Arrow across resistor for variable R
      ctx.strokeStyle = "#f59e0b";
      ctx.beginPath();
      ctx.moveTo(x - 20, y + 10);
      ctx.lineTo(x + 20, y - 10);
      ctx.stroke();
    }

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 9.5px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(`${label}=${Math.round(val)}Ω`, x, y);
  };

  drawResistorBox((leftV.x + topV.x) / 2, (leftV.y + topV.y) / 2, "P", P);
  drawResistorBox((topV.x + rightV.x) / 2, (topV.y + rightV.y) / 2, "Q", Q);
  drawResistorBox((leftV.x + bottomV.x) / 2, (leftV.y + bottomV.y) / 2, "R", R, true);
  drawResistorBox((bottomV.x + rightV.x) / 2, (bottomV.y + rightV.y) / 2, "S", S_calc);

  // 3. Central Galvanometer Arm (Between Top V and Bottom V)
  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(topV.x, topV.y);
  ctx.lineTo(centerX, centerY - 20);
  ctx.moveTo(centerX, centerY + 20);
  ctx.lineTo(bottomV.x, bottomV.y);
  ctx.stroke();

  // Galvanometer Dial Housing
  ctx.fillStyle = "#0f172a";
  ctx.strokeStyle = Math.abs(needleAngle) < 0.05 ? "#10b981" : "#f59e0b";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(centerX, centerY, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Dial needle
  ctx.save();
  ctx.translate(centerX, centerY);
  ctx.rotate(needleAngle);
  ctx.strokeStyle = Math.abs(needleAngle) < 0.05 ? "#10b981" : "#ef4444";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 10);
  ctx.lineTo(0, -15);
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = "#94a3b8";
  ctx.font = "bold 9px monospace";
  ctx.textAlign = "center";
  ctx.fillText("G", centerX, centerY + 8);

  // 4. Status Indicator (Balanced vs Deflected)
  const isBalanced = Math.abs(needleAngle) < 0.05;
  ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
  ctx.strokeStyle = isBalanced ? "#10b981" : "#f59e0b";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(14, 12, 230, 48, 8);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.fillStyle = isBalanced ? "#10b981" : "#f59e0b";
  ctx.font = "bold 11px monospace";
  ctx.fillText(isBalanced ? "✓ NULL DEFLECTION (Ig = 0)" : `Ig Deflection: ${(needleAngle * 10).toFixed(1)} mA`, 22, 28);
  ctx.fillStyle = "#38bdf8";
  ctx.fillText(`P/Q = ${(P / Q).toFixed(2)} | S = ${S_calc.toFixed(1)} Ω`, 22, 45);

  ctx.restore();
}
