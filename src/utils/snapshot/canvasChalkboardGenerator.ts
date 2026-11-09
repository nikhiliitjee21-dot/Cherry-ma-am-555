import { detectSubjectForSnapshot } from "./subjectDetector";
import { generateNotebookPaperSnapshot } from "./canvasNotebookGenerator";

/**
 * Synthesize a high-definition blackboard snapshot matching the exact live classroom screen using Canvas 2D
 */
export async function generateFallbackChalkboardImage(
  topicTitle: string,
  content: string,
  boardBg: string,
  defaultSubject: string,
  topicIndexNum: number = 0
): Promise<string> {
  try {
    const isNotebook =
      boardBg?.toLowerCase() === "#fdfbf7" ||
      boardBg?.toLowerCase() === "#faf7ee" ||
      boardBg === "notebook";
    if (isNotebook) {
      return await generateNotebookPaperSnapshot(topicTitle, content, defaultSubject, topicIndexNum);
    }

    const canvas = document.createElement("canvas");
    canvas.width = 960;
    canvas.height = 1480; // High-resolution authentic vertical classroom chalkboard slate
    const ctx = canvas.getContext("2d");
    if (!ctx) return "";

    const detectedSub = detectSubjectForSnapshot(content, topicTitle, defaultSubject);

    // 1. Blackboard Dark Slate Background with subtle Green Chalk Texture
    ctx.fillStyle = boardBg || "#071712";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Grid Dots (Identical to live screen .blackboard-chalk radial-gradient)
    ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
    for (let x = 30; x < canvas.width - 30; x += 32) {
      for (let y = 30; y < canvas.height - 30; y += 32) {
        ctx.fillRect(x, y, 1.5, 1.5);
      }
    }

    // 2. Sleek Neon Interactive Frame
    ctx.strokeStyle = "rgba(196, 245, 0, 0.35)";
    ctx.lineWidth = 2.5;
    const radius = 16;
    ctx.beginPath();
    ctx.roundRect(14, 14, canvas.width - 28, canvas.height - 28, radius);
    ctx.stroke();

    // Inner subtle glow border
    ctx.strokeStyle = "rgba(255, 255, 255, 0.05)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(22, 22, canvas.width - 44, canvas.height - 44, 12);
    ctx.stroke();

    // 3. Top Header Bar
    const headerY = 55;

    // Dynamic Topic Badge Pill
    const topicPillLabel = `TOPIC ${topicIndexNum + 1}`;
    ctx.font = "bold 13px monospace";
    const pillW = Math.max(92, ctx.measureText(topicPillLabel).width + 26);

    ctx.fillStyle = "rgba(196, 245, 0, 0.22)";
    ctx.beginPath();
    ctx.roundRect(46, headerY - 18, pillW, 28, 6);
    ctx.fill();
    ctx.strokeStyle = "rgba(196, 245, 0, 0.4)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(46, headerY - 18, pillW, 28, 6);
    ctx.stroke();

    ctx.fillStyle = "#c4f500";
    ctx.fillText(topicPillLabel, 58, headerY + 1);

    // Classroom Brand Title
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 16px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
    const cleanTitleText = topicTitle ? topicTitle.replace(/^[#*\s📌]+/, "").slice(0, 38) : "Live Classroom";
    ctx.fillText(`🎙️ ${cleanTitleText}`, 54 + pillW + 10, headerY + 2);

    // Subject Badge Pill on Top Right
    ctx.fillStyle = detectedSub.bg || "rgba(250, 204, 21, 0.2)";
    ctx.beginPath();
    ctx.roundRect(canvas.width - 170, headerY - 18, 124, 28, 6);
    ctx.fill();
    ctx.strokeStyle = detectedSub.color || "#facc15";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(canvas.width - 170, headerY - 18, 124, 28, 6);
    ctx.stroke();

    ctx.fillStyle = detectedSub.color || "#facc15";
    ctx.font = "bold 12px monospace";
    ctx.fillText(`${detectedSub.icon} ${detectedSub.name.slice(0, 11)}`, canvas.width - 158, headerY + 1);

    // Subtle horizontal divider under header
    ctx.strokeStyle = "rgba(255, 255, 255, 0.1)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(46, headerY + 24);
    ctx.lineTo(canvas.width - 46, headerY + 24);
    ctx.stroke();

    // 4. Extract SVG diagram if present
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

    // 5. Clean Markdown text content and render line by line
    const textWithoutSvg = content
      .replace(/<svg[\s\S]*?<\/svg>/gi, "")
      .replace(/<!--[\s\S]*?-->/g, "")
      .trim();

    const cleanContent = textWithoutSvg
      .replace(/[#*`_]/g, "")
      .trim();

    const rawLines = cleanContent
      .split("\n")
      .map((l) => l.trim())
      .filter((l) => l.length > 0 && !l.startsWith("<") && !l.includes("</"));

    const textStartX = 54;
    const maxTextWidth = canvas.width - 110;
    let currentY = 125;

    for (let i = 0; i < rawLines.length; i++) {
      const line = rawLines[i];
      if (currentY > canvas.height - 90) break;

      const isHeading = (line.toUpperCase() === line && line.length > 3 && line.length < 50) || line.endsWith("?");
      const isRuleCard = /^(Rule \d+|\d+\.\s*Rule|Step \d+|Theorem|Key Concept|Formula)/i.test(line);
      const isBulletExample = line.startsWith("•") || line.startsWith("-") || line.toLowerCase().includes("example :");

      if (isHeading) {
        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 20px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
        ctx.fillText(line.slice(0, 60), textStartX, currentY);
        currentY += 36;
      } else if (isRuleCard) {
        ctx.fillStyle = "rgba(6, 78, 59, 0.28)";
        ctx.beginPath();
        ctx.roundRect(textStartX - 10, currentY - 24, canvas.width - (textStartX * 2) + 20, 42, 10);
        ctx.fill();
        ctx.strokeStyle = "rgba(52, 211, 153, 0.35)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(textStartX - 10, currentY - 24, canvas.width - (textStartX * 2) + 20, 42, 10);
        ctx.stroke();

        ctx.fillStyle = "#34d399";
        ctx.font = "bold 17px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
        const badgePrefix = line.slice(0, 12);
        ctx.fillText(badgePrefix, textStartX, currentY + 3);

        ctx.fillStyle = "#fef08a";
        ctx.font = "16px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
        ctx.fillText(line.slice(12, 75), textStartX + 105, currentY + 3);
        currentY += 54;
      } else if (isBulletExample) {
        ctx.fillStyle = "#34d399";
        ctx.font = "bold 18px sans-serif";
        ctx.fillText("•", textStartX + 12, currentY);

        ctx.fillStyle = "#ffffff";
        ctx.font = "16px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
        ctx.fillText("Example :", textStartX + 28, currentY);

        const formulaPart = line.replace(/^[•\-]\s*example\s*:\s*/i, "").trim();
        if (formulaPart) {
          ctx.fillStyle = "rgba(8, 47, 73, 0.75)";
          ctx.beginPath();
          ctx.roundRect(textStartX + 115, currentY - 20, Math.min(600, formulaPart.length * 12 + 24), 30, 8);
          ctx.fill();
          ctx.strokeStyle = "rgba(56, 189, 248, 0.5)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(textStartX + 115, currentY - 20, Math.min(600, formulaPart.length * 12 + 24), 30, 8);
          ctx.stroke();

          ctx.fillStyle = "#38bdf8";
          ctx.font = "bold 16px monospace, sans-serif";
          ctx.fillText(formulaPart.slice(0, 48), textStartX + 127, currentY);
        }
        currentY += 46;
      } else {
        ctx.fillStyle = "rgba(244, 244, 245, 0.95)";
        ctx.font = "16px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";

        if (line.toLowerCase().includes("undefined") || line.toLowerCase().includes("indeterminate")) {
          ctx.fillStyle = "#ffffff";
          ctx.fillText("Definition states it is ", textStartX, currentY);
          ctx.fillStyle = "#facc15";
          ctx.font = "bold 16px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
          ctx.fillText("undefined", textStartX + 162, currentY);
          ctx.fillStyle = "#ffffff";
          ctx.font = "16px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
          ctx.fillText(" or an ", textStartX + 242, currentY);
          ctx.fillStyle = "#facc15";
          ctx.font = "bold 16px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
          ctx.fillText("indeterminate form .", textStartX + 295, currentY);
          currentY += 34;
        } else {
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
            currentY += 34;
          }
        }
      }
    }

    // 6. Draw SVG Diagram if present
    if (svgImageElement) {
      const diagW = Math.min(canvas.width - 100, 780);
      const diagH = 340;
      const diagX = (canvas.width - diagW) / 2;
      const diagY = Math.min(currentY + 20, canvas.height - 400);

      ctx.fillStyle = "rgba(0, 0, 0, 0.4)";
      ctx.beginPath();
      ctx.roundRect(diagX, diagY, diagW, diagH, 12);
      ctx.fill();
      ctx.strokeStyle = "rgba(52, 211, 153, 0.35)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(diagX, diagY, diagW, diagH, 12);
      ctx.stroke();

      ctx.drawImage(svgImageElement, diagX + 20, diagY + 20, diagW - 40, diagH - 40);
    }

    // 7. Chalk Tray & Watermark at Bottom
    ctx.fillStyle = "#27150c";
    ctx.beginPath();
    ctx.roundRect(30, canvas.height - 42, canvas.width - 60, 16, 4);
    ctx.fill();

    ctx.fillStyle = "#ffffff"; ctx.fillRect(60, canvas.height - 38, 20, 8);
    ctx.fillStyle = "#fde047"; ctx.fillRect(90, canvas.height - 38, 18, 8);
    ctx.fillStyle = "#38bdf8"; ctx.fillRect(116, canvas.height - 38, 20, 8);
    ctx.fillStyle = "#34d399"; ctx.fillRect(144, canvas.height - 38, 16, 8);

    return canvas.toDataURL("image/jpeg", 0.92);
  } catch (_) {
    return "";
  }
}
