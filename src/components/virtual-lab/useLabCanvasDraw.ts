import React, { useEffect } from "react";
import { LabExperiment, AISimulationSpec } from "./labTypes";
import { OpticsInteractiveState } from "./renderOptics";
import { renderCustomAISimulation } from "./renderCustomSimulation";
import { dispatchSimulationDrawing } from "./simulations/simulationCanvasDispatcher";
import { prepareRetinaCanvas } from "./canvasRetinaHelper";

interface UseLabCanvasDrawOptions {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  activeExp: LabExperiment;
  activeAISim: AISimulationSpec | null;
  params: Record<string, number>;
  simTime: number;
  isAISimMode: boolean;
  zoomLevel: number;
  isZenMode: boolean;
  showGrid: boolean;
  opticsStateRef: React.MutableRefObject<OpticsInteractiveState>;
}

export function useLabCanvasDraw({
  canvasRef,
  activeExp,
  activeAISim,
  params,
  simTime,
  isAISimMode,
  zoomLevel,
  isZenMode,
  showGrid,
  opticsStateRef,
}: UseLabCanvasDrawOptions) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const parent = canvas.parentElement;
    const logicalWidth = parent?.clientWidth || 400;
    const logicalHeight = parent?.clientHeight || (isZenMode ? 450 : 280);

    const retina = prepareRetinaCanvas(canvas, logicalWidth, logicalHeight);
    if (!retina) return;
    const { ctx, dpr } = retina;

    ctx.save();
    // Fill full high-DPI buffer with deep space canvas neutral
    ctx.fillStyle = "#020617";
    ctx.fillRect(0, 0, logicalWidth * dpr, logicalHeight * dpr);

    // Apply Retina Scale factor so all drawing units match logical coordinates
    ctx.scale(dpr, dpr);

    // Interactive zoom centered around viewport
    if (zoomLevel !== 100) {
      ctx.translate(logicalWidth / 2, logicalHeight / 2);
      ctx.scale(zoomLevel / 100, zoomLevel / 100);
      ctx.translate(-logicalWidth / 2, -logicalHeight / 2);
    }

    // Modern Subtle Adaptive Grid (when showGrid is enabled)
    if (showGrid) {
      ctx.strokeStyle = "rgba(51, 65, 85, 0.35)";
      ctx.lineWidth = 0.8;
      for (let x = 0; x < logicalWidth; x += 24) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, logicalHeight);
        ctx.stroke();
      }
      for (let y = 0; y < logicalHeight; y += 24) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(logicalWidth, y);
        ctx.stroke();
      }
    }

    // Dispatch active simulation renderer with razor sharpness
    if (isAISimMode) {
      if (activeAISim) {
        renderCustomAISimulation(ctx, logicalWidth, logicalHeight, activeAISim, params, simTime);
      }
    } else if (activeExp?.isCustomAISim && activeExp?.aiSimSpec) {
      renderCustomAISimulation(ctx, logicalWidth, logicalHeight, activeExp.aiSimSpec, params, simTime);
    } else {
      dispatchSimulationDrawing(
        ctx,
        logicalWidth,
        logicalHeight,
        activeExp?.id || "",
        params,
        simTime,
        opticsStateRef.current
      );
    }

    ctx.restore();
  }, [
    canvasRef,
    activeExp,
    activeAISim,
    params,
    simTime,
    isAISimMode,
    zoomLevel,
    isZenMode,
    showGrid,
    opticsStateRef,
  ]);
}
