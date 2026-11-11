import React, { useRef, useState, useEffect } from "react";
import {
  X,
  PenTool,
  Eraser,
  RotateCcw,
  Download,
  Copy,
  Check,
  Minimize2,
  Maximize2,
  Trash2,
  FileText,
  Calculator,
  Sparkles,
  Send,
  AlertCircle,
} from "lucide-react";

interface RoughWorkScratchpadProps {
  isOpen: boolean;
  onClose: () => void;
  onInsertToChat?: (text: string) => void;
  onSendDrawingToChat?: (dataUrl: string) => void;
}

export const RoughWorkScratchpad: React.FC<RoughWorkScratchpadProps> = ({
  isOpen,
  onClose,
  onInsertToChat,
  onSendDrawingToChat,
}) => {
  const [activeTab, setActiveTab] = useState<"draw" | "notes">("draw");
  const [notesText, setNotesText] = useState("");
  const [tool, setTool] = useState<"pen" | "eraser">("pen");
  const [penColor, setPenColor] = useState<string>("#4338CA"); // Indigo-700
  const [penWidth, setPenWidth] = useState<number>(3);
  const [copied, setCopied] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [hasDrawn, setHasDrawn] = useState(false);
  const [canvasEmptyWarning, setCanvasEmptyWarning] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawing = useRef(false);
  const lastPoint = useRef<{ x: number; y: number } | null>(null);

  // Resize canvas when tab changes or open/expanded
  useEffect(() => {
    if (!isOpen || activeTab !== "draw") return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const parent = canvas.parentElement;
    if (!parent) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = parent.getBoundingClientRect();

    if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
      // Save existing contents
      const tempCanvas = document.createElement("canvas");
      tempCanvas.width = canvas.width;
      tempCanvas.height = canvas.height;
      const tempCtx = tempCanvas.getContext("2d");
      if (tempCtx && canvas.width > 0 && canvas.height > 0) {
        tempCtx.drawImage(canvas, 0, 0);
      }

      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;

      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.scale(dpr, dpr);
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        if (tempCanvas.width > 0 && tempCanvas.height > 0) {
          ctx.drawImage(
            tempCanvas,
            0,
            0,
            tempCanvas.width / dpr,
            tempCanvas.height / dpr
          );
        }
      }
    }
  }, [isOpen, activeTab, isExpanded]);

  if (!isOpen) return null;

  // Drawing event handlers with touch support
  const getCanvasCoordinates = (
    e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>
  ) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();

    let clientX = 0;
    let clientY = 0;

    if ("touches" in e) {
      if (e.touches.length > 0) {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
      }
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };
  };

  const startDrawing = (
    e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>
  ) => {
    e.preventDefault();
    isDrawing.current = true;
    lastPoint.current = getCanvasCoordinates(e);
  };

  const draw = (
    e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>
  ) => {
    if (!isDrawing.current || !lastPoint.current) return;
    e.preventDefault();

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const currentPt = getCanvasCoordinates(e);

    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    if (tool === "eraser") {
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineWidth = penWidth * 5;
    } else {
      ctx.globalCompositeOperation = "source-over";
      ctx.strokeStyle = penColor;
      ctx.lineWidth = penWidth;
    }

    ctx.beginPath();
    ctx.moveTo(lastPoint.current.x, lastPoint.current.y);
    ctx.lineTo(currentPt.x, currentPt.y);
    ctx.stroke();
    ctx.restore();

    lastPoint.current = currentPt;

    if (!hasDrawn) {
      setHasDrawn(true);
      if (canvasEmptyWarning) setCanvasEmptyWarning(false);
    }
  };

  const stopDrawing = () => {
    isDrawing.current = false;
    lastPoint.current = null;
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasDrawn(false);
  };

  const exportCanvasAsImage = (): string | null => {
    const canvas = canvasRef.current;
    if (!canvas || canvas.width === 0 || canvas.height === 0) return null;

    // Create an export canvas with solid white background so dark/indigo strokes are crisp
    const exportCanvas = document.createElement("canvas");
    exportCanvas.width = canvas.width;
    exportCanvas.height = canvas.height;
    const ctx = exportCanvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
    ctx.drawImage(canvas, 0, 0);

    return exportCanvas.toDataURL("image/png");
  };

  const handleSendDrawing = () => {
    if (!hasDrawn) {
      setCanvasEmptyWarning(true);
      setTimeout(() => setCanvasEmptyWarning(false), 3000);
      return;
    }
    const dataUrl = exportCanvasAsImage();
    if (!dataUrl) return;
    if (onSendDrawingToChat) {
      onSendDrawingToChat(dataUrl);
      onClose();
    }
  };

  const handleDownloadCanvas = () => {
    const dataUrl = exportCanvasAsImage();
    if (!dataUrl) return;
    const link = document.createElement("a");
    link.download = `rough-work-${Date.now()}.png`;
    link.href = dataUrl;
    link.click();
  };

  const handleCopyNotes = () => {
    if (!notesText.trim()) return;
    navigator.clipboard?.writeText(notesText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendNotesToChat = () => {
    if (!notesText.trim() || !onInsertToChat) return;
    onInsertToChat(`[Rough Work calculation]:\n${notesText.trim()}`);
    onClose();
  };

  return (
    <div
      className={`fixed z-[9999999] transition-all duration-300 font-sans shadow-2xl border border-slate-200 bg-white flex flex-col overflow-hidden ${
        isExpanded
          ? "inset-4 sm:inset-10 rounded-3xl"
          : "bottom-4 right-4 left-4 sm:left-auto sm:w-[460px] h-[520px] rounded-3xl"
      }`}
    >
      {/* Scratchpad Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 px-4 py-2.5 text-white flex items-center justify-between shrink-0 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-white/15 flex items-center justify-center text-sm border border-white/20">
            ✍️
          </div>
          <div>
            <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
              <span>Rough Work Pad (रफ़ वर्क)</span>
              <span className="text-[9px] font-mono px-1.5 py-0.2 rounded-full bg-indigo-500/40 text-indigo-200 border border-indigo-400/30">
                SCRATCHPAD
              </span>
            </h4>
            <p className="text-[10px] text-slate-300">Quick calculations & intermediate steps</p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1.5 hover:bg-white/15 text-slate-300 hover:text-white rounded-lg transition-colors cursor-pointer"
            title={isExpanded ? "Collapse" : "Expand Full View"}
          >
            {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 hover:bg-white/15 text-slate-300 hover:text-white rounded-lg transition-colors cursor-pointer"
            title="Close Rough Work Pad"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center justify-between px-3 py-1.5 bg-slate-100/90 border-b border-slate-200 shrink-0 text-xs">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setActiveTab("draw")}
            className={`px-3 py-1 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeTab === "draw"
                ? "bg-white text-indigo-700 shadow-2xs border border-slate-200"
                : "text-slate-600 hover:bg-white/50"
            }`}
          >
            <PenTool className="w-3.5 h-3.5" />
            <span>Scribble Canvas</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("notes")}
            className={`px-3 py-1 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeTab === "notes"
                ? "bg-white text-indigo-700 shadow-2xs border border-slate-200"
                : "text-slate-600 hover:bg-white/50"
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Scratch Notes</span>
          </button>
        </div>

        {activeTab === "draw" && (
          <button
            type="button"
            onClick={clearCanvas}
            className="px-2 py-0.5 text-[11px] font-semibold text-rose-600 hover:bg-rose-50 rounded-lg flex items-center gap-1 transition-colors cursor-pointer"
            title="Clear all drawings"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Clear</span>
          </button>
        )}
      </div>

      {/* Tab Body */}
      {activeTab === "draw" ? (
        <div className="flex-1 flex flex-col min-h-0 relative bg-[#FEFEFF]">
          {/* Drawing Tools Bar */}
          <div className="px-3 py-1.5 bg-white border-b border-slate-200/80 flex items-center justify-between gap-2 shrink-0">
            {/* Tool Selection */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setTool("pen")}
                className={`p-1.5 rounded-lg cursor-pointer transition-all ${
                  tool === "pen"
                    ? "bg-indigo-100 text-indigo-700 font-bold border border-indigo-200"
                    : "text-slate-500 hover:bg-slate-100"
                }`}
                title="Pen"
              >
                <PenTool className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => setTool("eraser")}
                className={`p-1.5 rounded-lg cursor-pointer transition-all ${
                  tool === "eraser"
                    ? "bg-indigo-100 text-indigo-700 font-bold border border-indigo-200"
                    : "text-slate-500 hover:bg-slate-100"
                }`}
                title="Eraser"
              >
                <Eraser className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Colors */}
            {tool === "pen" && (
              <div className="flex items-center gap-1.5">
                {[
                  { color: "#4338CA", label: "Indigo" },
                  { color: "#1E293B", label: "Graphite" },
                  { color: "#E11D48", label: "Rose" },
                  { color: "#059669", label: "Emerald" },
                ].map((c) => (
                  <button
                    key={c.color}
                    type="button"
                    onClick={() => setPenColor(c.color)}
                    style={{ backgroundColor: c.color }}
                    className={`w-4 h-4 rounded-full transition-transform cursor-pointer ${
                      penColor === c.color
                        ? "scale-125 ring-2 ring-indigo-500 ring-offset-1"
                        : "hover:scale-110"
                    }`}
                    title={c.label}
                  />
                ))}
              </div>
            )}

            {/* Stroke Width */}
            <div className="flex items-center gap-1 text-[11px] text-slate-500 font-mono">
              <button
                type="button"
                onClick={() => setPenWidth(2)}
                className={`px-1.5 py-0.5 rounded cursor-pointer ${penWidth === 2 ? "bg-slate-200 font-bold text-slate-900" : "hover:bg-slate-100"}`}
              >
                Thin
              </button>
              <button
                type="button"
                onClick={() => setPenWidth(3.5)}
                className={`px-1.5 py-0.5 rounded cursor-pointer ${penWidth === 3.5 ? "bg-slate-200 font-bold text-slate-900" : "hover:bg-slate-100"}`}
              >
                Med
              </button>
              <button
                type="button"
                onClick={() => setPenWidth(5)}
                className={`px-1.5 py-0.5 rounded cursor-pointer ${penWidth === 5 ? "bg-slate-200 font-bold text-slate-900" : "hover:bg-slate-100"}`}
              >
                Bold
              </button>
            </div>
          </div>

          {/* Interactive Canvas */}
          <div
            className="flex-1 w-full h-full relative cursor-crosshair touch-none select-none overflow-hidden"
            style={{
              backgroundImage: `radial-gradient(rgba(148, 163, 184, 0.25) 1px, transparent 1px)`,
              backgroundSize: "16px 16px",
            }}
          >
            <canvas
              ref={canvasRef}
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
              onTouchStart={startDrawing}
              onTouchMove={draw}
              onTouchEnd={stopDrawing}
              className="absolute inset-0 w-full h-full block"
            />
          </div>

          {/* Canvas Bottom Action Bar */}
          <div className="px-3 py-2 bg-slate-50 border-t border-slate-200/80 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleDownloadCanvas}
                disabled={!hasDrawn}
                className="px-2.5 py-1.5 bg-white hover:bg-slate-100 disabled:opacity-40 text-slate-700 border border-slate-200 rounded-xl text-xs font-semibold flex items-center gap-1 cursor-pointer transition-all"
                title="Download drawing as PNG"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Save</span>
              </button>

              {canvasEmptyWarning && (
                <span className="text-[11px] font-medium text-amber-600 flex items-center gap-1 bg-amber-50 px-2 py-1 rounded-lg border border-amber-200 animate-pulse">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>Pehle kuch draw karein!</span>
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={handleSendDrawing}
              className="px-3.5 py-1.5 bg-gradient-to-r from-indigo-600 to-[#796AEF] hover:from-indigo-700 hover:to-indigo-600 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm active:scale-95 transition-all cursor-pointer"
              title="Tara Ma'am ko dikhayein aur check karayein"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Tara Ma'am ko Check Karayein 🚀</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col min-h-0 p-3 bg-slate-50 space-y-2">
          {/* Quick Math Shortcuts */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 text-xs">
            <span className="text-[10px] font-mono text-slate-400 font-bold uppercase shrink-0">
              Quick:
            </span>
            {[
              "u = ",
              "v = ",
              "f = ",
              "1/f = 1/v - 1/u",
              "1/f = 1/v + 1/u",
              "m = -v/u",
              "v = u + at",
              "s = ut + ½at²",
              "V = IR",
              "P = VI",
            ].map((snippet) => (
              <button
                key={snippet}
                type="button"
                onClick={() => setNotesText((prev) => (prev ? `${prev}\n${snippet}` : snippet))}
                className="px-2 py-0.5 bg-white hover:bg-indigo-50 hover:text-indigo-700 border border-slate-200 rounded-lg text-[10.5px] font-mono shrink-0 cursor-pointer transition-colors"
              >
                {snippet}
              </button>
            ))}
          </div>

          <textarea
            value={notesText}
            onChange={(e) => setNotesText(e.target.value)}
            placeholder="Type your intermediate calculations or notes here...
Example:
Given:
u = -20 cm
f = +10 cm (Convex lens)

Formula:
1/v = 1/f + 1/u = 1/10 + (-1/20) = 1/20
v = +20 cm"
            className="flex-1 w-full p-3 bg-white border border-slate-200 rounded-2xl text-xs font-mono resize-none focus:outline-none focus:border-indigo-500 transition-all leading-relaxed shadow-2xs"
          />

          <div className="flex items-center justify-between gap-2 shrink-0 pt-1">
            <button
              type="button"
              onClick={() => setNotesText("")}
              className="px-2.5 py-1 text-slate-500 hover:text-rose-600 text-xs font-medium rounded-lg hover:bg-slate-100 flex items-center gap-1 cursor-pointer transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear Notes</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyNotes}
                disabled={!notesText.trim()}
                className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-700 rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer transition-all"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? "Copied!" : "Copy"}</span>
              </button>

              {onInsertToChat && (
                <button
                  type="button"
                  onClick={handleSendNotesToChat}
                  disabled={!notesText.trim()}
                  className="px-3.5 py-1.5 bg-[#796AEF] hover:bg-indigo-700 disabled:opacity-40 text-white rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer transition-all shadow-2xs active:scale-95"
                >
                  <span>Insert in Chat 🚀</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
