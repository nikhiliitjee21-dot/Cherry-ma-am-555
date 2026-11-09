/**
 * boardStarterNotes.ts
 * Provides structured high-yield starter notes with KaTeX equations and SVG diagrams.
 * Used for zero-state blackboard auto-seeding across both client and server.
 *
 * Strict < 150 LOC, 100% modular.
 */

export function getStarterNotesForSubject(subject?: string): string {
  const s = (subject || "").toLowerCase();

  if (s.includes("chem")) {
    return `# Chemical Reactions and Equations
\`\`\`xml
<svg viewBox="0 0 500 220" xmlns="http://www.w3.org/2000/svg">
  <rect x="30" y="50" width="130" height="90" rx="12" fill="none" stroke="#FCD34D" stroke-width="2.5" stroke-dasharray="6,4"/>
  <text x="95" y="90" fill="#FCD34D" font-size="14" font-weight="bold" text-anchor="middle">Reactants</text>
  <text x="95" y="115" fill="#FFFFFF" font-size="12" text-anchor="middle">2H₂ + O₂</text>
  <path d="M 180 95 L 290 95" stroke="#34D399" stroke-width="3"/>
  <polygon points="290,95 278,90 278,100" fill="#34D399"/>
  <text x="235" y="80" fill="#34D399" font-size="11" font-weight="bold" text-anchor="middle">Catalyst / Heat (Δ)</text>
  <rect x="310" y="50" width="150" height="90" rx="12" fill="none" stroke="#34D399" stroke-width="2.5"/>
  <text x="385" y="90" fill="#34D399" font-size="14" font-weight="bold" text-anchor="middle">Products</text>
  <text x="385" y="115" fill="#FFFFFF" font-size="12" text-anchor="middle">2H₂O (Liquid)</text>
</svg>
\`\`\`
### 💡 Core Concept: Law of Conservation of Mass
Matter can neither be created nor destroyed in a chemical reaction. Total mass of reactants must equal total mass of products.

### 📐 Balanced Chemical Equation:
$$2\\text{Mg} + \\text{O}_2 \\xrightarrow{\\Delta} 2\\text{MgO}$$
*जहाँ / Where: Magnesium ribbon burns in Oxygen with dazzling white flame to form basic Magnesium Oxide powder.*

### ⚠️ Exam Trap Alert:
Always balance diatomic gaseous states ($\\text{O}_2, \\text{H}_2, \\text{Cl}_2$) first before balancing metal coefficients!`;
  }

  if (s.includes("math")) {
    return `# Quadratic Equations & Roots
\`\`\`xml
<svg viewBox="0 0 500 220" xmlns="http://www.w3.org/2000/svg">
  <line x1="50" y1="160" x2="450" y2="160" stroke="#FFFFFF" stroke-width="2"/>
  <line x1="250" y1="20" x2="250" y2="200" stroke="#FFFFFF" stroke-width="2"/>
  <path d="M 110 30 Q 250 230 390 30" fill="none" stroke="#FCD34D" stroke-width="3.5"/>
  <circle cx="165" cy="160" r="5" fill="#34D399"/>
  <circle cx="335" cy="160" r="5" fill="#34D399"/>
  <text x="165" y="185" fill="#34D399" font-size="12" font-weight="bold" text-anchor="middle">Root α</text>
  <text x="335" y="185" fill="#34D399" font-size="12" font-weight="bold" text-anchor="middle">Root β</text>
  <text x="250" y="45" fill="#FCD34D" font-size="13" font-weight="bold" text-anchor="middle">Parabola: y = ax² + bx + c</text>
</svg>
\`\`\`
### 💡 Core Concept: Nature of Roots & Discriminant
The Discriminant ($D = b^2 - 4ac$) determines the geometric intersection of the quadratic parabola with the x-axis:
• $D > 0$: Two distinct real roots (2 x-intercepts).
• $D = 0$: Real & equal coincident roots (touches x-axis at vertex).
• $D < 0$: No real roots (imaginary conjugate pair).

### 📐 Quadratic Shridharacharya Formula:
$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$

### ⚠️ Exam Trap Alert:
Check if coefficient $a \\neq 0$. If $a = 0$, the equation degenerates into a linear equation!`;
  }

  if (s.includes("bio")) {
    return `# Life Processes: Photosynthesis & Energy
\`\`\`xml
<svg viewBox="0 0 500 220" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="250" cy="110" rx="160" ry="75" fill="none" stroke="#34D399" stroke-width="2.5"/>
  <text x="250" y="80" fill="#34D399" font-size="14" font-weight="bold" text-anchor="middle">Chloroplast Organelle</text>
  <rect x="130" y="105" width="100" height="50" rx="8" fill="none" stroke="#FCD34D" stroke-width="2"/>
  <text x="180" y="135" fill="#FCD34D" font-size="11" text-anchor="middle">Light Reaction (Thylakoid)</text>
  <rect x="270" y="105" width="100" height="50" rx="8" fill="none" stroke="#FFFFFF" stroke-width="2"/>
  <text x="320" y="135" fill="#FFFFFF" font-size="11" text-anchor="middle">Calvin Cycle (Stroma)</text>
</svg>
\`\`\`
### 💡 Core Concept: Autotrophic Energy Transduction
Green plants synthesize organic glucose from inorganic carbon dioxide and water using radiant solar photons captured by chlorophyll.

### 📐 Balanced Bio-Chemical Equation:
$$6\\text{CO}_2 + 12\\text{H}_2\\text{O} \\xrightarrow[\\text{Chlorophyll}]{\\text{Sunlight}} \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2 + 6\\text{H}_2\\text{O}$$

### ⚠️ Exam Trap Alert:
The oxygen released during photosynthesis originates from the photolysis of **water ($\\text{H}_2\\text{O}$)**, NOT from carbon dioxide!`;
  }

  // Default Physics: Newton's Laws
  return `# Newton's Laws of Motion & Momentum
\`\`\`xml
<svg viewBox="0 0 500 220" xmlns="http://www.w3.org/2000/svg">
  <line x1="40" y1="160" x2="460" y2="160" stroke="#FFFFFF" stroke-width="2"/>
  <rect x="170" y="80" width="120" height="80" rx="10" fill="none" stroke="#34D399" stroke-width="3"/>
  <text x="230" y="125" fill="#34D399" font-size="15" font-weight="bold" text-anchor="middle">Mass m</text>
  <path d="M 310 120 L 410 120" stroke="#FCD34D" stroke-width="3"/>
  <polygon points="410,120 398,114 398,126" fill="#FCD34D"/>
  <text x="360" y="105" fill="#FCD34D" font-size="13" font-weight="bold" text-anchor="middle">Force F = ma</text>
  <line x1="230" y1="160" x2="230" y2="210" stroke="#FB7185" stroke-width="2.5"/>
  <polygon points="230,210 225,198 235,198" fill="#FB7185"/>
  <text x="230" y="215" fill="#FB7185" font-size="10.5" font-weight="bold" text-anchor="middle">Weight W = mg</text>
</svg>
\`\`\`
### 💡 Core Concept: Newton's Second Law & Inertia
The acceleration of an object as produced by a net force is directly proportional to the magnitude of the net force, in the same direction as the net force, and inversely proportional to the mass of the object.

### 📐 Master Formula:
$$\\vec{F}_{\\text{net}} = \\frac{d\\vec{p}}{dt} = m \\cdot \\vec{a}$$
*जहाँ / Where: $F$ = Net external force (N), $m$ = Inertial mass (kg), $a$ = Linear acceleration (m/s²)*

### ⚠️ Exam Trap Alert:
Action and reaction forces according to Newton's Third Law **always act on two DIFFERENT interacting bodies**, hence they NEVER cancel each other out!`;
}
