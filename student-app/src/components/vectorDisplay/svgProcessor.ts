import { parseAndRenderDiagramTag } from "../../utils/parametricPrimitives";

// Helper to convert raw LaTeX chunks of mathematical and greek characters to fully formatted unicode strings
export const cleanLatexInSvg = (text: string): string => {
  if (!text) return text;
  let clean = text;
  
  // Replace LaTeX inline/math delimiters
  clean = clean.replace(/\$/g, "");
  
  // Convert subscripts like _{initial} to _initial
  clean = clean.replace(/_{(.*?)}/g, "_$1");
  // Convert superscripts like ^{2} to ² or simple super expressions
  clean = clean.replace(/\^{(.*?)}/g, "^$1");
  
  // Pre-convert standard squared/cubed symbols for high fidelity representation
  clean = clean.replace(/\^2\b/g, "²");
  clean = clean.replace(/\^3\b/g, "³");
  
  // Clean up typical LaTeX commands using standard unicode equivalents
  const latexMap: Record<string, string> = {
    "\\\\theta": "θ", "\\theta": "θ",
    "\\\\Delta": "Δ", "\\Delta": "Δ",
    "\\\\omega": "ω", "\\omega": "ω",
    "\\\\alpha": "α", "\\alpha": "α",
    "\\\\beta": "β", "\\beta": "β",
    "\\\\gamma": "γ", "\\gamma": "γ",
    "\\\\delta": "δ", "\\delta": "δ",
    "\\\\pi": "π", "\\pi": "π",
    "\\\\sigma": "σ", "\\sigma": "σ",
    "\\\\mu": "μ", "\\mu": "μ",
    "\\\\phi": "φ", "\\phi": "φ",
    "\\\\psi": "ψ", "\\psi": "ψ",
    "\\\\lambda": "λ", "\\lambda": "λ",
    "\\\\eta": "η", "\\eta": "η",
    "\\\\tau": "τ", "\\tau": "τ",
    "\\\\chi": "χ", "\\chi": "χ",
    "\\\\rho": "ρ", "\\rho": "ρ",
    "\\\\epsilon": "ε", "\\epsilon": "ε",
    "\\\\zeta": "ζ", "\\zeta": "ζ",
    "\\\\infty": "∞", "\\infty": "∞",
    "\\\\partial": "∂", "\\partial": "∂",
    "\\\\nabla": "∇", "\\nabla": "∇",
    "\\\\times": "×", "\\times": "×",
    "\\\\div": "÷", "\\div": "÷",
    "\\\\pm": "±", "\\pm": "±",
    "\\\\mp": "∓", "\\mp": "∓",
    "\\\\le": "≤", "\\le": "≤",
    "\\\\ge": "≥", "\\ge": "≥",
    "\\\\neq": "≠", "\\neq": "≠",
    "\\\\approx": "≈", "\\approx": "≈",
    "\\\\propto": "∝", "\\propto": "∝",
    "\\\\rightarrow": "→", "\\rightarrow": "→",
    "\\\\leftarrow": "←", "\\leftarrow": "←",
    "\\\\cdot": "·", "\\cdot": "·",
    "\\\\text": "", "\\text": "",
    "\\\\mathrm": "", "\\mathrm": "",
    "\\\\mathbf": "", "\\mathbf": "",
    "\\\\mathit": "", "\\mathit": "",
    "\\\\vec": "vec ", "\\vec": "vec ",
    "\\\\bar": "bar ", "\\bar": "bar ",
    "\\\\hat": "hat ", "\\hat": "hat "
  };

  const sortedKeys = Object.keys(latexMap).sort((a, b) => b.length - a.length);
  for (const k of sortedKeys) {
    const escaped = k.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
    const rx = new RegExp(escaped, "g");
    clean = clean.replace(rx, latexMap[k]);
  }
  
  // Explicit general cleanup of any trailing backslashes and redundant syntax braces
  clean = clean.replace(/\\/g, "").replace(/[{}]/g, "");
  
  return clean;
};

// Process SVG to inject glowing neon properties on lines and paths dynamically if not already styled
export const processSvgString = (rawXml: string, glowIntensity: number = 1): string => {
  if (!rawXml) return "";
  let processed = rawXml.trim();

  // Handle parametric <diagram> or <primitive> tags
  if (processed.toLowerCase().includes("<diagram") || processed.toLowerCase().includes("<primitive")) {
    processed = parseAndRenderDiagramTag(processed);
  }

  // 0. Extract strictly the <svg>...</svg> block if surrounding text/markdown was accidentally included
  const svgMatch = processed.match(/<svg[\s\S]*?<\/svg>/i);
  if (svgMatch) {
    processed = svgMatch[0];
  } else {
    // If not closed properly yet (e.g. streaming), extract from <svg onwards
    const svgStart = processed.toLowerCase().indexOf("<svg");
    if (svgStart !== -1) {
      processed = processed.slice(svgStart);
      if (!processed.toLowerCase().includes("</svg>")) {
        processed += "\n</svg>";
      }
    }
  }

  // 1. Convert any embedded LaTeX tags inside SVG text and tspan tag bodies into high fidelity readable Unicode text
  processed = processed.replace(/<tspan\b([^>]*)>([\s\S]*?)<\/tspan>/gi, (match, attrs, content) => {
    return `<tspan${attrs}>${cleanLatexInSvg(content)}</tspan>`;
  });

  processed = processed.replace(/<text\b([^>]*)>([\s\S]*?)<\/text>/gi, (match, attrs, content) => {
    return `<text${attrs}>${cleanLatexInSvg(content)}</text>`;
  });

  // 2. Process text and tspan tags first to convert dark colors to currentColor and default empty fills to currentColor
  processed = processed.replace(/<(text|tspan)\b([^>]*)/gi, (match, tag, attrs) => {
    let refinedAttrs = attrs;
    if (attrs.includes("fill=")) {
      refinedAttrs = refinedAttrs.replace(/fill=(['"])(black|#000000|#000|#111|#111111|#1a1a1a|#222|#222222)\1/gi, 'fill="currentColor"');
    } else if (!attrs.toLowerCase().includes("style=") || !attrs.toLowerCase().includes("fill")) {
      refinedAttrs += ' fill="currentColor"';
    }
    
    // Clean up any inline text styles with dark colors
    refinedAttrs = refinedAttrs.replace(/fill\s*:\s*(black|#000000|#000|#111|#111111|#1a1a1a|#222|#222222)/gi, "fill: currentColor");
    refinedAttrs = refinedAttrs.replace(/stroke\s*:\s*(black|#000000|#000|#111|#111111|#1a1a1a|#222|#222222)/gi, "stroke: currentColor");
    
    return `<${tag}${refinedAttrs}`;
  });

  // 2. Standardize dark colors inside embed style blocks
  processed = processed.replace(/<style\b([^>]*)>([\s\S]*?)<\/style>/gi, (match, attrs, cssContent) => {
    let refinedCss = cssContent
      .replace(/(stroke|fill)\s*:\s*(black|#000000|#000|#111|#111111|#1a1a1a|#222|#222222)/gi, "$1: currentColor")
      .replace(/#000000|#000|#111111|#111/gi, "currentColor");
    return `<style${attrs}>${refinedCss}</style>`;
  });

  // 3. Standardize dark colors / black lines on general shape tags so they are perfectly visible as chalk white / neon lines on dark board
  processed = processed
    .replace(/stroke=(['"])(black|#000000|#000|#111|#111111|#1a1a1a|#222|#222222)\1/gi, 'stroke="currentColor"')
    .replace(/fill=(['"])(black|#000000|#000|#111|#111111|#1a1a1a|#222|#222222)\1/gi, 'fill="none"')
    .replace(/stroke\s*:\s*(black|#000000|#000|#111|#111111|#1a1a1a|#222|#222222)/gi, 'stroke: currentColor')
    .replace(/fill\s*:\s*(black|#000000|#000|#111|#111111|#1a1a1a|#222|#222222)/gi, 'fill: none')
    .replace(/stroke-width=(['"])1(\.0)?px?\1/gi, 'stroke-width="2"')
    .replace(/stroke-width=(['"])0\.5px?\1/gi, 'stroke-width="1.5"');

  // 3b. Strip any full-diagram perimeter boundary rect frames if generated by LLM (ensures clean borderless diagram)
  processed = processed.replace(/<rect\b[^>]*\b(width=(['"])(100%|4[8-9]\d|500)\2)[^>]*\b(height=(['"])(100%|2[7-9]\d|280|300)\5)[^>]*\/?>/gi, "");

  // 4. Ensure every path, line, polyline, polygon, circle, rect has beautiful round caps and linejoins for handdrawn feel
  const tagsToRefine = ["path", "line", "polyline", "polygon", "circle", "rect"];
  tagsToRefine.forEach(tag => {
    const tagRegex = new RegExp(`<${tag}\\b([^>]*?)(/?)>`, "gi");
    processed = processed.replace(tagRegex, (match, attrs, selfClosing) => {
      let refinedAttrs = attrs;
      if (!attrs.includes("stroke-linecap")) {
        refinedAttrs += ' stroke-linecap="round"';
      }
      if (!attrs.includes("stroke-linejoin")) {
        refinedAttrs += ' stroke-linejoin="round"';
      }
      return `<${tag}${refinedAttrs}${selfClosing}>`;
    });
  });

  // 5. Ensure svg has standard viewbox & preserveAspectRatio for mobile fidelity
  if (!processed.includes("viewBox") && !processed.includes("viewbox")) {
    processed = processed.replace(/<svg/i, "<svg viewBox='0 0 500 280'");
  }
  if (!processed.includes("preserveAspectRatio")) {
    processed = processed.replace(/<svg/i, "<svg preserveAspectRatio='xMidYMid meet'");
  }

  // 6. Ensure root SVG has standard responsive layout and neon glow styles
  processed = processed.replace(/<svg\b([^>]*)>/i, (match, attrs) => {
    let cleanAttrs = (attrs || "").replace(/\b(width|height)\s*=\s*(['"])[^'"]*\2/gi, "").trim();
    
    // Extract existing style if present
    const styleMatch = cleanAttrs.match(/style=(['"])(.*?)\1/i);
    let inlineStyle = "";
    if (styleMatch) {
      inlineStyle = styleMatch[2];
      cleanAttrs = cleanAttrs.replace(styleMatch[0], "").trim();
    }

    const glowColorFilter = `drop-shadow(0 0 ${glowIntensity}px rgba(52, 211, 153, 0.6))`;
    const finalStyle = `display: block; max-width: 100%; max-height: 240px; margin: 0 auto; filter: ${glowColorFilter}; transition: filter 0.3s ease; ${inlineStyle}`.trim();

    return `<svg ${cleanAttrs} width="100%" height="auto" style="${finalStyle}">`;
  });

  // 7. Ensure SVG text elements use modern crisp chalkboard font with bold visibility
  processed = processed.replace(/<text\b([^>]*)>/gi, (match, attrs) => {
    let updated = attrs;
    if (!updated.includes("font-family")) {
      updated += ' font-family="system-ui, -apple-system, sans-serif"';
    }
    if (!updated.includes("font-weight")) {
      updated += ' font-weight="600"';
    }
    return `<text${updated}>`;
  });

  return processed;
};
