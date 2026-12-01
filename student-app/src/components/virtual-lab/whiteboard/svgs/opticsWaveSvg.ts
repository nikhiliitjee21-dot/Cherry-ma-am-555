/**
 * opticsWaveSvg.ts
 * Chalkboard SVG diagrams for Optics and Wave experiments:
 * 1. Ray Optics (Convex / Concave Lens)
 * 2. Young's Double Slit Interference
 */

/**
 * Convex & Concave Lens Ray Diagram
 */
export function opticsLensChalkSvg(params: Record<string, number> = {}): string {
  const u = params.objectDistance ?? 160;
  const isConvex = (params.lensType ?? 1) === 1;

  return `<svg viewBox="0 0 520 220" className="w-full max-w-lg mx-auto my-3 bg-[#0A1B16]/90 rounded-xl border border-emerald-500/30 shadow-inner">
  <defs>
    <filter id="opticsGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="1.5" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>

  <!-- Optical Bench Axis -->
  <line x1="20" y1="110" x2="500" y2="110" stroke="#475569" stroke-width="1.5" stroke-dasharray="4,4" />
  <text x="490" y="105" fill="#94A3B8" font-size="10" font-family="monospace">Principal Axis</text>

  <!-- Central Lens -->
  ${
    isConvex
      ? `<path d="M 260 25 Q 285 110 260 195 Q 235 110 260 25" fill="none" stroke="#38BDF8" stroke-width="3" filter="url(#opticsGlow)" />
         <line x1="260" y1="20" x2="260" y2="200" stroke="#38BDF8" stroke-width="1" stroke-dasharray="2,2" opacity="0.6" />`
      : `<path d="M 250 25 Q 268 110 250 195 L 270 195 Q 252 110 270 25 Z" fill="none" stroke="#38BDF8" stroke-width="2.5" filter="url(#opticsGlow)" />`
  }
  <text x="260" y="212" fill="#38BDF8" font-size="11" font-weight="bold" font-family="sans-serif" text-anchor="middle">
    ${isConvex ? "Convex Lens (Converging)" : "Concave Lens (Diverging)"}
  </text>
  <circle cx="260" cy="110" r="3" fill="#38BDF8" />
  <text x="260" y="125" fill="#38BDF8" font-size="11" font-family="monospace" text-anchor="middle">O (0,0)</text>

  <!-- Focal Points -->
  <!-- Left F1, 2F1 -->
  <circle cx="180" cy="110" r="3" fill="#FCD34D" />
  <text x="180" y="125" fill="#FCD34D" font-size="10" font-family="monospace" text-anchor="middle">F₁</text>
  <circle cx="100" cy="110" r="2.5" fill="#CBD5E1" />
  <text x="100" y="125" fill="#94A3B8" font-size="9" font-family="monospace" text-anchor="middle">2F₁</text>

  <!-- Right F2, 2F2 -->
  <circle cx="340" cy="110" r="3" fill="#FCD34D" />
  <text x="340" y="125" fill="#FCD34D" font-size="10" font-family="monospace" text-anchor="middle">F₂</text>
  <circle cx="420" cy="110" r="2.5" fill="#CBD5E1" />
  <text x="420" y="125" fill="#94A3B8" font-size="9" font-family="monospace" text-anchor="middle">2F₂</text>

  <!-- Object Arrow (u = -160) -->
  <line x1="80" y1="110" x2="80" y2="55" stroke="#FCD34D" stroke-width="3" />
  <polygon points="76,60 84,60 80,50" fill="#FCD34D" />
  <text x="80" y="44" fill="#FCD34D" font-size="11" font-weight="bold" font-family="sans-serif" text-anchor="middle">Object (u = -${u}cm)</text>

  <!-- Ray 1: Parallel to Axis then through Focus F2 -->
  <line x1="80" y1="55" x2="260" y2="55" stroke="#F43F5E" stroke-width="2" />
  <line x1="260" y1="55" x2="430" y2="165" stroke="#F43F5E" stroke-width="2" />
  <polygon points="170,52 178,55 170,58" fill="#F43F5E" />
  <polygon points="345,107 353,113 348,118" fill="#F43F5E" />

  <!-- Ray 2: Through Optical Center O without deviation -->
  <line x1="80" y1="55" x2="430" y2="165" stroke="#34D399" stroke-width="2" />
  <polygon points="170,83 178,88 174,93" fill="#34D399" />

  <!-- Image Arrow (v = +305cm) -->
  <line x1="430" y1="110" x2="430" y2="165" stroke="#34D399" stroke-width="3" stroke-dasharray="1,0" />
  <polygon points="426,160 434,160 430,170" fill="#34D399" />
  <text x="430" y="185" fill="#34D399" font-size="11" font-weight="bold" font-family="sans-serif" text-anchor="middle">Image (Real, Inverted)</text>

  <!-- Formulas indicator on blackboard -->
  <text x="25" y="30" fill="#E2E8F0" font-size="11" font-family="monospace">1/f = 1/v - 1/u</text>
  <text x="25" y="46" fill="#A7F3D0" font-size="10" font-family="monospace">m = v / u = hi / ho</text>
</svg>`;
}

/**
 * Young's Double Slit Wave Interference Schematic
 */
export function doubleSlitChalkSvg(): string {
  return `<svg viewBox="0 0 520 220" className="w-full max-w-lg mx-auto my-3 bg-[#0A1B16]/90 rounded-xl border border-cyan-500/30 shadow-inner">
  <!-- Monochromatic Laser Source -->
  <rect x="20" y="95" width="50" height="30" fill="#1E293B" stroke="#F43F5E" stroke-width="2" rx="4" />
  <text x="45" y="114" fill="#F43F5E" font-size="9" font-family="monospace" text-anchor="middle">Laser (λ)</text>
  <line x1="70" y1="110" x2="150" y2="110" stroke="#F43F5E" stroke-width="3" />

  <!-- Double Slit Barrier -->
  <rect x="150" y="20" width="8" height="70" fill="#64748B" />
  <rect x="150" y="100" width="8" height="20" fill="#64748B" />
  <rect x="150" y="130" width="8" height="70" fill="#64748B" />
  <text x="135" y="95" fill="#38BDF8" font-size="10" font-family="monospace">S₁</text>
  <text x="135" y="132" fill="#38BDF8" font-size="10" font-family="monospace">S₂</text>
  <line x1="170" y1="95" x2="170" y2="125" stroke="#FCD34D" stroke-width="1.5" />
  <text x="180" y="112" fill="#FCD34D" font-size="10" font-family="monospace">d</text>

  <!-- Waves overlapping -->
  <path d="M 158 95 Q 230 70 320 60" fill="none" stroke="#38BDF8" stroke-width="1.5" stroke-dasharray="3,3" />
  <path d="M 158 125 Q 230 110 320 60" fill="none" stroke="#38BDF8" stroke-width="1.5" stroke-dasharray="3,3" />

  <!-- Screen at Distance D -->
  <rect x="330" y="20" width="10" height="180" fill="#334155" stroke="#94A3B8" stroke-width="1.5" />
  <text x="335" y="212" fill="#94A3B8" font-size="10" font-family="monospace" text-anchor="middle">Screen</text>
  <text x="240" y="210" fill="#CBD5E1" font-size="10" font-family="monospace">Distance D</text>

  <!-- Interference Fringes on Screen -->
  <rect x="345" y="40" width="30" height="8" fill="#F43F5E" />
  <rect x="345" y="60" width="30" height="8" fill="#1E293B" />
  <rect x="345" y="80" width="45" height="10" fill="#F43F5E" />
  <rect x="345" y="105" width="60" height="14" fill="#F43F5E" />
  <text x="415" y="115" fill="#FCD34D" font-size="10" font-weight="bold" font-family="monospace">Central Max (y=0)</text>
  <rect x="345" y="130" width="45" height="10" fill="#F43F5E" />
  <rect x="345" y="150" width="30" height="8" fill="#1E293B" />
  <rect x="345" y="170" width="30" height="8" fill="#F43F5E" />

  <!-- Fringe Width Formula -->
  <text x="390" y="40" fill="#34D399" font-size="12" font-weight="bold" font-family="monospace">β = (λ · D) / d</text>
  <text x="390" y="62" fill="#E2E8F0" font-size="10" font-family="sans-serif">Δx = d sin θ = nλ</text>
</svg>`;
}
