export function renderBohrAtomicSimulation(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  params: Record<string, number>,
  simTime: number
) {
  const z = Math.max(1, Math.min(20, Math.round(params.atomicNumber ?? 6)));
  const excitation = Math.max(1, Math.min(4, Math.round(params.excitationLevel ?? 1)));
  const speed = params.orbitSpeed ?? 1.0;

  const ELEMENTS = [
    { z: 1, sym: "H", name: "Hydrogen", mass: 1, k: 1, l: 0, m: 0, n: 0 },
    { z: 2, sym: "He", name: "Helium", mass: 4, k: 2, l: 0, m: 0, n: 0 },
    { z: 3, sym: "Li", name: "Lithium", mass: 7, k: 2, l: 1, m: 0, n: 0 },
    { z: 4, sym: "Be", name: "Beryllium", mass: 9, k: 2, l: 2, m: 0, n: 0 },
    { z: 5, sym: "B", name: "Boron", mass: 11, k: 2, l: 3, m: 0, n: 0 },
    { z: 6, sym: "C", name: "Carbon", mass: 12, k: 2, l: 4, m: 0, n: 0 },
    { z: 7, sym: "N", name: "Nitrogen", mass: 14, k: 2, l: 5, m: 0, n: 0 },
    { z: 8, sym: "O", name: "Oxygen", mass: 16, k: 2, l: 6, m: 0, n: 0 },
    { z: 9, sym: "F", name: "Fluorine", mass: 19, k: 2, l: 7, m: 0, n: 0 },
    { z: 10, sym: "Ne", name: "Neon", mass: 20, k: 2, l: 8, m: 0, n: 0 },
    { z: 11, sym: "Na", name: "Sodium", mass: 23, k: 2, l: 8, m: 1, n: 0 },
    { z: 12, sym: "Mg", name: "Magnesium", mass: 24, k: 2, l: 8, m: 2, n: 0 },
    { z: 13, sym: "Al", name: "Aluminum", mass: 27, k: 2, l: 8, m: 3, n: 0 },
    { z: 14, sym: "Si", name: "Silicon", mass: 28, k: 2, l: 8, m: 4, n: 0 },
    { z: 15, sym: "P", name: "Phosphorus", mass: 31, k: 2, l: 8, m: 5, n: 0 },
    { z: 16, sym: "S", name: "Sulfur", mass: 32, k: 2, l: 8, m: 6, n: 0 },
    { z: 17, sym: "Cl", name: "Chlorine", mass: 35.5, k: 2, l: 8, m: 7, n: 0 },
    { z: 18, sym: "Ar", name: "Argon", mass: 40, k: 2, l: 8, m: 8, n: 0 },
    { z: 19, sym: "K", name: "Potassium", mass: 39, k: 2, l: 8, m: 8, n: 1 },
    { z: 20, sym: "Ca", name: "Calcium", mass: 40, k: 2, l: 8, m: 8, n: 2 },
  ];

  const elem = ELEMENTS[z - 1] || ELEMENTS[5];
  const shellElectrons = [elem.k, elem.l, elem.m, elem.n];

  // If excited, promote 1 valence electron to the target excitation shell
  let activeExcitedShell = -1;
  if (excitation > 1) {
    let highestShell = 0;
    for (let s = 3; s >= 0; s--) {
      if (shellElectrons[s] > 0) {
        highestShell = s;
        break;
      }
    }
    const targetShell = Math.min(3, Math.max(highestShell + 1, excitation - 1));
    if (targetShell > highestShell && shellElectrons[highestShell] > 0) {
      shellElectrons[highestShell] -= 1;
      shellElectrons[targetShell] += 1;
      activeExcitedShell = targetShell;
    }
  }

  const cx = width * 0.5;
  const cy = height * 0.52;
  const scale = Math.min(width, height) / 440;
  const shellRadii = [48 * scale, 88 * scale, 130 * scale, 172 * scale];
  const shellNames = ["K (n=1)", "L (n=2)", "M (n=3)", "N (n=4)"];

  ctx.save();

  // 1. Draw Concentric Shell Orbits
  shellRadii.forEach((r, idx) => {
    const isOccupied = shellElectrons[idx] > 0 || (idx === activeExcitedShell);
    ctx.strokeStyle = idx === activeExcitedShell ? "rgba(234, 179, 8, 0.7)" : isOccupied ? "rgba(56, 189, 248, 0.4)" : "rgba(100, 116, 139, 0.2)";
    ctx.lineWidth = idx === activeExcitedShell ? 2 : 1.5;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Shell label
    ctx.fillStyle = idx === activeExcitedShell ? "#facc15" : isOccupied ? "#38bdf8" : "#64748b";
    ctx.font = "bold 10px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(shellNames[idx], cx, cy - r - 4);
  });

  // 2. Central Nucleus (Protons & Neutrons cluster)
  const nucleusRadius = Math.max(16, 20 * scale);
  const nucleusGrad = ctx.createRadialGradient(cx, cy, 2, cx, cy, nucleusRadius);
  nucleusGrad.addColorStop(0, "#f97316");
  nucleusGrad.addColorStop(0.7, "#dc2626");
  nucleusGrad.addColorStop(1, "#7f1d1d");

  ctx.fillStyle = nucleusGrad;
  ctx.shadowColor = "#f97316";
  ctx.shadowBlur = 16;
  ctx.beginPath();
  ctx.arc(cx, cy, nucleusRadius, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  // Proton/Neutron particles inside nucleus
  const numNucleons = Math.min(18, Math.round(elem.mass));
  for (let i = 0; i < numNucleons; i++) {
    const angle = (i / numNucleons) * Math.PI * 2 + (i % 2) * 0.4;
    const dist = (nucleusRadius * 0.6) * Math.sqrt((i + 1) / numNucleons);
    const px = cx + Math.cos(angle) * dist;
    const py = cy + Math.sin(angle) * dist;
    ctx.fillStyle = i % 2 === 0 ? "#fef08a" : "#cbd5e1"; // Protons yellow, Neutrons light slate
    ctx.beginPath();
    ctx.arc(px, py, 2.5 * scale, 0, Math.PI * 2);
    ctx.fill();
  }

  // Nucleus Center Label
  ctx.fillStyle = "#ffffff";
  ctx.font = `bold ${Math.max(10, Math.round(11 * scale))}px sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(`+${z}e`, cx, cy);
  ctx.textBaseline = "alphabetic";

  // 3. Orbiting Electrons on each Shell
  shellElectrons.forEach((count, sIdx) => {
    if (count <= 0) return;
    const r = shellRadii[sIdx];
    const baseSpeed = (1.6 / Math.sqrt(sIdx + 1)) * speed;
    for (let e = 0; e < count; e++) {
      const offset = (e / count) * Math.PI * 2;
      const angle = offset + simTime * baseSpeed;
      const ex = cx + Math.cos(angle) * r;
      const ey = cy + Math.sin(angle) * r;

      const isExcitedElectron = (sIdx === activeExcitedShell && e === count - 1);

      // Subtle particle trail
      ctx.strokeStyle = isExcitedElectron ? "rgba(250, 204, 21, 0.4)" : "rgba(56, 189, 248, 0.35)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, r, angle - 0.25, angle);
      ctx.stroke();

      // Electron Sphere
      ctx.fillStyle = isExcitedElectron ? "#facc15" : "#38bdf8";
      ctx.shadowColor = isExcitedElectron ? "#facc15" : "#38bdf8";
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(ex, ey, 4.5 * scale, 0, Math.PI * 2);
      ctx.fill();

      // White hot center
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(ex, ey, 1.8 * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  });

  // 4. Photon Emission / Absorption Wave Packet when Excited
  if (activeExcitedShell > 0) {
    const photonAngle = (simTime * 1.5) % (Math.PI * 2);
    const waveDist = shellRadii[activeExcitedShell] + 25 * scale + ((simTime * 40) % 60);
    const wx = cx + Math.cos(photonAngle) * waveDist;
    const wy = cy + Math.sin(photonAngle) * waveDist;

    ctx.strokeStyle = "#a855f7";
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let w = -15; w <= 15; w++) {
      const px = wx + w * Math.cos(photonAngle + Math.PI / 2);
      const py = wy + w * Math.sin(photonAngle + Math.PI / 2) + Math.sin(w * 0.5 + simTime * 8) * 5;
      if (w === -15) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    ctx.fillStyle = "#e9d5ff";
    ctx.font = "bold 9.5px sans-serif";
    ctx.fillText("Photon: ΔE = hν", wx + 12, wy - 8);
  }

  // 5. Header HUD Card: Element Details
  ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
  ctx.strokeStyle = "rgba(56, 189, 248, 0.5)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(14, 14, Math.min(width - 28, 260), 68, 8);
  ctx.fill();
  ctx.stroke();

  // Chemical Symbol Badge
  ctx.fillStyle = "#0284c7";
  ctx.beginPath();
  ctx.roundRect(22, 22, 40, 52, 6);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 20px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(elem.sym, 42, 54);

  // Element info text
  ctx.textAlign = "left";
  ctx.fillStyle = "#f8fafc";
  ctx.font = "bold 13px sans-serif";
  ctx.fillText(`${elem.name} (Z = ${z}, A = ${elem.mass})`, 72, 36);

  ctx.fillStyle = "#38bdf8";
  ctx.font = "11px monospace";
  ctx.fillText(`Configuration: ${elem.k}, ${elem.l}, ${elem.m}, ${elem.n}`, 72, 52);

  const valenceElectrons = elem.n > 0 ? elem.n : elem.m > 0 ? elem.m : elem.l > 0 ? elem.l : elem.k;
  ctx.fillStyle = "#facc15";
  ctx.font = "bold 10px sans-serif";
  ctx.fillText(`Valence Electrons: ${valenceElectrons} | State: ${excitation > 1 ? `Excited (n=${excitation})` : "Ground"}`, 72, 68);

  ctx.restore();
}
