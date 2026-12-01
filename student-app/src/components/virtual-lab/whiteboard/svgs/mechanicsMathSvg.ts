/**
 * mechanicsMathSvg.ts
 * Chalkboard SVG diagrams for Mechanics and Mathematics:
 * 1. Simple Harmonic Motion (Pendulum Motion & Restoring Force)
 * 2. Trigonometric Unit Circle (cos, sin projections & identities)
 */

/**
 * Simple Pendulum SHM & Free-Body Forces
 */
export function pendulumMotionChalkSvg(): string {
  return `<svg viewBox="0 0 520 220" className="w-full max-w-lg mx-auto my-3 bg-[#0A1B16]/90 rounded-xl border border-emerald-500/30 shadow-inner">
  <!-- Ceiling Support -->
  <line x1="160" y1="20" x2="360" y2="20" stroke="#64748B" stroke-width="4" />
  <line x1="180" y1="20" x2="170" y2="10" stroke="#64748B" stroke-width="2" />
  <line x1="220" y1="20" x2="210" y2="10" stroke="#64748B" stroke-width="2" />
  <line x1="260" y1="20" x2="250" y2="10" stroke="#64748B" stroke-width="2" />
  <line x1="300" y1="20" x2="290" y2="10" stroke="#64748B" stroke-width="2" />
  <line x1="340" y1="20" x2="330" y2="10" stroke="#64748B" stroke-width="2" />

  <!-- Pivot Point O -->
  <circle cx="260" cy="20" r="4" fill="#FCD34D" />
  <text x="260" y="36" fill="#FCD34D" font-size="10" font-family="monospace" text-anchor="middle">Pivot O</text>

  <!-- Equilibrium Dashed Line -->
  <line x1="260" y1="20" x2="260" y2="185" stroke="#475569" stroke-width="1.5" stroke-dasharray="4,4" />

  <!-- String of Length L at Angle theta -->
  <line x1="260" y1="20" x2="340" y2="160" stroke="#38BDF8" stroke-width="2" />
  <text x="310" y="85" fill="#38BDF8" font-size="11" font-family="monospace">Length L</text>

  <!-- Angle theta Arc -->
  <path d="M 260 65 A 45 45 0 0 1 278 61" fill="none" stroke="#FCD34D" stroke-width="2" />
  <text x="272" y="80" fill="#FCD34D" font-size="11" font-family="monospace">θ</text>

  <!-- Bob at displaced position -->
  <circle cx="340" cy="160" r="16" fill="#34D399" stroke="#E2E8F0" stroke-width="2" />
  <text x="340" y="164" fill="#0A1B16" font-size="10" font-weight="bold" font-family="sans-serif" text-anchor="middle">m</text>

  <!-- Force Vectors -->
  <!-- Tension T -->
  <line x1="340" y1="160" x2="305" y2="95" stroke="#38BDF8" stroke-width="2" />
  <polygon points="305,95 307,103 313,99" fill="#38BDF8" />
  <text x="295" y="110" fill="#38BDF8" font-size="10" font-family="monospace">Tension T</text>

  <!-- Gravity mg -->
  <line x1="340" y1="160" x2="340" y2="210" stroke="#F43F5E" stroke-width="2" />
  <polygon points="340,210 336,202 344,202" fill="#F43F5E" />
  <text x="348" y="208" fill="#F43F5E" font-size="10" font-family="monospace">mg</text>

  <!-- Restoring Component mg sin(theta) -->
  <line x1="340" y1="160" x2="295" y2="182" stroke="#FCD34D" stroke-width="2" />
  <polygon points="295,182 303,178 301,186" fill="#FCD34D" />
  <text x="235" y="196" fill="#FCD34D" font-size="9" font-family="monospace">F = -mg sin(θ)</text>

  <!-- Time Period Formula -->
  <text x="30" y="50" fill="#A7F3D0" font-size="13" font-weight="bold" font-family="monospace">T = 2π √(L / g)</text>
  <text x="30" y="75" fill="#E2E8F0" font-size="10" font-family="sans-serif">• Independent of mass (m)</text>
  <text x="30" y="95" fill="#E2E8F0" font-size="10" font-family="sans-serif">• Independent of amplitude (for small θ)</text>
  <text x="30" y="115" fill="#E2E8F0" font-size="10" font-family="sans-serif">• g = 9.8 m/s²</text>
</svg>`;
}

/**
 * Trigonometric Unit Circle
 */
export function trigUnitCircleChalkSvg(): string {
  return `<svg viewBox="0 0 520 220" className="w-full max-w-lg mx-auto my-3 bg-[#0A1B16]/90 rounded-xl border border-cyan-500/30 shadow-inner">
  <!-- Coordinate Axes -->
  <line x1="50" y1="110" x2="370" y2="110" stroke="#64748B" stroke-width="1.5" />
  <line x1="210" y1="20" x2="210" y2="200" stroke="#64748B" stroke-width="1.5" />
  <text x="375" y="114" fill="#94A3B8" font-size="11" font-family="monospace">X</text>
  <text x="210" y="14" fill="#94A3B8" font-size="11" font-family="monospace" text-anchor="middle">Y</text>
  <text x="200" y="125" fill="#94A3B8" font-size="10" font-family="monospace">O</text>

  <!-- Unit Circle (R = 75) -->
  <circle cx="210" cy="110" r="75" fill="none" stroke="#38BDF8" stroke-width="2" />
  <text x="288" y="125" fill="#38BDF8" font-size="9" font-family="monospace">(1, 0)</text>
  <text x="210" y="45" fill="#38BDF8" font-size="9" font-family="monospace" text-anchor="middle">(0, 1)</text>

  <!-- Radius Vector at angle theta = 45 deg -->
  <line x1="210" y1="110" x2="263" y2="57" stroke="#FCD34D" stroke-width="2.5" />
  <circle cx="263" cy="57" r="4" fill="#34D399" />
  <text x="270" y="52" fill="#34D399" font-size="11" font-weight="bold" font-family="monospace">P(cos θ, sin θ)</text>

  <!-- Angle arc -->
  <path d="M 240 110 A 30 30 0 0 0 231 89" fill="none" stroke="#FCD34D" stroke-width="2" />
  <text x="242" y="98" fill="#FCD34D" font-size="10" font-family="monospace">θ</text>

  <!-- cos(theta) projection (horizontal amber line) -->
  <line x1="210" y1="110" x2="263" y2="110" stroke="#FCD34D" stroke-width="3" />
  <text x="235" y="124" fill="#FCD34D" font-size="10" font-weight="bold" font-family="monospace" text-anchor="middle">cos θ</text>

  <!-- sin(theta) projection (vertical emerald line) -->
  <line x1="263" y1="110" x2="263" y2="57" stroke="#34D399" stroke-width="3" />
  <text x="275" y="85" fill="#34D399" font-size="10" font-weight="bold" font-family="monospace">sin θ</text>

  <!-- Fundamental Identities on Board -->
  <text x="400" y="50" fill="#A7F3D0" font-size="12" font-weight="bold" font-family="monospace">sin²θ + cos²θ = 1</text>
  <text x="400" y="78" fill="#FCD34D" font-size="11" font-family="monospace">tan θ = sin θ / cos θ</text>
  <text x="400" y="106" fill="#38BDF8" font-size="11" font-family="monospace">sec²θ - tan²θ = 1</text>
  <text x="400" y="134" fill="#F472B6" font-size="11" font-family="monospace">cosec²θ - cot²θ = 1</text>
</svg>`;
}
