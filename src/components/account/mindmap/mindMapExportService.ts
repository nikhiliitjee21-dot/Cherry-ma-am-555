import { DownloadMindMapOptions } from "./mindMapTypes";
import { generateFullDetailedMindMapSVG } from "./mindMapSvgGenerator";

export function exportMindMapAsSvg(svgString: string, filename: string): void {
  const blob = new Blob([svgString], {
    type: "image/svg+xml;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${filename}.svg`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function exportMindMapAsPdf(
  svgString: string,
  title: string,
  subName: string,
  grade: any,
): void {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("Pop-up blocker is preventing PDF generation. Please allow pop-ups for this site!");
    return;
  }
  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>${title} - Concept Mind Map</title>
        <style>
          @page { size: landscape; margin: 8mm; }
          body {
            margin: 0;
            padding: 12px;
            background: #ffffff;
            color: #0f172a;
            font-family: system-ui, -apple-system, sans-serif;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
          }
          .header {
            text-align: center;
            margin-bottom: 12px;
            width: 100%;
          }
          .header h1 {
            font-size: 18px;
            font-weight: 900;
            color: #0d9488;
            margin: 0 0 4px 0;
            text-transform: uppercase;
            letter-spacing: 1px;
          }
          .header p {
            font-size: 11px;
            color: #64748b;
            margin: 0;
            font-weight: 600;
          }
          .svg-container {
            width: 100%;
            max-width: 1000px;
            display: flex;
            justify-content: center;
          }
          .svg-container svg {
            width: 100%;
            height: auto;
            max-height: 85vh;
            border-radius: 12px;
          }
          @media print {
            body { padding: 0; }
            button { display: none; }
          }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>${title}</h1>
          <p>Cherry AI Smart Revision Concept Map • Class ${grade || "10"} • ${subName.replace(/_/g, " ")}</p>
        </div>
        <div class="svg-container">
          ${svgString}
        </div>
        <script>
          window.onload = function() {
            setTimeout(function() {
              window.print();
            }, 400);
          };
        </script>
      </body>
    </html>
  `);
  printWindow.document.close();
}

export function exportMindMapAsPng(svgString: string, filename: string): void {
  const blob = new Blob([svgString], {
    type: "image/svg+xml;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);

  const img = new window.Image();
  img.onload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 1600;
    canvas.height = 1200;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    URL.revokeObjectURL(url);

    const pngUrl = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = pngUrl;
    link.download = `${filename}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  img.onerror = () => {
    const fallbackLink = document.createElement("a");
    fallbackLink.href = url;
    fallbackLink.download = `${filename}.svg`;
    document.body.appendChild(fallbackLink);
    fallbackLink.click();
    document.body.removeChild(fallbackLink);
  };

  img.src = url;
}

/**
 * High-definition multi-format download orchestrator for Mind Maps.
 */
export function downloadMindMap({
  format,
  revisionDeckData,
  activeRevisionSession,
  subject,
  grade,
  mindMapStyle = "slate",
}: DownloadMindMapOptions): void {
  const title = revisionDeckData?.mindMap?.title || "Concept_Mind_Map";
  const cleanTitle = title.replace(/[^a-zA-Z0-9]/g, "_").replace(/__+/g, "_");
  const subName = (
    activeRevisionSession?.subject ||
    subject ||
    "Syllabus"
  ).replace(/[^a-zA-Z0-9]/g, "_");
  const filename = `${cleanTitle}_${subName}`;

  const svgString = generateFullDetailedMindMapSVG({
    revisionDeckData,
    activeRevisionSession,
    subject,
    grade,
    mindMapStyle,
  });

  if (format === "svg") {
    exportMindMapAsSvg(svgString, filename);
  } else if (format === "pdf") {
    exportMindMapAsPdf(svgString, title, subName, grade);
  } else {
    exportMindMapAsPng(svgString, filename);
  }
}
