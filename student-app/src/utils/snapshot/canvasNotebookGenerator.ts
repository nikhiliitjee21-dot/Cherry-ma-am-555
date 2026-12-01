/**
 * canvasNotebookGenerator.ts
 * Generates high-definition authentic Ruled Notebook Paper snapshots.
 * Domain: Classroom Snapshot / Export
 */
import { detectSubjectForSnapshot } from "./subjectDetector";

export async function generateNotebookPaperSnapshot(
  topicTitle: string,
  content: string,
  defaultSubject: string,
  topicIndexNum: number = 0
): Promise<string> {
  try {
    const canvas = document.createElement("canvas");
    canvas.width = 960;
    canvas.height = 1480;
    const ctx = canvas.getContext("2d");
    if (!ctx) return "";

    const detectedSub = detectSubjectForSnapshot(content, topicTitle, defaultSubject);

    // 1. Warm vintage cream paper base
    ctx.fillStyle = "#FDFBF7";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 2. Horizontal blue ruled lines (32px pitch)
    ctx.strokeStyle = "rgba(59, 130, 246, 0.20)";
    ctx.lineWidth = 1;
    for (let y = 110; y < canvas.height - 40; y += 32) {
      ctx.beginPath();
      ctx.moveTo(30, y);
      ctx.lineTo(canvas.width - 30, y);
      ctx.stroke();
    }

    // 3. Left vertical coral red margin line (Classic double school margin)
    ctx.strokeStyle = "rgba(239, 68, 68, 0.42)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(58, 30);
    ctx.lineTo(58, canvas.height - 30);
    ctx.stroke();

    ctx.strokeStyle = "rgba(239, 68, 68, 0.22)";
    ctx.lineWidth = 0.75;
    ctx.beginPath();
    ctx.moveTo(64, 30);
    ctx.lineTo(64, canvas.height - 30);
    ctx.stroke();

    // 4. Punch holes on binder side
    for (let y = 80; y < canvas.height - 60; y += 180) {
      ctx.fillStyle = "rgba(15, 23, 42, 0.08)";
      ctx.beginPath();
      ctx.arc(24, y, 7, 0, Math.PI * 2);
      ctx.fill();
    }

    // 5. Notebook Header Strip
    const headerY = 60;
    ctx.fillStyle = "#1e3a8a";
    ctx.font = "bold 13px monospace";
    const topicPillLabel = `TOPIC ${topicIndexNum + 1}`;
    const pillW = Math.max(92, ctx.measureText(topicPillLabel).width + 26);

    ctx.fillStyle = "rgba(30, 58, 138, 0.08)";
    ctx.beginPath();
    ctx.roundRect(110, headerY - 18, pillW, 28, 6);
    ctx.fill();
    ctx.strokeStyle = "#1e3a8a";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(110, headerY - 18, pillW, 28, 6);
    ctx.stroke();

    ctx.fillStyle = "#1e3a8a";
    ctx.fillText(topicPillLabel, 122, headerY + 1);

    // Notebook Subject Title
    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 16px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
    const cleanTitleText = topicTitle ? topicTitle.replace(/^[#*\s📌]+/, "").slice(0, 36) : "Class Notes";
    ctx.fillText(`📝 ${cleanTitleText}`, 118 + pillW + 10, headerY + 2);

    // Date & Subject badge on top right
    ctx.fillStyle = "rgba(244, 63, 94, 0.08)";
    ctx.beginPath();
    ctx.roundRect(canvas.width - 200, headerY - 18, 160, 28, 6);
    ctx.fill();
    ctx.strokeStyle = "rgba(244, 63, 94, 0.35)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(canvas.width - 200, headerY - 18, 160, 28, 6);
    ctx.stroke();

    ctx.fillStyle = "#be123c";
    ctx.font = "bold 11px monospace";
    ctx.fillText(`DATE: ${new Date().toLocaleDateString(undefined, { day: "2-digit", month: "short" })} • ${detectedSub.name.slice(0, 7)}`, canvas.width - 192, headerY + 1);

    // Double rule line under notebook header
    ctx.strokeStyle = "rgba(239, 68, 68, 0.4)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(30, headerY + 22);
    ctx.lineTo(canvas.width - 30, headerY + 22);
    ctx.stroke();

    // 6. Extract SVG Diagram if present
    const svgMatch = content.match(/<svg[\s\S]*?<\/svg>/i);
    let svgImageElement: HTMLImageElement | null = null;
    if (svgMatch && svgMatch[0]) {
      try {
        let cleanedSvg = svgMatch[0];
        if (!cleanedSvg.includes("xmlns=")) {
          cleanedSvg = cleanedSvg.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');
        }
        svgImageElement = await new Promise<HTMLImageElement | null>((resolve) => {
          const img = new window.Image();
          const timer = setTimeout(() => resolve(null), 800);
          img.onload = () => { clearTimeout(timer); resolve(img); };
          img.onerror = () => { clearTimeout(timer); resolve(null); };
          img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(cleanedSvg)}`;
        });
      } catch (_) {
        svgImageElement = null;
      }
    }

    // 7. Render Clean Handwritten Notes text
    const textWithoutSvg = content
      .replace(/<svg[\s\S]*?<\/svg>/gi, "")
      .replace(/<!--[\s\S]*?-->/g, "")
      .trim();

    const cleanContent = textWithoutSvg.replace(/[#*`_]/g, "").trim();
    const rawLines = cleanContent
      .split("\n")
      .map((l) => l.trim())
      .filter((l) => l.length > 0 && !l.startsWith("<") && !l.includes("</"));

    const textStartX = 114;
    const maxTextWidth = canvas.width - 160;
    let currentY = 135;

    for (let i = 0; i < rawLines.length; i++) {
      const line = rawLines[i];
      if (currentY > canvas.height - 90) break;

      const isHeading = (line.toUpperCase() === line && line.length > 3 && line.length < 50) || line.endsWith("?");
      const isRuleCard = /^(Rule \d+|\d+\.\s*Rule|Step \d+|Theorem|Key Concept|Formula)/i.test(line);

      if (isHeading) {
        ctx.fillStyle = "#1e3a8a"; // Navy Pen Ink
        ctx.font = "bold 19px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
        ctx.fillText(line.slice(0, 60), textStartX, currentY);
        currentY += 34;
      } else if (isRuleCard) {
        // Yellow highlighter marker box
        ctx.fillStyle = "rgba(254, 240, 138, 0.55)";
        ctx.beginPath();
        ctx.roundRect(textStartX - 6, currentY - 22, canvas.width - (textStartX * 2) + 12, 34, 6);
        ctx.fill();

        ctx.strokeStyle = "#eab308";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(textStartX - 6, currentY - 22, canvas.width - (textStartX * 2) + 12, 34, 6);
        ctx.stroke();

        ctx.fillStyle = "#78350f";
        ctx.font = "bold 15px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
        ctx.fillText(line.slice(0, 75), textStartX + 6, currentY + 1);
        currentY += 44;
      } else {
        // Regular Navy Ballpoint Pen handwriting line
        ctx.fillStyle = "#1e293b";
        ctx.font = "15px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";

        const words = line.split(" ");
        let lineBuffer = "";
        for (let wIdx = 0; wIdx < words.length; wIdx++) {
          const testLine = lineBuffer ? `${lineBuffer} ${words[wIdx]}` : words[wIdx];
          const metrics = ctx.measureText(testLine);
          if (metrics.width > maxTextWidth && wIdx > 0) {
            ctx.fillText(lineBuffer, textStartX, currentY);
            currentY += 32;
            lineBuffer = words[wIdx];
          } else {
            lineBuffer = testLine;
          }
        }
        if (lineBuffer) {
          ctx.fillText(lineBuffer, textStartX, currentY);
          currentY += 32;
        }
      }
    }

    // 8. Render SVG Diagram as clean technical pen sketch
    if (svgImageElement) {
      const diagW = Math.min(canvas.width - 160, 720);
      const diagH = 320;
      const diagX = (canvas.width - diagW) / 2;
      const diagY = Math.min(currentY + 20, canvas.height - 380);

      ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
      ctx.beginPath();
      ctx.roundRect(diagX, diagY, diagW, diagH, 10);
      ctx.fill();

      ctx.strokeStyle = "rgba(30, 58, 138, 0.25)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(diagX, diagY, diagW, diagH, 10);
      ctx.stroke();

      ctx.drawImage(svgImageElement, diagX + 16, diagY + 16, diagW - 32, diagH - 32);
    }

    // 9. Page Number & Footer Watermark
    ctx.fillStyle = "#64748b";
    ctx.font = "bold 11px monospace";
    ctx.fillText("CHERRY AI CLASSROOM • RULED NOTEBOOK COPY", 114, canvas.height - 24);
    ctx.fillText("PAGE 01", canvas.width - 120, canvas.height - 24);

    return canvas.toDataURL("image/jpeg", 0.94);
  } catch (_) {
    return "";
  }
}
