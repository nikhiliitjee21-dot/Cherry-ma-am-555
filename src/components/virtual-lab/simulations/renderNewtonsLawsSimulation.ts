/**
 * renderNewtonsLawsSimulation.ts
 * Interactive 2D Physics Lab for Newton's Laws of Motion (F = ma)
 * Features: Linear Track, Dynamic Cart, Real-time FBD Vectors, Acceleration & Momentum HUD
 * Domain: STEM Virtual Lab (< 260 LOC)
 */
export function renderNewtonsLawsSimulation(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  params: Record<string, number>,
  simTime: number
) {
  // Extract parameters with safe fallbacks
  const pKeys = Object.keys(params);
  const appliedForce = params.appliedForce ?? params[pKeys[0]] ?? 50; // Newtons
  const mass = Math.max(1, params.cartMass ?? params.mass ?? params[pKeys[1]] ?? 5); // kg
  const frictionCoeff = params.frictionCoeff ?? params.friction ?? params[pKeys[2]] ?? 0.1; // μ
  const g = 9.8;

  // Calculate physical quantities
  const frictionForce = Math.min(appliedForce, frictionCoeff * mass * g);
  const netForce = Math.max(0, appliedForce - frictionForce);
  const acceleration = netForce / mass; // a = F_net / m (m/s²)
  const velocity = Math.min(25, acceleration * ((simTime * 2) % 6)); // v = u + at, cycles
  const momentum = mass * velocity; // p = m * v
  const kineticEnergy = 0.5 * mass * velocity * velocity;

  ctx.save();

  // 1. LAB BENCH / LINEAR AIR TRACK
  const trackY = height * 0.62;
  const trackLeft = 40;
  const trackRight = width - 40;
  const trackWidth = trackRight - trackLeft;

  // Track metallic gradient
  const trackGrad = ctx.createLinearGradient(0, trackY, 0, trackY + 24);
  trackGrad.addColorStop(0, "#334155");
  trackGrad.addColorStop(0.5, "#1e293b");
  trackGrad.addColorStop(1, "#0f172a");
  ctx.fillStyle = trackGrad;
  ctx.fillRect(trackLeft, trackY, trackWidth, 16);

  // Track Upper Rail Edge & Distance Ticks
  ctx.strokeStyle = "#64748b";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(trackLeft, trackY);
  ctx.lineTo(trackRight, trackY);
  ctx.stroke();

  ctx.fillStyle = "#94a3b8";
  ctx.font = "8px monospace";
  ctx.textAlign = "center";
  const numTicks = 10;
  for (let i = 0; i <= numTicks; i++) {
    const tx = trackLeft + (i / numTicks) * trackWidth;
    ctx.strokeStyle = "#475569";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(tx, trackY);
    ctx.lineTo(tx, trackY + (i % 2 === 0 ? 8 : 4));
    ctx.stroke();
    if (i % 2 === 0) {
      ctx.fillText(`${i * 10}m`, tx, trackY + 18);
    }
  }

  // End Bumpers (Elastic Stops - 3rd Law Action/Reaction)
  ctx.fillStyle = "#f59e0b";
  ctx.fillRect(trackLeft - 6, trackY - 26, 6, 26);
  ctx.fillRect(trackRight, trackY - 26, 6, 26);

  // 2. DYNAMIC CART POSITION
  const cartW = 86;
  const cartH = 38;
  const maxTravel = trackWidth - cartW - 16;
  const progress = ((simTime * 0.35 * Math.sqrt(Math.max(0.1, acceleration))) % 1);
  // Ping-pong or smooth travel
  const cartX = trackLeft + 8 + progress * maxTravel;
  const cartY = trackY - cartH - 8;

  // Motion speed streaks behind cart
  if (velocity > 1) {
    ctx.strokeStyle = "rgba(56, 189, 248, 0.4)";
    ctx.lineWidth = 1.5;
    for (let s = 1; s <= 3; s++) {
      ctx.beginPath();
      ctx.moveTo(cartX - s * 14, cartY + s * 8);
      ctx.lineTo(cartX - s * 4, cartY + s * 8);
      ctx.stroke();
    }
  }

  // 3. CART CHASSIS (Sleek Lab Cart)
  const cartGrad = ctx.createLinearGradient(cartX, cartY, cartX, cartY + cartH);
  cartGrad.addColorStop(0, "#796aef");
  cartGrad.addColorStop(1, "#4f46e5");
  ctx.fillStyle = cartGrad;
  ctx.beginPath();
  ctx.roundRect(cartX, cartY, cartW, cartH, 8);
  ctx.fill();
  ctx.strokeStyle = "#a5b4fc";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Cart Label & Mass Tag
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 11px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(`CART (${mass} kg)`, cartX + cartW / 2, cartY + 16);

  ctx.fillStyle = "#c7d2fe";
  ctx.font = "9px monospace";
  ctx.fillText(`m = ${mass}kg`, cartX + cartW / 2, cartY + 28);

  // Wheels (with spin animation)
  const wheelRadius = 8;
  const wheelY = trackY - wheelRadius;
  const wheel1X = cartX + 18;
  const wheel2X = cartX + cartW - 18;
  const wheelAngle = simTime * velocity * 2;

  [wheel1X, wheel2X].forEach((wx) => {
    ctx.fillStyle = "#1e293b";
    ctx.beginPath();
    ctx.arc(wx, wheelY, wheelRadius, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Wheel spokes
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(wx - Math.cos(wheelAngle) * 6, wheelY - Math.sin(wheelAngle) * 6);
    ctx.lineTo(wx + Math.cos(wheelAngle) * 6, wheelY + Math.sin(wheelAngle) * 6);
    ctx.stroke();
  });

  // 4. FREE-BODY DIAGRAM (FBD VECTORS)
  const cartCenterX = cartX + cartW / 2;
  const cartCenterY = cartY + cartH / 2;

  // Arrow Helper
  const drawVectorArrow = (
    fromX: number,
    fromY: number,
    toX: number,
    toY: number,
    color: string,
    label: string,
    textOffset: { x: number; y: number }
  ) => {
    const headLen = 7;
    const angle = Math.atan2(toY - fromY, toX - fromX);
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 2.5;

    ctx.beginPath();
    ctx.moveTo(fromX, fromY);
    ctx.lineTo(toX, toY);
    ctx.stroke();

    // Arrowhead
    ctx.beginPath();
    ctx.moveTo(toX, toY);
    ctx.lineTo(toX - headLen * Math.cos(angle - Math.PI / 6), toY - headLen * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(toX - headLen * Math.cos(angle + Math.PI / 6), toY - headLen * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fill();

    // Vector Label
    ctx.font = "bold 9px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(label, toX + textOffset.x, toY + textOffset.y);
  };

  // Vector A: Applied Force F_applied (Pulling Right, Bright Emerald)
  const forceArrowLen = Math.min(65, 15 + (appliedForce / 100) * 45);
  drawVectorArrow(
    cartX + cartW,
    cartCenterY,
    cartX + cartW + forceArrowLen,
    cartCenterY,
    "#34d399",
    `F_app = ${appliedForce}N`,
    { x: 12, y: 12 }
  );

  // Vector B: Friction Force f_k (Opposing Left, Crimson Rose)
  if (frictionForce > 0.5) {
    const frictionArrowLen = Math.min(45, 10 + (frictionForce / 40) * 30);
    drawVectorArrow(
      cartX,
      cartCenterY,
      cartX - frictionArrowLen,
      cartCenterY,
      "#fb7185",
      `f_k = ${frictionForce.toFixed(1)}N`,
      { x: -16, y: 12 }
    );
  }

  // Vector C: Normal Force N (Upward, Cyan)
  const normalArrowLen = 28;
  drawVectorArrow(
    cartCenterX,
    cartY,
    cartCenterX,
    cartY - normalArrowLen,
    "#38bdf8",
    `N = ${(mass * g).toFixed(0)}N`,
    { x: 0, y: -6 }
  );

  // Vector D: Gravity W = mg (Downward, Amber)
  drawVectorArrow(
    cartCenterX,
    cartY + cartH,
    cartCenterX,
    cartY + cartH + normalArrowLen,
    "#fcd34d",
    `W = mg`,
    { x: 0, y: 14 }
  );

  // Vector E: Acceleration Vector (Above Cart, Electric Violet)
  if (acceleration > 0.1) {
    const accelLen = Math.min(60, 15 + acceleration * 4.5);
    ctx.strokeStyle = "#c084fc";
    ctx.fillStyle = "#c084fc";
    drawVectorArrow(
      cartCenterX,
      cartY - 40,
      cartCenterX + accelLen,
      cartY - 40,
      "#c084fc",
      `a = ${acceleration.toFixed(2)} m/s²`,
      { x: 4, y: -6 }
    );
  }

  ctx.restore();
}
