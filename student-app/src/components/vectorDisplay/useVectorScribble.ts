import React, { useState, useRef, useEffect, useCallback } from "react";

export function useVectorScribble(
  rawSvg: string,
  animationKey: number,
  isZoomModalOpen: boolean,
  isComplete: boolean = true
) {
  const [isScribbleActive, setIsScribbleActive] = useState(false);
  const [scribbleColor, setScribbleColor] = useState("#c4f500");
  const scribbleCanvasRef = useRef<HTMLCanvasElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const modalCanvasRef = useRef<HTMLDivElement>(null);
  const [canvasWidth, setCanvasWidth] = useState(400);
  const [canvasHeight, setCanvasHeight] = useState(250);
  const [isDrawing, setIsDrawing] = useState(false);

  // ResizeObserver to physically size canvas elements matching container
  useEffect(() => {
    const container = canvasRef.current;
    if (!container) return;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        setCanvasWidth(width);
        setCanvasHeight(height);
        
        const canvas = scribbleCanvasRef.current;
        if (canvas) {
          canvas.width = width;
          canvas.height = height;
        }
      }
    });

    observer.observe(container);
    return () => observer.disconnect();
  }, [canvasRef, isScribbleActive]);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = scribbleCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    try {
      canvas.setPointerCapture(e.pointerId);
    } catch (_) {}

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.strokeStyle = scribbleColor;
    ctx.lineWidth = 3.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    
    // Glowing handdrawn chalk properties
    ctx.shadowBlur = 4;
    ctx.shadowColor = scribbleColor;

    setIsDrawing(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = scribbleCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = scribbleCanvasRef.current;
    if (!canvas) return;
    try {
      canvas.releasePointerCapture(e.pointerId);
    } catch (_) {}
    setIsDrawing(false);
  };

  const clearScribbles = useCallback(() => {
    const canvas = scribbleCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }, []);


  return {
    canvasRef,
    modalCanvasRef,
    scribbleCanvasRef,
    canvasWidth,
    canvasHeight,
    isScribbleActive,
    setIsScribbleActive,
    scribbleColor,
    setScribbleColor,
    clearScribbles,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
  };
}
