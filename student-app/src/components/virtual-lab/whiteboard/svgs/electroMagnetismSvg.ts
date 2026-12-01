/**
 * electroMagnetismSvg.ts
 * Chalkboard SVG diagrams for Electromagnetism and Modern Physics experiments:
 * 1. Ohm's Law (Circuit, Resistor, Ammeter, Voltmeter, Rheostat)
 * 2. Photoelectric Effect (Vacuum Tube, Cathode/Anode, Incident Photons, Work Function)
 * 3. Faraday's Law & Electromagnetic Induction (Magnet, Solenoid Coil, Galvanometer)
 */

/**
 * Ohm's Law Circuit Diagram
 */
export function ohmsLawChalkSvg(params: Record<string, number> = {}): string {
  const v = params.voltage ?? 6;
  const r = params.resistance ?? 10;
  const i = (v / r).toFixed(2);

  return `<svg viewBox="0 0 520 220" className="w-full max-w-lg mx-auto my-3 bg-[#0A1B16]/90 rounded-xl border border-amber-500/30 shadow-inner">
  <!-- Circuit Wires -->
  <rect x="60" y="40" width="400" height="140" fill="none" stroke="#94A3B8" stroke-width="2.5" rx="10" />

  <!-- DC Battery (Top branch) -->
  <rect x="180" y="32" width="70" height="16" fill="#0A1B16" />
  <line x1="200" y1="28" x2="200" y2="52" stroke="#38BDF8" stroke-width="3.5" />
  <line x1="210" y1="34" x2="210" y2="46" stroke="#94A3B8" stroke-width="2" />
  <line x1="220" y1="28" x2="220" y2="52" stroke="#38BDF8" stroke-width="3.5" />
  <line x1="230" y1="34" x2="230" y2="46" stroke="#94A3B8" stroke-width="2" />
  <text x="185" y="24" fill="#38BDF8" font-size="11" font-weight="bold" font-family="monospace">+  Battery (${v}V)  -</text>

  <!-- Switch / Key (Right top branch) -->
  <rect x="330" y="32" width="50" height="16" fill="#0A1B16" />
  <circle cx="340" cy="40" r="3" fill="#E2E8F0" />
  <circle cx="370" cy="40" r="3" fill="#E2E8F0" />
  <line x1="340" y1="40" x2="368" y2="40" stroke="#34D399" stroke-width="2.5" />
  <text x="355" y="24" fill="#34D399" font-size="10" font-family="monospace" text-anchor="middle">Key [K] Closed</text>

  <!-- Ammeter (Right vertical branch) -->
  <circle cx="460" cy="110" r="18" fill="#0A1B16" stroke="#FCD34D" stroke-width="2.5" />
  <text x="460" y="115" fill="#FCD34D" font-size="13" font-weight="bold" font-family="monospace" text-anchor="middle">A</text>
  <text x="490" y="114" fill="#FCD34D" font-size="11" font-family="monospace">I = ${i} A</text>

  <!-- Resistor (Bottom branch) -->
  <rect x="200" y="172" width="120" height="16" fill="#0A1B16" />
  <path d="M 200 180 L 210 170 L 220 190 L 230 170 L 240 190 L 250 170 L 260 190 L 270 170 L 280 190 L 290 170 L 300 190 L 310 180" fill="none" stroke="#F43F5E" stroke-width="2.5" />
  <text x="255" y="208" fill="#F43F5E" font-size="11" font-weight="bold" font-family="monospace" text-anchor="middle">Resistor R = ${r} Ω</text>

  <!-- Voltmeter connected in parallel across Resistor -->
  <line x1="190" y1="180" x2="190" y2="140" stroke="#34D399" stroke-width="1.5" stroke-dasharray="3,3" />
  <line x1="190" y1="140" x2="230" y2="140" stroke="#34D399" stroke-width="1.5" />
  <circle cx="255" cy="140" r="16" fill="#0A1B16" stroke="#34D399" stroke-width="2" />
  <text x="255" y="145" fill="#34D399" font-size="12" font-weight="bold" font-family="monospace" text-anchor="middle">V</text>
  <line x1="280" y1="140" x2="320" y2="140" stroke="#34D399" stroke-width="1.5" />
  <line x1="320" y1="140" x2="320" y2="180" stroke="#34D399" stroke-width="1.5" stroke-dasharray="3,3" />

  <!-- Rheostat / Variable Resistance (Left branch) -->
  <rect x="52" y="85" width="16" height="50" fill="#0A1B16" />
  <path d="M 60 85 L 54 95 L 66 105 L 54 115 L 66 125 L 60 135" fill="none" stroke="#94A3B8" stroke-width="2" />
  <line x1="45" y1="130" x2="75" y2="90" stroke="#FCD34D" stroke-width="1.5" />
  <polygon points="75,90 70,95 77,97" fill="#FCD34D" />
  <text x="25" y="114" fill="#94A3B8" font-size="9" font-family="monospace">Rh</text>

  <!-- Current Direction Arrows -->
  <polygon points="120,36 130,40 120,44" fill="#38BDF8" />
  <text x="125" y="30" fill="#38BDF8" font-size="10" font-family="monospace">Current I →</text>
  <polygon points="400,184 390,180 400,176" fill="#38BDF8" />
</svg>`;
}

/**
 * Einstein's Photoelectric Effect Apparatus
 */
export function photoelectricChalkSvg(): string {
  return `<svg viewBox="0 0 520 220" className="w-full max-w-lg mx-auto my-3 bg-[#0A1B16]/90 rounded-xl border border-amber-500/30 shadow-inner">
  <!-- Quartz Vacuum Tube -->
  <ellipse cx="220" cy="90" rx="140" ry="60" fill="#1E293B" fill-opacity="0.3" stroke="#38BDF8" stroke-width="2" />
  <text x="220" y="45" fill="#38BDF8" font-size="10" font-family="sans-serif" text-anchor="middle">Evacuated Quartz Envelope</text>

  <!-- Cathode (Photosensitive Emitter) -->
  <rect x="110" y="60" width="12" height="60" fill="#64748B" stroke="#CBD5E1" stroke-width="2" rx="2" />
  <text x="115" y="135" fill="#CBD5E1" font-size="10" font-family="monospace" text-anchor="middle">Cathode (-)</text>

  <!-- Anode (Collector) -->
  <rect x="310" y="60" width="12" height="60" fill="#64748B" stroke="#CBD5E1" stroke-width="2" rx="2" />
  <text x="315" y="135" fill="#CBD5E1" font-size="10" font-family="monospace" text-anchor="middle">Anode (+)</text>

  <!-- Incident Photons (h*nu) -->
  <path d="M 40 40 Q 60 48 80 40 Q 100 32 120 70" fill="none" stroke="#FCD34D" stroke-width="2" />
  <polygon points="120,70 114,64 122,62" fill="#FCD34D" />
  <text x="50" y="30" fill="#FCD34D" font-size="11" font-weight="bold" font-family="monospace">Photons (E = hν)</text>

  <!-- Emitted Photoelectrons -->
  <circle cx="150" cy="75" r="4" fill="#38BDF8" />
  <line x1="150" y1="75" x2="185" y2="75" stroke="#38BDF8" stroke-width="2" />
  <polygon points="185,75 180,72 180,78" fill="#38BDF8" />

  <circle cx="170" cy="95" r="4" fill="#38BDF8" />
  <line x1="170" y1="95" x2="215" y2="95" stroke="#38BDF8" stroke-width="2" />
  <polygon points="215,95 210,92 210,98" fill="#38BDF8" />

  <circle cx="160" cy="110" r="4" fill="#38BDF8" />
  <line x1="160" y1="110" x2="200" y2="110" stroke="#38BDF8" stroke-width="2" />
  <polygon points="200,110 195,107 195,113" fill="#38BDF8" />
  <text x="210" y="125" fill="#38BDF8" font-size="10" font-family="monospace">Photoelectrons e⁻</text>

  <!-- Circuit with Battery & Microammeter -->
  <line x1="116" y1="120" x2="116" y2="185" stroke="#94A3B8" stroke-width="2" />
  <line x1="116" y1="185" x2="220" y2="185" stroke="#94A3B8" stroke-width="2" />

  <circle cx="235" cy="185" r="14" fill="#0A1B16" stroke="#FCD34D" stroke-width="2" />
  <text x="235" y="190" fill="#FCD34D" font-size="11" font-family="monospace" text-anchor="middle">μA</text>

  <line x1="250" y1="185" x2="316" y2="185" stroke="#94A3B8" stroke-width="2" />
  <line x1="316" y1="185" x2="316" y2="120" stroke="#94A3B8" stroke-width="2" />

  <!-- Einstein's Photoelectric Equation -->
  <text x="360" y="45" fill="#34D399" font-size="12" font-weight="bold" font-family="monospace">K_max = hν - Φ</text>
  <text x="360" y="70" fill="#E2E8F0" font-size="10" font-family="sans-serif">e · V₀ = h(ν - ν₀)</text>
  <text x="360" y="95" fill="#A7F3D0" font-size="10" font-family="sans-serif">Φ = Work Function</text>
  <text x="360" y="115" fill="#FCD34D" font-size="10" font-family="sans-serif">V₀ = Stopping Potential</text>
</svg>`;
}

/**
 * Faraday's Electromagnetic Induction & Lenz's Law
 */
export function faradayInductionChalkSvg(): string {
  return `<svg viewBox="0 0 520 220" className="w-full max-w-lg mx-auto my-3 bg-[#0A1B16]/90 rounded-xl border border-emerald-500/30 shadow-inner">
  <!-- Bar Magnet (Moving towards coil) -->
  <rect x="50" y="80" width="55" height="40" fill="#EF4444" stroke="#FCA5A5" stroke-width="2" />
  <text x="77" y="105" fill="#FFFFFF" font-size="14" font-weight="bold" font-family="monospace" text-anchor="middle">N</text>
  <rect x="105" y="80" width="55" height="40" fill="#3B82F6" stroke="#93C5FD" stroke-width="2" />
  <text x="132" y="105" fill="#FFFFFF" font-size="14" font-weight="bold" font-family="monospace" text-anchor="middle">S</text>

  <!-- Velocity Vector -->
  <line x1="80" y1="60" x2="140" y2="60" stroke="#FCD34D" stroke-width="2.5" />
  <polygon points="140,60 132,56 132,64" fill="#FCD34D" />
  <text x="110" y="50" fill="#FCD34D" font-size="11" font-family="monospace" text-anchor="middle">Velocity v →</text>

  <!-- Solenoid Coil (Helical Loops) -->
  <rect x="230" y="65" width="130" height="70" fill="#1E293B" rx="8" stroke="#475569" stroke-width="1.5" />
  <path d="M 240 65 Q 260 100 240 135 M 265 65 Q 285 100 265 135 M 290 65 Q 310 100 290 135 M 315 65 Q 335 100 315 135 M 340 65 Q 360 100 340 135" fill="none" stroke="#F59E0B" stroke-width="4" />
  <text x="295" y="55" fill="#F59E0B" font-size="11" font-family="sans-serif" text-anchor="middle">Solenoid Coil (N Turns)</text>

  <!-- Connecting Wires & Galvanometer -->
  <line x1="240" y1="135" x2="240" y2="180" stroke="#94A3B8" stroke-width="2" />
  <line x1="240" y1="180" x2="280" y2="180" stroke="#94A3B8" stroke-width="2" />

  <circle cx="295" cy="180" r="16" fill="#0A1B16" stroke="#34D399" stroke-width="2" />
  <text x="295" y="174" fill="#34D399" font-size="9" font-family="monospace" text-anchor="middle">G</text>
  <!-- Deflected Needle -->
  <line x1="295" y1="180" x2="305" y2="168" stroke="#EF4444" stroke-width="2" />

  <line x1="310" y1="180" x2="340" y2="180" stroke="#94A3B8" stroke-width="2" />
  <line x1="340" y1="180" x2="340" y2="135" stroke="#94A3B8" stroke-width="2" />

  <!-- Faraday-Lenz Law Formula -->
  <text x="390" y="80" fill="#34D399" font-size="13" font-weight="bold" font-family="monospace">ε = -N (dΦ_B / dt)</text>
  <text x="390" y="105" fill="#FCD34D" font-size="11" font-family="sans-serif">Lenz's Law (Opposes cause)</text>
  <text x="390" y="130" fill="#E2E8F0" font-size="10" font-family="sans-serif">Φ_B = B · A · cos θ</text>
  <text x="390" y="150" fill="#38BDF8" font-size="10" font-family="sans-serif">Induced Current I = ε / R</text>
</svg>`;
}
