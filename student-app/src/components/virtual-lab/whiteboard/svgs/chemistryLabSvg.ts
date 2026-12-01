/**
 * chemistryLabSvg.ts
 * Chalkboard SVG diagrams for Chemistry and General Laboratory experiments:
 * 1. Acid-Base Titration & pH Scale (Burette, Conical Flask, Neutralization Formula)
 * 2. Water Electrolysis (Hofmann Voltameter, Cathode H2 / Anode O2, 2:1 Ratio)
 * 3. Default Generic STEM Experimental Setup Schematic
 */

/**
 * Acid-Base Titration & pH Scale Spectrum
 */
export function acidBasePhChalkSvg(): string {
  return `<svg viewBox="0 0 520 220" className="w-full max-w-lg mx-auto my-3 bg-[#0A1B16]/90 rounded-xl border border-emerald-500/30 shadow-inner">
  <!-- Burette & Stand -->
  <line x1="120" y1="10" x2="120" y2="210" stroke="#64748B" stroke-width="4" />
  <line x1="80" y1="210" x2="160" y2="210" stroke="#64748B" stroke-width="5" />
  <line x1="120" y1="60" x2="190" y2="60" stroke="#64748B" stroke-width="3" />
  <line x1="120" y1="130" x2="190" y2="130" stroke="#64748B" stroke-width="3" />

  <!-- Glass Burette Tube -->
  <rect x="185" y="15" width="16" height="110" fill="#38BDF8" fill-opacity="0.15" stroke="#38BDF8" stroke-width="1.5" rx="2" />
  <!-- Meniscus liquid level -->
  <rect x="186" y="45" width="14" height="80" fill="#38BDF8" fill-opacity="0.4" />
  <!-- Graduations -->
  <line x1="185" y1="35" x2="192" y2="35" stroke="#CBD5E1" stroke-width="1" />
  <line x1="185" y1="55" x2="192" y2="55" stroke="#CBD5E1" stroke-width="1" />
  <line x1="185" y1="75" x2="192" y2="75" stroke="#CBD5E1" stroke-width="1" />
  <line x1="185" y1="95" x2="192" y2="95" stroke="#CBD5E1" stroke-width="1" />
  <text x="210" y="40" fill="#38BDF8" font-size="10" font-family="sans-serif">Burette (0.1M NaOH Titrant)</text>

  <!-- Stopcock valve -->
  <circle cx="193" cy="128" r="4" fill="#FCD34D" />
  <line x1="188" y1="128" x2="198" y2="128" stroke="#FCD34D" stroke-width="2.5" />
  <!-- Falling drop -->
  <path d="M 193 140 C 191 143, 191 146, 193 148 C 195 146, 195 143, 193 140 Z" fill="#38BDF8" />

  <!-- Conical Flask (Erlenmeyer) -->
  <path d="M 188 152 L 198 152 L 218 198 L 168 198 Z" fill="#F43F5E" fill-opacity="0.25" stroke="#F43F5E" stroke-width="1.8" />
  <text x="225" y="180" fill="#F43F5E" font-size="10" font-family="sans-serif">Flask (0.1M HCl + Indicator)</text>

  <!-- pH Scale Color Spectrum -->
  <rect x="310" y="45" width="180" height="20" rx="4" fill="url(#phGradient)" stroke="#94A3B8" stroke-width="1" />
  <defs>
    <linearGradient id="phGradient" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#EF4444" />
      <stop offset="25%" stop-color="#F97316" />
      <stop offset="50%" stop-color="#22C55E" />
      <stop offset="75%" stop-color="#06B6D4" />
      <stop offset="100%" stop-color="#8B5CF6" />
    </linearGradient>
  </defs>
  <text x="310" y="35" fill="#EF4444" font-size="10" font-family="monospace">pH 1 (Acid)</text>
  <text x="390" y="35" fill="#22C55E" font-size="10" font-family="monospace">pH 7 (Neutral)</text>
  <text x="450" y="35" fill="#8B5CF6" font-size="10" font-family="monospace">pH 14 (Base)</text>

  <!-- Titration Neutralization Formula -->
  <text x="310" y="100" fill="#FCD34D" font-size="12" font-weight="bold" font-family="monospace">N₁V₁ = N₂V₂</text>
  <text x="310" y="125" fill="#E2E8F0" font-size="11" font-family="sans-serif">HCl + NaOH → NaCl + H₂O</text>
  <text x="310" y="150" fill="#34D399" font-size="11" font-family="sans-serif">Equivalence Point: pH = 7.00</text>
  <text x="310" y="172" fill="#F472B6" font-size="10" font-family="sans-serif">Phenolphthalein: Colorless → Pale Pink</text>
</svg>`;
}

/**
 * Hofmann Voltameter Electrolysis of Water
 */
export function waterElectrolysisChalkSvg(): string {
  return `<svg viewBox="0 0 520 220" className="w-full max-w-lg mx-auto my-3 bg-[#0A1B16]/90 rounded-xl border border-blue-500/30 shadow-inner">
  <!-- Hofmann Voltameter Tubes -->
  <!-- Left Tube: Cathode (H2) -->
  <rect x="140" y="30" width="28" height="130" fill="#38BDF8" fill-opacity="0.2" stroke="#38BDF8" stroke-width="2" rx="4" />
  <!-- Gas Volume collected (2 volumes) -->
  <rect x="141" y="31" width="26" height="50" fill="#0A1B16" />
  <text x="154" y="60" fill="#FCD34D" font-size="11" font-weight="bold" font-family="monospace" text-anchor="middle">2H₂ (g)</text>
  <text x="154" y="74" fill="#38BDF8" font-size="9" font-family="sans-serif" text-anchor="middle">Vol: 2X</text>

  <!-- Right Tube: Anode (O2) -->
  <rect x="230" y="30" width="28" height="130" fill="#38BDF8" fill-opacity="0.2" stroke="#38BDF8" stroke-width="2" rx="4" />
  <!-- Gas Volume collected (1 volume) -->
  <rect x="231" y="31" width="26" height="25" fill="#0A1B16" />
  <text x="244" y="47" fill="#34D399" font-size="11" font-weight="bold" font-family="monospace" text-anchor="middle">O₂ (g)</text>
  <text x="244" y="74" fill="#38BDF8" font-size="9" font-family="sans-serif" text-anchor="middle">Vol: 1X</text>

  <!-- Cross Connecting Tube -->
  <rect x="168" y="125" width="62" height="20" fill="#38BDF8" fill-opacity="0.3" stroke="#38BDF8" stroke-width="1.5" />

  <!-- Central Reservoir Tube -->
  <rect x="187" y="50" width="24" height="80" fill="#38BDF8" fill-opacity="0.25" stroke="#38BDF8" stroke-width="1.5" />
  <polygon points="175,50 223,50 205,30 193,30" fill="#38BDF8" fill-opacity="0.3" stroke="#38BDF8" stroke-width="1.5" />
  <text x="199" y="24" fill="#94A3B8" font-size="9" font-family="sans-serif" text-anchor="middle">H₂O + H₂SO₄</text>

  <!-- Electrodes -->
  <rect x="150" y="145" width="8" height="25" fill="#64748B" />
  <text x="120" y="180" fill="#38BDF8" font-size="10" font-family="monospace">Cathode (-)</text>

  <rect x="240" y="145" width="8" height="25" fill="#64748B" />
  <text x="270" y="180" fill="#EF4444" font-size="10" font-family="monospace">Anode (+)</text>

  <!-- DC Battery -->
  <line x1="154" y1="170" x2="154" y2="200" stroke="#94A3B8" stroke-width="2" />
  <line x1="154" y1="200" x2="190" y2="200" stroke="#94A3B8" stroke-width="2" />
  <line x1="190" y1="192" x2="190" y2="208" stroke="#38BDF8" stroke-width="3" />
  <line x1="198" y1="195" x2="198" y2="205" stroke="#94A3B8" stroke-width="2" />
  <line x1="206" y1="192" x2="206" y2="208" stroke="#38BDF8" stroke-width="3" />
  <line x1="214" y1="195" x2="214" y2="205" stroke="#94A3B8" stroke-width="2" />
  <line x1="214" y1="200" x2="244" y2="200" stroke="#94A3B8" stroke-width="2" />
  <line x1="244" y1="200" x2="244" y2="170" stroke="#94A3B8" stroke-width="2" />

  <!-- Reaction Formulas -->
  <text x="320" y="60" fill="#FCD34D" font-size="12" font-weight="bold" font-family="monospace">2H₂O(l) → 2H₂(g) + O₂(g)</text>
  <text x="320" y="90" fill="#38BDF8" font-size="10" font-family="sans-serif">Cathode: 2H⁺ + 2e⁻ → H₂(g)</text>
  <text x="320" y="112" fill="#34D399" font-size="10" font-family="sans-serif">Anode: 4OH⁻ → O₂(g) + 2H₂O + 4e⁻</text>
  <text x="320" y="140" fill="#F472B6" font-size="11" font-weight="bold" font-family="monospace">H₂ : O₂ Volume Ratio = 2 : 1</text>
</svg>`;
}

/**
 * General Laboratory Setup Schematic for any other simulation
 */
export function defaultLabChalkSvg(): string {
  return `<svg viewBox="0 0 520 200" className="w-full max-w-lg mx-auto my-3 bg-[#0A1B16]/90 rounded-xl border border-emerald-500/30 shadow-inner">
  <!-- Laboratory Table -->
  <line x1="30" y1="150" x2="490" y2="150" stroke="#64748B" stroke-width="3" />
  <line x1="80" y1="150" x2="70" y2="190" stroke="#64748B" stroke-width="3" />
  <line x1="440" y1="150" x2="450" y2="190" stroke="#64748B" stroke-width="3" />

  <!-- Specimen / Sensor Apparatus Chamber -->
  <rect x="180" y="60" width="160" height="90" fill="#1E293B" stroke="#38BDF8" stroke-width="2" rx="8" />
  <circle cx="260" cy="105" r="30" fill="#0A1B16" stroke="#34D399" stroke-width="2" stroke-dasharray="3,3" />
  <circle cx="260" cy="105" r="10" fill="#FCD34D" />
  <text x="260" y="109" fill="#0A1B16" font-size="10" font-weight="bold" font-family="sans-serif" text-anchor="middle">ACTIVE</text>
  <text x="260" y="45" fill="#38BDF8" font-size="11" font-family="sans-serif" text-anchor="middle">Experimental Setup</text>

  <!-- Input Signal / Probes -->
  <line x1="90" y1="105" x2="180" y2="105" stroke="#FCD34D" stroke-width="2" />
  <polygon points="180,105 172,100 172,110" fill="#FCD34D" />
  <text x="135" y="95" fill="#FCD34D" font-size="10" font-family="monospace" text-anchor="middle">Input Probes</text>

  <!-- Output Sensor / Detector -->
  <line x1="340" y1="105" x2="430" y2="105" stroke="#34D399" stroke-width="2" />
  <polygon points="430,105 422,100 422,110" fill="#34D399" />
  <text x="385" y="95" fill="#34D399" font-size="10" font-family="monospace" text-anchor="middle">Live Sensors</text>

  <!-- Readout Digital Display -->
  <rect x="360" y="120" width="100" height="30" fill="#0A1B16" stroke="#34D399" stroke-width="1.5" rx="4" />
  <text x="410" y="140" fill="#34D399" font-size="11" font-weight="bold" font-family="monospace" text-anchor="middle">Calibrated</text>
</svg>`;
}
