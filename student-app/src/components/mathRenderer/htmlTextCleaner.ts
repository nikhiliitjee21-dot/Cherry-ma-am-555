// Helper to sanitize orphan asterisks from text
export const sanitizeLineText = (text: string): string => {
  if (!text) return "";
  let s = text.trim();

  // Remove orphaned asterisks at beginning/end of line or list content
  s = s.replace(/^(\*+\s+)+/g, "");
  s = s.replace(/(\s+\*+)+$/g, "");

  // Normalize internal whitespace inside bold/italic tags
  s = s.replace(/\*\*\s+(.*?)\s+\*\*/g, "**$1**");
  s = s.replace(/\*\s+(.*?)\s+\*/g, "*$1*");

  // Remove stray double/triple asterisks surrounded by spaces
  s = s.replace(/\s+\*+\s+/g, " ");

  return s;
};

// Clean up and convert standard HTML elements to chalkboard-friendly clean markdown notation
export const cleanAndFormatHtmlTags = (rawText: string): string => {
  let cleaned = rawText;

  // Replace Teacher Tip with Tip for Notebook globally
  cleaned = cleaned.replace(/Teacher\s+Tip\s+for\s+Notebook/gi, "Tip for Notebook");
  cleaned = cleaned.replace(/Teacher\s+Tip/gi, "Tip for Notebook");

  // 1. Clean up bullet points or asterisks wrapped around section titles
  cleaned = cleaned
    .replace(/^(\s*)[-*•📌📝💡📐✍️✅]?\s*[*_~\s]*(Subject|Question|Answer|Solution|Final Answer|Tip for Notebook|Given Data|Formula|Step\s*\d+)\s*[*_~\s]*:\s*/gim, "$1$2: ")
    .replace(/\b(Question|Answer|Solution|Final Answer|Subject|Class|Grade|Board|Examples|Tools Used|Common Tools Used|Tip for Notebook|Given Data|Formula|Step)\s+:\s*/gi, "$1: ")
    .replace(/(\w+)\s+([.,!?:;])(\s+|$)/g, "$1$2$3")
    .replace(/\(\s+/g, "(")
    .replace(/\s+\)/g, ")");

  // 2. Clean up stray leading/trailing asterisks on bullet lines or paragraphs
  cleaned = cleaned
    .replace(/^(\s*-\s*)\*+\s*(.*?)\s*\*+\s*$/gm, "$1$2")
    .replace(/^(\s*)\*+\s*(.*?)\s*\*+\s*$/gm, "$1$2")
    .replace(/\*\*\s+(.*?)\s+\*\*/g, "**$1**")
    .replace(/\*\s+(.*?)\s+\*/g, "*$1*")
    .replace(/\s+\*+\s+\*\s*/g, " ");

  // 3. CRITICAL: Force clear section spacing with double linebreaks (\n\n) before major section titles
  cleaned = cleaned
    .replace(/([^\n])\s*(Answer|Solution|Final Answer)\s*:\s*/gi, "$1\n\nAnswer: ")
    .replace(/([^\n])\s*(Question)\s*:\s*/gi, "$1\n\nQuestion: ")
    .replace(/([^\n])\s*(Tip for Notebook)\s*:\s*/gi, "$1\n\nTip for Notebook: ")
    .replace(/([^\n])\s*(Examples|Key Examples|Common Tools Used|Tools Used|Key Features)\s*:\s*/gi, "$1\n\n$2: ");

  // 4. Strip block level opening/closing containers
  cleaned = cleaned.replace(/<\s*\/?\s*(ul|ol|div)[^>]*>/gi, "\n");

  // 5. Convert standard HTML tags individually
  cleaned = cleaned.replace(/<\s*h1[^>]*>/gi, "\nHEADING: ");
  cleaned = cleaned.replace(/<\s*\/\s*h1\s*>/gi, "\n");

  cleaned = cleaned.replace(/<\s*h2[^>]*>/gi, "\nSUB-HEADING: ");
  cleaned = cleaned.replace(/<\s*\/\s*h2\s*>/gi, "\n");

  cleaned = cleaned.replace(/<\s*h3[^>]*>/gi, "\nSUB-HEADING: ");
  cleaned = cleaned.replace(/<\s*\/\s*h3\s*>/gi, "\n");

  cleaned = cleaned.replace(/<\s*h[4-6][^>]*>/gi, "\nSUB-HEADING: ");
  cleaned = cleaned.replace(/<\s*\/\s*h[4-6]\s*>/gi, "\n");

  cleaned = cleaned.replace(/<\s*li[^>]*>/gi, "\n- ");
  cleaned = cleaned.replace(/<\s*\/\s*li\s*>/gi, "\n");

  cleaned = cleaned.replace(/<\s*p[^>]*>/gi, "\n");
  cleaned = cleaned.replace(/<\s*\/\s*p\s*>/gi, "\n");

  cleaned = cleaned.replace(/<\s*(strong|b)[^>]*>/gi, "**");
  cleaned = cleaned.replace(/<\s*\/\s*(strong|b)\s*>/gi, "**");

  cleaned = cleaned.replace(/<\s*(em|i)[^>]*>/gi, "*");
  cleaned = cleaned.replace(/<\s*\/\s*(em|i)\s*>/gi, "*");

  cleaned = cleaned.replace(/<\s*\/?\s*(span|font)[^>]*>/gi, "");
  cleaned = cleaned.replace(/<\s*br\s*\/?>/gi, "\n");
  cleaned = cleaned.replace(/<[^>]*$/g, "");
  cleaned = cleaned.replace(/\n\s*\n\s*\n+/g, "\n\n");

  return cleaned;
};

// Convert geometric LaTeX macros to high-fidelity Unicode symbols globally
export const cleanGeometricMacros = (text: string): string => {
  return text
    .replace(/\\{1,4}hexagon\b/g, "⬡")
    .replace(/\\{1,4}pentagon\b/g, "⬠")
    .replace(/\\{1,4}octagon\b/g, "⯃")
    .replace(/\\{1,4}heptagon\b/g, "⬡")
    .replace(/\\{1,4}triangle\b/g, "△")
    .replace(/\\{1,4}square\b/g, "☐")
    .replace(/\\{1,4}circle\b/g, "◯")
    .replace(/\\{1,4}bigcirc\b/g, "◯")
    .replace(/\\{1,4}rectangle\b/g, "▭")
    .replace(/\\{1,4}parallelogram\b/g, "▱")
    .replace(/\\{1,4}trapezoid\b/g, "⏢")
    .replace(/\\{1,4}kite\b/g, "⬨")
    .replace(/\\{1,4}rhombus\b/g, "◊");
};

// Clean SVG code block fences
export const cleanSvgCode = (code: string): string => {
  return code
    .replace(/```xml/gi, "")
    .replace(/```html/gi, "")
    .replace(/```svg/gi, "")
    .replace(/```/g, "")
    .trim();
};
