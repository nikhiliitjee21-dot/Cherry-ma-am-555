import katex from "katex";

/**
 * Parses an individual markdown line (headings, definitions, bullets, paragraphs, inline KaTeX)
 * into rich, printable HTML for blackboard PDFs.
 */
export const parseMarkdownLineForPDF = (trimmedLine: string): string => {
  if (!trimmedLine) return "";

  // Convert HEADING: and SUB-HEADING: prefixes (supporting markdown bold/italic variants) to standard headings
  const rawCleanPrefix = trimmedLine.replace(/^[*_~`#\s]+/, "");
  if (
    /^(HEADING|TITLE|MAIN HEADING|MAIN TITLE|TOPIC|MAIN TOPIC|TOPIC HEADING)\s*(1|2)?\s*:\s*/i.test(
      rawCleanPrefix,
    )
  ) {
    const titleContent = rawCleanPrefix
      .replace(
        /^(HEADING|TITLE|MAIN HEADING|MAIN TITLE|TOPIC|MAIN TOPIC|TOPIC HEADING)\s*(1|2)?\s*:\s*/i,
        "",
      )
      .replace(/[*_~`]+$/, "")
      .trim();
    trimmedLine = `### ${titleContent}`;
  } else if (
    /^(SUB-HEADING|SUBHEADING|SUB\s*HEADING|SUB-TITLE|SUBTITLE|SUB\s*TITLE|SUB-TOPIC|SUBTOPIC|SUB\s*TOPIC)\s*(1|2)?\s*:\s*/i.test(
      rawCleanPrefix,
    )
  ) {
    const subTitleContent = rawCleanPrefix
      .replace(
        /^(SUB-HEADING|SUBHEADING|SUB\s*HEADING|SUB-TITLE|SUBTITLE|SUB\s*TITLE|SUB-TOPIC|SUBTOPIC|SUB\s*TOPIC)\s*(1|2)?\s*:\s*/i,
        "",
      )
      .replace(/[*_~`]+$/, "")
      .trim();
    trimmedLine = `#### ${subTitleContent}`;
  }

  // Check if line is a bullet/list item
  const isBullet =
    trimmedLine.startsWith("-") ||
    trimmedLine.startsWith("*") ||
    trimmedLine.startsWith("•");

  // Check if line is a definition list item (contains ":" or labels like "🌟")
  const isDefinition =
    trimmedLine.includes(":") &&
    (trimmedLine.startsWith("🌟") ||
      trimmedLine.startsWith("💡") ||
      trimmedLine.startsWith("📌"));

  // Check if heading
  const isSubHeading = trimmedLine.startsWith("####");
  const isHeading =
    trimmedLine.startsWith("📌") ||
    trimmedLine.startsWith("#") ||
    trimmedLine.startsWith("###");

  // Parse inline math $...$
  let parsedLine = trimmedLine;

  const inlineMathRegex = /\$([\s\S]*?)\$/g;
  parsedLine = parsedLine.replace(inlineMathRegex, (match, formula) => {
    try {
      return katex.renderToString(formula, {
        displayMode: false,
        throwOnError: false,
      });
    } catch {
      return match;
    }
  });

  // Parse Markdown formatting like bold **...** and italics _..._ / *...*
  parsedLine = parsedLine.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
  parsedLine = parsedLine.replace(/_([^_]+)_/g, "<em>$1</em>");
  parsedLine = parsedLine.replace(/`([^`]+)`/g, "<code>$1</code>");

  if (isSubHeading) {
    const subHeadingText = parsedLine.replace(/^####\s*/g, "").trim();
    return `<h4 class="subheading-pdf" style="color: #67e8f9; font-size: 12.5px; font-weight: 700; margin-top: 12px; margin-bottom: 6px; font-family: 'Space Grotesk', sans-serif; letter-spacing: 0.2px;">🔹 ${subHeadingText}</h4>`;
  }

  if (isHeading) {
    const headingText = parsedLine.replace(/^📌|^#+\s*/g, "").trim();
    const cleanHeading = headingText.toLowerCase();

    let headingColor = "#fbbf24"; // Rich warm gold default for headings
    if (
      cleanHeading.includes("formula") ||
      cleanHeading.includes("equation") ||
      cleanHeading.includes("math") ||
      cleanHeading.includes("variable")
    ) {
      headingColor = "#bae6fd"; // Pastel sky-blue
    } else if (
      cleanHeading.includes("tip") ||
      cleanHeading.includes("exam") ||
      cleanHeading.includes("warning")
    ) {
      headingColor = "#fca5a5"; // Pastel pink
    }

    return `<h3 class="heading-pdf" style="color: ${headingColor}; border-bottom: 1px solid ${headingColor}30; font-size: 14px; font-weight: 800; padding-bottom: 3px; margin-top: 14px; margin-bottom: 8px; font-family: 'Space Grotesk', sans-serif; letter-spacing: 0.3px;">📌 ${headingText}</h3>`;
  }

  if (isDefinition) {
    const colonIdx = parsedLine.indexOf(":");
    const label = parsedLine.substring(0, colonIdx).trim();
    const detail = parsedLine.substring(colonIdx + 1).trim();

    const cleanLabel = label.toLowerCase();
    let borderCol = "#fbbf24"; // Rich warm gold
    let bgCol = "rgba(251, 191, 36, 0.08)";
    let txtCol = "#fbbf24";
    let emoji = "🌟";

    if (
      /^(warning|alert|tip|hint|exam\s*tip|instruction|danger|attention|caution|error|question|answer|exercise|problem|चेतावनी|सुझाव|प्रश्न|उत्तर)$/i.test(
        cleanLabel,
      ) ||
      cleanLabel.includes("tip") ||
      cleanLabel.includes("warning") ||
      cleanLabel.includes("attention") ||
      cleanLabel.includes("danger")
    ) {
      borderCol = "#fca5a5"; // Pink
      bgCol = "rgba(252, 165, 165, 0.05)";
      txtCol = "#fca5a5";
      emoji = "🌸";
    } else if (
      /^(formula|equation|theorem|lemma|corollary|proof|identity|variable|math|physics|equation|maths|सूत्र|समीकरण)$/i.test(
        cleanLabel,
      ) ||
      cleanLabel.includes("formula") ||
      cleanLabel.includes("equation") ||
      cleanLabel.includes("theorem")
    ) {
      borderCol = "#bae6fd"; // Sky-Blue
      bgCol = "rgba(186, 230, 253, 0.05)";
      txtCol = "#bae6fd";
      emoji = "📐";
    }

    return `
      <div class="def-pdf-card" style="border-left-color: ${borderCol}; background-color: ${bgCol}; margin-bottom: 8px;">
        <span class="def-pdf-label" style="color: ${txtCol};">${emoji} ${label}</span>
        <span class="def-pdf-detail">${detail}</span>
      </div>
    `;
  }

  if (isBullet) {
    const bulletText = parsedLine.replace(/^[-*•]\s*/, "").trim();
    if (
      bulletText &&
      bulletText !== "--" &&
      bulletText !== "---" &&
      bulletText !== "-" &&
      bulletText !== "—"
    ) {
      return `<li class="bullet-pdf" style="margin-bottom: 4px;">${bulletText}</li>`;
    }
    return "";
  }

  if (
    parsedLine !== "--" &&
    parsedLine !== "---" &&
    parsedLine !== "-"
  ) {
    return `<p class="paragraph-pdf" style="margin-bottom: 8px;">${parsedLine}</p>`;
  }

  return "";
};
