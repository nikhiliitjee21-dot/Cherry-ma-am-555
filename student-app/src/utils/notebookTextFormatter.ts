/**
 * notebookTextFormatter.ts
 * Transforms raw LaTeX formulas and Markdown syntax into clean, elegant,
 * authentic handwritten notebook typography.
 */

const SUPERSCRIPT_MAP: Record<string, string> = {
  '0': '⁰',
  '1': '¹',
  '2': '²',
  '3': '³',
  '4': '⁴',
  '5': '⁵',
  '6': '⁶',
  '7': '⁷',
  '8': '⁸',
  '9': '⁹',
  '+': '⁺',
  '-': '⁻',
  '=': '⁼',
  '(': '⁽',
  ')': '⁾',
  'n': 'ⁿ',
  'i': 'ⁱ',
  'x': 'ˣ',
  'y': 'ʸ',
};

const SUBSCRIPT_MAP: Record<string, string> = {
  '0': '₀',
  '1': '₁',
  '2': '₂',
  '3': '₃',
  '4': '₄',
  '5': '₅',
  '6': '₆',
  '7': '₇',
  '8': '₈',
  '9': '₉',
  '+': '₊',
  '-': '₋',
  '=': '₌',
  '(': '₍',
  ')': '₎',
  'a': 'ₐ',
  'e': 'ₑ',
  'i': 'ᵢ',
  'o': 'ₒ',
  'u': 'ᵤ',
  'r': 'ᵣ',
  't': 'ₜ',
  'x': 'ₓ',
};

const GREEK_LATEX_MAP: Record<string, string> = {
  alpha: 'α',
  beta: 'β',
  gamma: 'γ',
  Gamma: 'Γ',
  delta: 'δ',
  Delta: 'Δ',
  epsilon: 'ε',
  varepsilon: 'ε',
  zeta: 'ζ',
  eta: 'η',
  theta: 'θ',
  Theta: 'Θ',
  iota: 'ι',
  kappa: 'κ',
  lambda: 'λ',
  Lambda: 'Λ',
  mu: 'μ',
  nu: 'ν',
  xi: 'ξ',
  Xi: 'Ξ',
  pi: 'π',
  Pi: 'Π',
  rho: 'ρ',
  sigma: 'σ',
  Sigma: 'Σ',
  tau: 'τ',
  upsilon: 'υ',
  phi: 'φ',
  Phi: 'Φ',
  chi: 'χ',
  psi: 'ψ',
  Psi: 'Ψ',
  omega: 'ω',
  Omega: 'Ω',
};

const MATH_OPERATOR_MAP: Record<string, string> = {
  cdot: '·',
  times: '×',
  div: '÷',
  pm: '±',
  mp: '∓',
  approx: '≈',
  neq: '≠',
  ne: '≠',
  leq: '≤',
  le: '≤',
  geq: '≥',
  ge: '≥',
  ll: '≪',
  gg: '≫',
  infty: '∞',
  circ: '°',
  sim: '∼',
  propto: '∝',
  to: '→',
  rightarrow: '→',
  longrightarrow: '→',
  leftarrow: '←',
  longleftarrow: '←',
  Rightarrow: '⇒',
  implies: '⇒',
  Leftrightarrow: '⇔',
  iff: '⇔',
  leftrightarrow: '↔',
  longleftrightarrow: '⟷',
  rightleftharpoons: '⇌',
  leftrightharpoons: '⇌',
  uparrow: '↑',
  downarrow: '↓',
  up: '↑',
  down: '↓',
  Delta: 'Δ',
  degree: '°',
  otimes: '⊗',
  odot: '⊙',
  bullet: '•',
  nabla: '∇',
  partial: '∂',
  int: '∫',
  iint: '∬',
  iiint: '∭',
  oint: '∮',
  oiint: '∯',
  sum: '∑',
  prod: '∏',
  forall: '∀',
  exists: '∃',
  in: '∈',
  notin: '∉',
  subset: '⊂',
  subseteq: '⊆',
  cup: '∪',
  cap: '∩',
  quad: '  ',
  qquad: '    ',
};

const UNIT_VECTOR_MAP: Record<string, string> = {
  i: 'î',
  j: 'ĵ',
  k: 'k̂',
  n: 'n̂',
  r: 'r̂',
  u: 'û',
  x: 'x̂',
  y: 'ŷ',
  z: 'ẑ',
};

/**
 * Formats physics unit vector notations (\hat{i}, \hat{j}, \hat{k})
 */
export function formatUnitVector(char: string): string {
  const c = char.trim().replace(/^\\/, '');
  return UNIT_VECTOR_MAP[c] || `${c}\u0302`;
}

/**
 * Unpacks LaTeX text and font wrapper macros (\mathbf{...}, \mathrm{...}, \text{...}, \textbf{...}, \mathit{...}, \bm{...})
 * Handles both standard backslashed (\mathbf{...}) and bare markup without backslash (e.g. mathbf{EC = 8 cm}).
 * Iterates to safely unpack nested macros (e.g. \mathbf{\text{EC} = 8\text{ cm}}).
 */
export function unpackLatexTextWrappers(str: string): string {
  if (!str) return '';
  let prev = '';
  let curr = str;
  let iterations = 0;
  while (prev !== curr && iterations < 5) {
    prev = curr;
    curr = curr.replace(
      /(?:\\|(?<=[^a-zA-Z\\]|^))(text|mathrm|mathbf|mathit|textbf|bm)\{([^{}]+)\}/g,
      '$2'
    );
    iterations++;
  }
  return curr;
}

/**
 * Cleans reaction condition strings (e.g. \Delta, \text{heat}, Pt, 500^\circ C)
 */
function cleanReactionCondition(cond: string): string {
  if (!cond) return '';
  let c = cond.trim();
  c = unpackLatexTextWrappers(c);
  c = c.replace(/\\Delta\b/g, 'Δ');
  c = c.replace(/\\nu\b/g, 'ν');
  c = c.replace(/\^\{\\circ\}\s*C|\^\\circ\s*C|\^\circ\s*C/gi, '°C');
  c = c.replace(/\^\{\\circ\}|\^\\circ|\^\circ/g, '°');
  c = c.replace(/\\uparrow/g, '↑');
  c = c.replace(/\\downarrow/g, '↓');
  c = c.replace(/\\/g, '');
  return c.trim();
}

/**
 * Formats physics vector notations (\vec{F}, \overrightarrow{AB}) with combining arrow accents
 */
export function formatVector(inner: string): string {
  let v = inner.trim();
  const cleanCmd = v.replace(/^\\/, '');
  if (GREEK_LATEX_MAP[cleanCmd]) {
    v = GREEK_LATEX_MAP[cleanCmd];
  }
  return `${v}\u20D7`;
}

/**
 * Finds the index of the matching closing brace '}' for the opening brace at openIndex.
 */
function findMatchingBrace(str: string, openIndex: number): number {
  if (str[openIndex] !== '{') return -1;
  let depth = 0;
  for (let i = openIndex; i < str.length; i++) {
    if (str[i] === '{') depth++;
    else if (str[i] === '}') {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

/**
 * Recursively parses balanced braces in LaTeX fractions (\frac, \dfrac, \tfrac)
 * E.g. \frac{-b \pm \sqrt{b^2 - 4ac}}{2a} -> (-b ± √(b² - 4ac)) / (2a)
 * E.g. \frac{1}{1 + \frac{1}{x}} -> (1) / (1 + 1/x)
 */
export function parseFractionsRecursively(input: string): string {
  if (!input) return '';
  let str = input;

  // 1. Handle brace-less \frac12 or \frac 1 2
  str = str.replace(/\\(?:frac|dfrac|tfrac)\s*([0-9a-zA-Z])\s*([0-9a-zA-Z])/g, '$1/$2');

  // 2. Loop to find instances of \frac, \dfrac, or \tfrac with opening brace
  const fracRegex = /\\(?:frac|dfrac|tfrac)\s*\{/;
  let match = fracRegex.exec(str);
  let guard = 0;

  while (match && guard < 50) {
    guard++;
    const startIndex = match.index;
    const firstBraceIndex = str.indexOf('{', startIndex);
    if (firstBraceIndex === -1) break;

    const numEnd = findMatchingBrace(str, firstBraceIndex);
    if (numEnd === -1) break;

    const numContent = str.slice(firstBraceIndex + 1, numEnd);

    // Find denominator opening brace
    let denStart = numEnd + 1;
    while (denStart < str.length && /\s/.test(str[denStart])) {
      denStart++;
    }

    if (denStart >= str.length || str[denStart] !== '{') {
      break;
    }

    const denEnd = findMatchingBrace(str, denStart);
    if (denEnd === -1) break;

    const denContent = str.slice(denStart + 1, denEnd);

    // Recursively parse numerator and denominator if they contain sub-fractions
    const resolvedNum = parseFractionsRecursively(numContent).trim();
    const resolvedDen = parseFractionsRecursively(denContent).trim();

    // Determine formatting
    const isSimple = (s: string) =>
      /^[a-zA-Z0-9]$/.test(s) ||
      /^(d[a-zA-Z]|\\Delta\s*[a-zA-Z]|(?:\\partial|∂)\s*[a-zA-Z])$/.test(s);
    let formattedFraction = '';

    if (isSimple(resolvedNum) && isSimple(resolvedDen)) {
      formattedFraction = `${resolvedNum}/${resolvedDen}`;
    } else {
      const numWrapped = resolvedNum.startsWith('(') && resolvedNum.endsWith(')') ? resolvedNum : `(${resolvedNum})`;
      const denWrapped = resolvedDen.startsWith('(') && resolvedDen.endsWith(')') ? resolvedDen : `(${resolvedDen})`;
      formattedFraction = `${numWrapped} / ${denWrapped}`;
    }

    str = str.slice(0, startIndex) + formattedFraction + str.slice(denEnd + 1);
    match = fracRegex.exec(str);
  }

  return str;
}

/**
 * Parses LaTeX environments: matrices (pmatrix, bmatrix, vmatrix), cases, and aligned systems
 */
export function formatLatexEnvironments(latex: string): string {
  let s = latex;

  // 1. Cases: \begin{cases} row1 \\ row2 \end{cases}
  s = s.replace(/\\begin\{cases\}([\s\S]*?)\\end\{cases\}/gi, (_match, body) => {
    const rows = body.split(/\\\\|\n/).map((r: string) => r.trim()).filter((r: string) => r.length > 0);
    const parsedRows = rows.map((row: string) => {
      const parts = row.split('&').map((p: string) => p.trim());
      if (parts.length >= 2) {
        return `${parts[0]}, ${parts.slice(1).join(' ')}`;
      }
      return parts[0];
    });
    return `{ ${parsedRows.join(' ; ')} }`;
  });

  // 2. Matrices: \begin{pmatrix|bmatrix|matrix|vmatrix|Vmatrix}
  s = s.replace(/\\begin\{(pmatrix|bmatrix|matrix|vmatrix|Vmatrix)\}([\s\S]*?)\\end\{\1\}/gi, (_match, type, body) => {
    const isDet = type.toLowerCase() === 'vmatrix';
    const leftBracket = isDet ? '|' : '[';
    const rightBracket = isDet ? '|' : ']';

    const rows = body.split(/\\\\|\n/).map((r: string) => r.trim()).filter((r: string) => r.length > 0);
    const parsedRows = rows.map((row: string) => {
      const cols = row.split('&').map((c: string) => c.trim()).filter((c: string) => c.length > 0);
      return cols.join(', ');
    });

    return ` ${leftBracket} ${parsedRows.join(' ; ')} ${rightBracket} `;
  });

  // 3. Aligned / Array / Gather: \begin{aligned|align\*|array|gather}
  s = s.replace(/\\begin\{(?:aligned|align\*?|gather\*?|array)(?:\{[^}]*\})?\}([\s\S]*?)\\end\{(?:aligned|align\*?|gather\*?|array)\}/gi, (_match, body) => {
    const rows = body.split(/\\\\|\n/).map((r: string) => r.trim()).filter((r: string) => r.length > 0);
    const parsedRows = rows.map((row: string) => {
      return row.replace(/&/g, ' ').replace(/\s+/g, ' ').trim();
    });
    return parsedRows.join(' ; ');
  });

  return s;
}

/**
 * Formats chemical equations and formulas (mhchem \ce{...} or raw formulas)
 * into authentic handwritten Unicode notation with proper subscripts,
 * superscripts, conditions, state symbols, and reaction arrows.
 */
export function formatChemicalFormula(chem: string): string {
  if (!chem) return '';

  let s = chem.trim();

  // Strip wrapping \ce{...} or ce{...}
  s = s.replace(/^\\?ce\{([\s\S]*)\}$/i, '$1');

  // 1. Extensible reaction arrows with conditions (LaTeX \xrightarrow / \xleftarrow / \xrightleftharpoons)
  s = s.replace(/\\xrightarrow(?:\[((?:\[[^\]]*\]|[^\]])*)\])?\{((?:\{[^{}]*\}|[^{}])*)\}/g, (_match, below, above) => {
    const top = cleanReactionCondition(above);
    const bot = below ? cleanReactionCondition(below) : '';
    if (bot && top) return ` ⎯[${top} / ${bot}]→ `;
    if (top) return ` ⎯[${top}]→ `;
    if (bot) return ` ⎯[${bot}]→ `;
    return ' → ';
  });
  s = s.replace(/\\xleftarrow(?:\[((?:\[[^\]]*\]|[^\]])*)\])?\{((?:\{[^{}]*\}|[^{}])*)\}/g, (_match, below, above) => {
    const top = cleanReactionCondition(above);
    const bot = below ? cleanReactionCondition(below) : '';
    if (bot && top) return ` ←[${top} / ${bot}]⎯ `;
    if (top) return ` ←[${top}]⎯ `;
    if (bot) return ` ←[${bot}]⎯ `;
    return ' ← ';
  });
  s = s.replace(/\\xrightleftharpoons(?:\[((?:\[[^\]]*\]|[^\]])*)\])?\{((?:\{[^{}]*\}|[^{}])*)\}/g, (_match, below, above) => {
    const top = cleanReactionCondition(above);
    const bot = below ? cleanReactionCondition(below) : '';
    if (bot && top) return ` ⇌[${top} / ${bot}]⇌ `;
    if (top) return ` ⇌[${top}]⇌ `;
    if (bot) return ` ⇌[${bot}]⇌ `;
    return ' ⇌ ';
  });

  // 2. mhchem arrow condition syntax: ->[above][below] or ->[above]
  s = s.replace(/->\s*\[([^\]]*)\](?:\[([^\]]*)\])?/g, (_match, above, below) => {
    const top = cleanReactionCondition(above);
    const bot = below ? cleanReactionCondition(below) : '';
    if (bot && top) return ` ⎯[${top} / ${bot}]→ `;
    if (top) return ` ⎯[${top}]→ `;
    return ' → ';
  });
  s = s.replace(/<=>\s*\[([^\]]*)\](?:\[([^\]]*)\])?/g, (_match, above, below) => {
    const top = cleanReactionCondition(above);
    const bot = below ? cleanReactionCondition(below) : '';
    if (bot && top) return ` ⇌[${top} / ${bot}]⇌ `;
    if (top) return ` ⇌[${top}]⇌ `;
    return ' ⇌ ';
  });

  // 3. Base reaction & equilibrium arrows
  s = s.replace(/<->|<=>|\\rightleftharpoons|\\leftrightharpoons/g, ' ⇌ ');
  s = s.replace(/\\longleftrightarrow|\\leftrightarrow/g, ' ↔ ');
  s = s.replace(/->|\\rightarrow|\\longrightarrow/g, ' → ');
  s = s.replace(/<-|\\leftarrow|\\longleftarrow/g, ' ← ');

  // 4. Gas evolution (↑) and precipitate (↓) symbols
  s = s.replace(/\\uparrow|\\upharpoonright/g, '↑');
  s = s.replace(/\\downarrow|\\downharpoonright|\\ppt\b/g, '↓');
  // Standalone ^ as gas marker (not part of charge or exponent)
  s = s.replace(/(?<=[a-zA-Z0-9\)])\s*\^\s*(?=$|\s|\+)/g, ' ↑ ');
  // Standalone v as precipitate marker
  s = s.replace(/(?<=[a-zA-Z0-9\)])\s+v(?=$|\s|\+)/gi, ' ↓ ');

  // 5. Delta (heat) standalone
  s = s.replace(/\\Delta\b/g, 'Δ');

  // 6. Convert explicit charges like ^{2+}, ^-, ^+
  s = s.replace(/\^\{([0-9+-]+)\}/g, (_, p) =>
    p.split('').map((c: string) => SUPERSCRIPT_MAP[c] || c).join('')
  );
  s = s.replace(/\^([0-9+-])/g, (_, c) => SUPERSCRIPT_MAP[c] || c);

  // 7. Convert charges written directly like Fe2+ or Cl-
  s = s.replace(/([a-zA-Z])(\d+)([+-])/g, (_, elem, num, sign) => {
    const numSuper = num.split('').map((c: string) => SUPERSCRIPT_MAP[c] || c).join('');
    const signSuper = SUPERSCRIPT_MAP[sign] || sign;
    return `${elem}${numSuper}${signSuper}`;
  });
  s = s.replace(/([a-zA-Z])([+-])/g, (_, elem, sign) => {
    return `${elem}${SUPERSCRIPT_MAP[sign] || sign}`;
  });

  // 8. Convert numbers following elements or closing brackets into subscripts
  // E.g. H2 -> H₂, (OH)2 -> (OH)₂, Fe2O3 -> Fe₂O₃, CaCO3(s) -> CaCO₃(s)
  s = s.replace(/([a-zA-Z\)\]])(\d+)/g, (_, prefix, digits) => {
    const sub = digits.split('').map((d: string) => SUBSCRIPT_MAP[d] || d).join('');
    return `${prefix}${sub}`;
  });

  // 9. Convert explicit _{...} or _digit to subscripts
  s = s.replace(/_\{([0-9]+)\}/g, (_, digits) =>
    digits.split('').map((d: string) => SUBSCRIPT_MAP[d] || d).join('')
  );
  s = s.replace(/_([0-9])/g, (_, d) => SUBSCRIPT_MAP[d] || d);

  // 10. Clean spacing around +
  s = s.replace(/\s*\+\s*/g, ' + ');
  s = s.replace(/\s+/g, ' ').trim();

  return s;
}

/**
 * Converts a LaTeX math snippet into clean natural Unicode math for notebook rendering
 */
export function formatLaTeXToUnicodeMath(latex: string): string {
  if (!latex) return '';

  let math = latex.trim();

  // Strip wrapping $$ or $ or \[ \] or \( \)
  if (math.startsWith('$$') && math.endsWith('$$')) {
    math = math.slice(2, -2).trim();
  } else if (math.startsWith('$') && math.endsWith('$')) {
    math = math.slice(1, -1).trim();
  } else if (math.startsWith('\\[') && math.endsWith('\\]')) {
    math = math.slice(2, -2).trim();
  } else if (math.startsWith('\\(') && math.endsWith('\\)')) {
    math = math.slice(2, -2).trim();
  }

  // 0a. LaTeX environments: matrices, cases, aligned systems
  if (math.includes('\\begin{')) {
    math = formatLatexEnvironments(math);
  }

  // 0. Chemical reaction decoding via \ce{...} or ce{...}
  if (math.includes('\\ce{') || math.includes('ce{')) {
    math = math.replace(/\\?ce\{([^{}]+(?:\{[^{}]*\}[^{}]*)*)\}/gi, (_match, chem) => {
      return formatChemicalFormula(chem);
    });
  }

  // 0b. Extensible arrows with conditions: \xrightarrow[below]{above}
  math = math.replace(/\\xrightarrow(?:\[((?:\[[^\]]*\]|[^\]])*)\])?\{((?:\{[^{}]*\}|[^{}])*)\}/g, (_match, below, above) => {
    const top = cleanReactionCondition(above);
    const bot = below ? cleanReactionCondition(below) : '';
    if (bot && top) return ` ⎯[${top} / ${bot}]→ `;
    if (top) return ` ⎯[${top}]→ `;
    if (bot) return ` ⎯[${bot}]→ `;
    return ' → ';
  });
  math = math.replace(/\\xleftarrow(?:\[((?:\[[^\]]*\]|[^\]])*)\])?\{((?:\{[^{}]*\}|[^{}])*)\}/g, (_match, below, above) => {
    const top = cleanReactionCondition(above);
    const bot = below ? cleanReactionCondition(below) : '';
    if (bot && top) return ` ←[${top} / ${bot}]⎯ `;
    if (top) return ` ←[${top}]⎯ `;
    if (bot) return ` ←[${bot}]⎯ `;
    return ' ← ';
  });

  // 0c. Calculus operators with bounds: Integrals, Limits, Summations, Products
  // Limits: \lim_{x \to 0}, \lim_{x \rightarrow \infty}, \lim_{h \to 0}
  math = math.replace(/\\lim_\{([^}]+)\}/g, (_match, inner) => {
    let lim = inner.trim();
    lim = lim.replace(/\\to|\\rightarrow/g, '→');
    lim = lim.replace(/\\infty/g, '∞');
    lim = lim.replace(/\^([+-])/g, (_, s) => SUPERSCRIPT_MAP[s] || s);
    return `lim[${lim}] `;
  });
  math = math.replace(/\\lim\b\s*/g, 'lim ');

  // Definite Integrals: \int_{a}^{b} or \int^{b}_{a} or \oint_{C}
  math = math.replace(/\\(int|iint|iiint|oint|oiint)(?:_\{([^}]+)\}\^\{([^}]+)\}|\^\{([^}]+)\}_\{([^}]+)\})/g, (_match, op, l1, u1, u2, l2) => {
    const sym = op === 'iint' ? '∬' : op === 'iiint' ? '∭' : op === 'oint' ? '∮' : op === 'oiint' ? '∯' : '∫';
    const lower = (l1 || l2 || '').trim().replace(/\\infty/g, '∞').replace(/\\to/g, '→');
    const upper = (u1 || u2 || '').trim().replace(/\\infty/g, '∞').replace(/\\to/g, '→');
    return `${sym}[${lower} to ${upper}] `;
  });
  math = math.replace(/\\(int|iint|iiint|oint|oiint)_\{([^}]+)\}/g, (_match, op, lower) => {
    const sym = op === 'iint' ? '∬' : op === 'iiint' ? '∭' : op === 'oint' ? '∮' : op === 'oiint' ? '∯' : '∫';
    return `${sym}[${lower.trim()}] `;
  });

  // Summations & Products with bounds: \sum_{i=1}^{n}, \prod_{k=1}^{\infty}
  math = math.replace(/\\(sum|prod)(?:_\{([^}]+)\}\^\{([^}]+)\}|\^\{([^}]+)\}_\{([^}]+)\})/g, (_match, op, l1, u1, u2, l2) => {
    const sym = op === 'prod' ? '∏' : '∑';
    const lower = (l1 || l2 || '').trim().replace(/\\infty/g, '∞');
    const upper = (u1 || u2 || '').trim().replace(/\\infty/g, '∞');
    return `${sym}[${lower} to ${upper}] `;
  });
  math = math.replace(/\\(sum|prod)_\{([^}]+)\}/g, (_match, op, lower) => {
    const sym = op === 'prod' ? '∏' : '∑';
    return `${sym}[${lower.trim()}] `;
  });

  // 1. Fractions: recursive balanced brace parser (\frac, \dfrac, \tfrac)
  math = parseFractionsRecursively(math);

  // 2. Square root: \sqrt{x} -> √(x), \sqrt[3]{x} -> ∛(x)
  math = math.replace(/\\sqrt\[3\]\{([^{}]+)\}/g, '∛($1)');
  math = math.replace(/\\sqrt\{([^{}]+)\}/g, '√($1)');

  // 3. Text & Font wrappers: \text{...}, \mathbf{...}, \mathrm{...} (and bare variants)
  math = unpackLatexTextWrappers(math);

  // 3b. Physics vectors: \vec{F}, \vec{v}, \vec{a}, \overrightarrow{AB}, \vec F
  math = math.replace(/\\(?:vec|overrightarrow)\{([^{}]+)\}/g, (_match, inner) => {
    return formatVector(inner);
  });
  math = math.replace(/\\(?:vec|overrightarrow)\s+([a-zA-Z])/g, (_match, ch) => {
    return formatVector(ch);
  });

  // 3c. Norms & Magnitudes: \lVert x \rVert, \|x\|, \left\| x \right\|, \lvert x \rvert, \left| x \right|
  math = math.replace(/\\left\\\||\\right\\\||\\lVert|\\rVert/g, '|');
  math = math.replace(/\\left\||\\right\||\\lvert|\\rvert/g, '|');
  math = math.replace(/\\\|/g, '|');
  math = math.replace(/\\(left|right)\s*([()\[\]|])/g, '$2');
  math = math.replace(/\|\s+([a-zA-Z\u20D7]+)\s+\|/g, '|$1|');

  // 3d. Physics unit vectors: \hat{i}, \hat{j}, \hat{k}, \mathbf{\hat{i}}, \hat i
  math = math.replace(/\\hat\{(?:\\mathbf\{)?([a-zA-Z])\}?\}/g, (_match, ch) => {
    return formatUnitVector(ch);
  });
  math = math.replace(/\\hat\s+([a-zA-Z])/g, (_match, ch) => {
    return formatUnitVector(ch);
  });

  // 3e. Standard math functions spacing: \sin, \cos, \tan, \cot, \sec, \csc, \ln, \log, \exp
  math = math.replace(/\\(sin|cos|tan|cot|sec|csc|ln|log|exp)\b\s*/g, '$1 ');

  // 3f. Degree notations: 90^\circ, 90^\circ C, 90\degree
  math = math.replace(/\^\{\\circ\}\s*C|\^\\circ\s*C|\^\circ\s*C/gi, '°C');
  math = math.replace(/\^\{\\circ\}|\^\\circ|\^\circ/gi, '°');

  // 3g. Partial derivatives: \partial f -> ∂f
  math = math.replace(/\\partial\s*/g, '∂');

  // 4. Greek letters
  for (const [cmd, sym] of Object.entries(GREEK_LATEX_MAP)) {
    const reg = new RegExp(`\\\\${cmd}(?![a-zA-Z])`, 'g');
    math = math.replace(reg, sym);
  }

  // 5. Math operators & symbols
  for (const [cmd, sym] of Object.entries(MATH_OPERATOR_MAP)) {
    const reg = new RegExp(`\\\\${cmd}(?![a-zA-Z])`, 'g');
    math = math.replace(reg, sym);
  }

  // 6. Superscripts: ^{2} or ^2 or ^{-1} or ^{\frac{1}{2}}
  math = math.replace(/\^\{([^{}]+)\}/g, (_match, exp) => {
    if (exp.includes('/') || exp.includes(' ') || (exp.includes('+') && exp.length > 2)) {
      return `^(${exp})`;
    }
    const mapped = exp.split('').map((ch: string) => SUPERSCRIPT_MAP[ch] || null);
    if (mapped.every((ch: string | null) => ch !== null)) {
      return mapped.join('');
    }
    return `^(${exp})`;
  });
  math = math.replace(/\^([0-9a-zA-Z+-])/g, (_match, ch) => {
    return SUPERSCRIPT_MAP[ch] || `^${ch}`;
  });

  // 7. Subscripts: _{0} or _0 or _{net}
  math = math.replace(/_\{([^{}]+)\}/g, (_match, sub) => {
    const mapped = sub
      .split('')
      .map((ch: string) => SUBSCRIPT_MAP[ch] || null);
    if (mapped.every((ch: string | null) => ch !== null)) {
      return mapped.join('');
    }
    return `_${sub}`;
  });
  math = math.replace(/_([0-9aeiourtx])/g, (_match, ch) => {
    return SUBSCRIPT_MAP[ch] || `_${ch}`;
  });

  // 8. Clean leftover LaTeX backslashes or extra spaces
  math = math.replace(/\\([,;!])/g, ' ');
  math = math.replace(/\\/g, '');
  math = math.replace(/\s+/g, ' ').trim();

  return math;
}

/**
 * Strips SVG, XML, and HTML markup tags from text to ensure only clean human
 * speech / study notes are rendered as cursive handwriting.
 */
export function stripXmlAndSvgTags(content: string): string {
  if (!content) return '';

  let text = content;

  // 1. Remove XML/HTML comments: <!-- ... -->
  text = text.replace(/<!--[\s\S]*?-->/g, '');

  // 2. Remove fenced SVG/XML/Diagram code blocks
  text = text.replace(/```(?:xml|svg)?\s*<(?:svg|diagram|primitive)[\s\S]*?(?:<\/(?:svg|diagram|primitive)>|```|$)/gi, '');

  // 3. Remove complete or trailing unclosed <svg or <diagram or <primitive ...
  text = text.replace(/<(?:svg|diagram|primitive)[\s\S]*?(?:<\/(?:svg|diagram|primitive)>|$)/gi, '');

  // 4. Remove standalone SVG/XML/Diagram elements and tags (including multi-line attributes)
  text = text.replace(/<\/?(?:svg|diagram|primitive|shape|canvas|polygon|polyline|rect|circle|ellipse|line|path|g|text|tspan|defs|marker|use|image)\b[\s\S]*?>/gi, '');

  // 5. Remove any leftover unclosed opening tag at the end
  text = text.replace(/<[a-zA-Z][^>]*$/g, '');

  return text;
}

/**
 * Universal text formatter for Notebook Whiteboard Canvas:
 * Removes raw LaTeX tokens ($$...$$, $...$), strips raw markdown markup (*, **, #),
 * while preserving Hindi, Bengali, Odia, English and mathematical Unicode symbols.
 */
export function formatNotebookLine(rawText: string): string {
  if (!rawText) return '';

  let line = stripXmlAndSvgTags(rawText);
  if (!line.trim()) return '';

  // 0. Chemical reaction decoding via \ce{...} or ce{...}
  line = line.replace(/\\?ce\{([^{}]+(?:\{[^{}]*\}[^{}]*)*)\}/gi, (_match, chem) => {
    return formatChemicalFormula(chem);
  });

  // 0a. LaTeX environments (cases, matrices, aligned)
  if (line.includes('\\begin{')) {
    line = formatLatexEnvironments(line);
  }

  // 1. If line is entirely a LaTeX display math block: $$...$$
  if (line.trim().startsWith('$$') && line.trim().endsWith('$$')) {
    return formatLaTeXToUnicodeMath(line.trim());
  }

  // 2. Replace embedded LaTeX display math: $$...$$
  line = line.replace(/\$\$([^$]+)\$\$/g, (_match, inner) => {
    return ` ${formatLaTeXToUnicodeMath(inner)} `;
  });

  // 3. Replace embedded LaTeX inline math: $...$
  line = line.replace(/\$([^$]+)\$/g, (_match, inner) => {
    return formatLaTeXToUnicodeMath(inner);
  });

  // 3b. Handle raw un-escaped reaction arrows and conditions outside math tags
  if (line.includes('\\xrightarrow') || line.includes('\\xleftarrow') || line.includes('\\rightarrow') || line.includes('\\rightleftharpoons') || line.includes('\\uparrow') || line.includes('\\downarrow')) {
    line = line.replace(/\\xrightarrow(?:\[((?:\[[^\]]*\]|[^\]])*)\])?\{((?:\{[^{}]*\}|[^{}])*)\}/g, (_match, below, above) => {
      const top = cleanReactionCondition(above);
      const bot = below ? cleanReactionCondition(below) : '';
      if (bot && top) return ` ⎯[${top} / ${bot}]→ `;
      if (top) return ` ⎯[${top}]→ `;
      if (bot) return ` ⎯[${bot}]→ `;
      return ' → ';
    });
    line = line.replace(/\\xleftarrow(?:\[((?:\[[^\]]*\]|[^\]])*)\])?\{((?:\{[^{}]*\}|[^{}])*)\}/g, (_match, below, above) => {
      const top = cleanReactionCondition(above);
      const bot = below ? cleanReactionCondition(below) : '';
      if (bot && top) return ` ←[${top} / ${bot}]⎯ `;
      if (top) return ` ←[${top}]⎯ `;
      if (bot) return ` ←[${bot}]⎯ `;
      return ' ← ';
    });
    line = line.replace(/\\rightleftharpoons/g, ' ⇌ ');
    line = line.replace(/\\rightarrow/g, ' → ');
    line = line.replace(/\\leftarrow/g, ' ← ');
    line = line.replace(/\\uparrow/g, '↑');
    line = line.replace(/\\downarrow/g, '↓');
  }

  // 3c. Handle raw physics vectors outside math tags: \vec{F} = m\vec{a}
  if (line.includes('\\vec') || line.includes('\\overrightarrow')) {
    line = line.replace(/\\(?:vec|overrightarrow)\{([^{}]+)\}/g, (_match, inner) => {
      return formatVector(inner);
    });
    line = line.replace(/\\(?:vec|overrightarrow)\s+([a-zA-Z])/g, (_match, ch) => {
      return formatVector(ch);
    });
  }

  // 3d. Handle raw unit vectors outside math tags: \hat{i}, \hat{j}, \hat{k}
  if (line.includes('\\hat')) {
    line = line.replace(/\\hat\{(?:\\mathbf\{)?([a-zA-Z])\}?\}/g, (_match, ch) => {
      return formatUnitVector(ch);
    });
    line = line.replace(/\\hat\s+([a-zA-Z])/g, (_match, ch) => {
      return formatUnitVector(ch);
    });
  }

  // 3e. If raw LaTeX commands or symbols remain outside math tags:
  if (line.includes('\\') || line.includes('^')) {
    // Limits
    line = line.replace(/\\lim_\{([^}]+)\}/g, (_match, inner) => {
      let lim = inner.trim();
      lim = lim.replace(/\\to|\\rightarrow/g, '→');
      lim = lim.replace(/\\infty/g, '∞');
      lim = lim.replace(/\^([+-])/g, (_, s) => SUPERSCRIPT_MAP[s] || s);
      return `lim[${lim}] `;
    });
    line = line.replace(/\\lim\b\s*/g, 'lim ');

    // Integrals
    line = line.replace(/\\(int|iint|iiint|oint|oiint)(?:_\{([^}]+)\}\^\{([^}]+)\}|\^\{([^}]+)\}_\{([^}]+)\})/g, (_match, op, l1, u1, u2, l2) => {
      const sym = op === 'iint' ? '∬' : op === 'iiint' ? '∭' : op === 'oint' ? '∮' : op === 'oiint' ? '∯' : '∫';
      const lower = (l1 || l2 || '').trim().replace(/\\infty/g, '∞').replace(/\\to/g, '→');
      const upper = (u1 || u2 || '').trim().replace(/\\infty/g, '∞').replace(/\\to/g, '→');
      return `${sym}[${lower} to ${upper}] `;
    });
    line = line.replace(/\\(int|iint|iiint|oint|oiint)_\{([^}]+)\}/g, (_match, op, lower) => {
      const sym = op === 'iint' ? '∬' : op === 'iiint' ? '∭' : op === 'oint' ? '∮' : op === 'oiint' ? '∯' : '∫';
      return `${sym}[${lower.trim()}] `;
    });

    // Summations & Products
    line = line.replace(/\\(sum|prod)(?:_\{([^}]+)\}\^\{([^}]+)\}|\^\{([^}]+)\}_\{([^}]+)\})/g, (_match, op, l1, u1, u2, l2) => {
      const sym = op === 'prod' ? '∏' : '∑';
      const lower = (l1 || l2 || '').trim().replace(/\\infty/g, '∞');
      const upper = (u1 || u2 || '').trim().replace(/\\infty/g, '∞');
      return `${sym}[${lower} to ${upper}] `;
    });
    line = line.replace(/\\(sum|prod)_\{([^}]+)\}/g, (_match, op, lower) => {
      const sym = op === 'prod' ? '∏' : '∑';
      return `${sym}[${lower.trim()}] `;
    });

    if (line.includes('\\frac') || line.includes('\\dfrac') || line.includes('\\tfrac')) {
      line = parseFractionsRecursively(line);
    }
    line = line.replace(/\\sqrt\[3\]\{([^{}]+)\}/g, '∛($1)');
    line = line.replace(/\\sqrt\{([^{}]+)\}/g, '√($1)');
    line = unpackLatexTextWrappers(line);
    line = line.replace(/\^\{\\circ\}\s*C|\^\\circ\s*C|\^\circ\s*C/gi, '°C');
    line = line.replace(/\^\{\\circ\}|\^\\circ|\^\circ|\\degree/gi, '°');
    line = line.replace(/\\(sin|cos|tan|cot|sec|csc|ln|log|exp)\b\s*/g, '$1 ');
    line = line.replace(/\\partial\s*/g, '∂');
    for (const [cmd, sym] of Object.entries(GREEK_LATEX_MAP)) {
      const reg = new RegExp(`\\\\${cmd}(?![a-zA-Z])`, 'g');
      line = line.replace(reg, sym);
    }
    for (const [cmd, sym] of Object.entries(MATH_OPERATOR_MAP)) {
      const reg = new RegExp(`\\\\${cmd}(?![a-zA-Z])`, 'g');
      line = line.replace(reg, sym);
    }
    line = line.replace(/\\([,;!%])/g, '$1');
  }

  // 3f. Unpack any bare LaTeX text wrappers that lacked backslashes (e.g. mathbf{EC = 8 cm})
  line = unpackLatexTextWrappers(line);

  // 4. Strip Markdown Bold/Italic asterisks (e.g. *जहाँ:* -> जहाँ:, **Step 1:** -> Step 1:)
  // But preserve mathematical multiplication if any
  line = line.replace(/\*\*\*([^*]+)\*\*\*/g, '$1');
  line = line.replace(/\*\*([^*]+)\*\*/g, '$1');
  line = line.replace(/\*([^*\s][^*]*[^*\s])\*/g, '$1');
  line = line.replace(/\*([^\s*]+)\*/g, '$1');

  // 5. Bullet list markers at start of line
  line = line.replace(/^[\s]*[\*\-]\s+/g, '• ');

  // 6. Header hashes
  line = line.replace(/^#{1,6}\s+/g, '');

  // 7. Inline code backticks: `F = ma` -> F = ma
  line = line.replace(/`([^`]+)`/g, '$1');

  // 8. Clean double spaces
  line = line.replace(/[ \t]{2,}/g, ' ');

  return line.trim();
}

/**
 * Formats a multi-line paragraph of study notes for authentic notebook presentation
 */
export function formatNotebookContent(content: string): string {
  if (!content) return '';

  let cleaned = stripXmlAndSvgTags(content);
  if (!cleaned.trim()) return '';

  // 1. Pre-process multi-line LaTeX display math blocks: $$ ... $$
  cleaned = cleaned.replace(/\$\$([\s\S]*?)\$\$/g, (_match, inner) => {
    return `\n${formatLaTeXToUnicodeMath(inner)}\n`;
  });

  // 2. Pre-process multi-line LaTeX environments outside $$ if any
  if (cleaned.includes('\\begin{')) {
    cleaned = formatLatexEnvironments(cleaned);
  }

  const lines = cleaned.split('\n');
  const formattedLines = lines
    .map((l) => formatNotebookLine(l))
    .filter((l) => l.length > 0);
  return formattedLines.join('\n');
}
