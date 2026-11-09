import React, { useRef, useState, useMemo } from "react";
import { LabExperiment, AISimulationSpec } from "./labTypes";
import { LabCanvasTopHUD } from "./LabCanvasTopHUD";
import { LabCanvasBottomGauges, LiveGaugeItem } from "./LabCanvasBottomGauges";
import { OpticsInteractiveState } from "./renderOptics";
import { getSimulationGauges } from "./simulations/simulationGaugeDispatcher";
import { LabGeneratingOverlay } from "./LabGeneratingOverlay";
import { LabZenOverlay } from "./LabZenOverlay";
import { useLabCanvasDraw } from "./useLabCanvasDraw";
import { LabCanvasTouchHint } from "./LabCanvasTouchHint";
import { evaluateSimOutput } from "./simulations/evaluateSimOutput";

interface LabCanvasStageProps {
  activeExp: LabExperiment;
  activeAISim: AISimulationSpec | null;
  params: Record<string, number>;
  onParamChange: (key: string, val: number) => void;
  isLive: boolean;
  onToggleLive: () => void;
  onStepForward: () => void;
  onReset: () => void;
  onLogReading: () => void;
  logCount?: number;
  onScrollToSliders: () => void;
  simTime: number;
  isAISimMode?: boolean;
  onSelectInspiration?: (topic: string) => void;
  isGeneratingSim?: boolean;
  generatingTopic?: string;
  onOpenCinema?: () => void;
}

export const LabCanvasStage: React.FC<LabCanvasStageProps> = ({
  activeExp,
  activeAISim,
  params,
  onParamChange,
  isLive,
  onToggleLive,
  onStepForward,
  onReset,
  onLogReading,
  logCount = 0,
  onScrollToSliders,
  simTime,
  isAISimMode = false,
  onSelectInspiration,
  isGeneratingSim = false,
  generatingTopic = "",
  onOpenCinema,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isZenMode, setIsZenMode] = useState(false);
  const [showGrid, setShowGrid] = useState(true);
  const [zoomLevel, setZoomLevel] = useState(100);
  const [isPanning, setIsPanning] = useState(false);
  const isMouseDownRef = useRef(false);

  const opticsStateRef = useRef<OpticsInteractiveState>({
    isDraggingObject: false,
    objX: 0,
    objY: 0,
    hoveringObject: false,
  });

  const liveGauges: LiveGaugeItem[] = useMemo(() => {
    const effectiveSim = isAISimMode ? activeAISim : (activeExp?.isCustomAISim ? activeExp.aiSimSpec : null);
    if (effectiveSim) {
      if (effectiveSim.simulationType === "pulley_system" || effectiveSim.title?.toLowerCase().includes("pulley")) {
        const n = Math.max(1, Math.round(params.numPulleys ?? 4));
        const l = (params.loadMass ?? 50) * 9.8;
        const e = l / n;
        return [
          { label: "VR", value: `${n}`, color: "cyan" as const },
          { label: "MA", value: `${(n * 0.95).toFixed(1)}×`, color: "amber" as const },
          { label: "Effort", value: `${e.toFixed(0)} N`, color: "emerald" as const },
        ];
      }
      if (effectiveSim.simulationType === "newtons_laws_motion") {
        const f = params.appliedForce ?? 50;
        const m = Math.max(1, params.cartMass ?? 5);
        const mu = params.frictionCoeff ?? 0.1;
        const netF = Math.max(0, f - mu * m * 9.8);
        const a = netF / m;
        return [
          { label: "a", value: `${a.toFixed(2)} m/s²`, color: "cyan" as const },
          { label: "F_net", value: `${netF.toFixed(1)} N`, color: "amber" as const },
          { label: "m", value: `${m} kg`, color: "emerald" as const },
        ];
      }
      if (effectiveSim.liveOutputs && effectiveSim.liveOutputs.length > 0) {
        return effectiveSim.liveOutputs.slice(0, 2).map((lo, idx) => {
          const symbolMatch = lo.label.match(/\(([^)]+)\)/);
          const label = symbolMatch
            ? symbolMatch[1]
            : lo.label.length > 12
            ? lo.label.slice(0, 10) + ".."
            : lo.label;
          return {
            label: label || `M${idx + 1}`,
            value: evaluateSimOutput(lo, params, simTime),
            color: (idx === 0 ? "cyan" : "amber") as "cyan" | "amber",
          };
        });
      }
    }
    return getSimulationGauges(activeExp?.id || "", params, isLive);
  }, [activeExp, activeAISim, params, isLive, isAISimMode, simTime]);

  useLabCanvasDraw({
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
  });

  // Touch and Mouse interactive drag for optics arrow
  const handleDragPosition = (clientX: number) => {
    if (activeExp?.id !== "optics-lens") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const relX = clientX - rect.left;
    const cx = rect.width / 2;
    if (relX < cx - 15) {
      const scale = Math.min(1, (rect.width * 0.44) / 180);
      const newU = Math.max(40, Math.min(260, Math.round((cx - relX) / scale)));
      onParamChange("objectDistance", newU);
    }
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!isFullscreen) {
      containerRef.current.requestFullscreen?.();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.();
      setIsFullscreen(false);
    }
  };

  return (
    <div
      ref={containerRef}
      className={`w-full select-none ${
        isZenMode
          ? "fixed inset-0 z-[250] bg-[#020617] rounded-none border-none flex flex-col justify-between"
          : isFullscreen
          ? "fixed inset-0 z-[200] rounded-none border-none flex flex-col bg-[#020617]"
          : "shrink-0 min-h-[330px] bg-[#020617] border border-slate-800 rounded-2xl sm:rounded-3xl shadow-md overflow-hidden flex flex-col relative"
      }`}
    >
      {isZenMode ? (
        <LabZenOverlay
          activeExp={activeExp}
          activeAISim={activeAISim}
          isAISimMode={isAISimMode}
          isLive={isLive}
          onToggleLive={onToggleLive}
          onStepForward={onStepForward}
          showGrid={showGrid}
          onToggleGrid={() => setShowGrid((g) => !g)}
          zoomLevel={zoomLevel}
          onZoomIn={() => setZoomLevel((z) => Math.min(160, z + 15))}
          onZoomOut={() => setZoomLevel((z) => Math.max(70, z - 15))}
          onResetZoom={() => setZoomLevel(100)}
          onExitZen={() => setIsZenMode(false)}
          params={params}
          onParamChange={onParamChange}
          onResetParams={onReset}
          liveGauges={liveGauges}
        />
      ) : (
        <LabCanvasTopHUD
          activeExp={activeExp}
          activeAISim={activeAISim}
          isAISimMode={isAISimMode}
          generatingTopic={generatingTopic}
          isLive={isLive}
          onToggleLive={onToggleLive}
          onStepForward={onStepForward}
          onReset={() => {
            setZoomLevel(100);
            onReset();
          }}
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
          onOpenCinema={onOpenCinema}
          isZenMode={isZenMode}
          onToggleZenMode={() => setIsZenMode(true)}
          onLogReading={onLogReading}
          logCount={logCount}
        />
      )}

      <div
        className={`relative w-full flex items-center justify-center overflow-hidden ${
          isZenMode ? "flex-1 h-full min-h-0" : "h-[275px] sm:h-[300px] min-h-[275px] shrink-0 bg-[#020617]"
        }`}
      >
        {/* Interactive Gesture Hint Pill */}
        {!isGeneratingSim && (!isAISimMode || Boolean(activeAISim)) && (
          <LabCanvasTouchHint activeExpId={activeExp?.id} isAISimMode={isAISimMode} />
        )}

        {isGeneratingSim || (isAISimMode && !activeAISim) ? (
          <LabGeneratingOverlay
            isGeneratingSim={isGeneratingSim}
            isAISimMode={isAISimMode}
            hasActiveSim={Boolean(activeAISim)}
            generatingTopic={generatingTopic}
            onSelectInspiration={onSelectInspiration}
          />
        ) : (
          <canvas
            ref={canvasRef}
            onTouchMove={(e) => handleDragPosition(e.touches[0].clientX)}
            onMouseDown={(e) => {
              isMouseDownRef.current = true;
              handleDragPosition(e.clientX);
            }}
            onMouseMove={(e) => {
              if (isMouseDownRef.current) handleDragPosition(e.clientX);
            }}
            onMouseUp={() => { isMouseDownRef.current = false; }}
            onMouseLeave={() => { isMouseDownRef.current = false; }}
            onDoubleClick={() => setZoomLevel(100)}
            className={`w-full h-full block ${isPanning ? "cursor-grab" : "cursor-ew-resize"} touch-none`}
          />
        )}
      </div>

      {!isZenMode && (
        <LabCanvasBottomGauges
          liveGauges={liveGauges}
          zoomLevel={zoomLevel}
          onZoomIn={() => setZoomLevel((z) => Math.min(160, z + 15))}
          onZoomOut={() => setZoomLevel((z) => Math.max(70, z - 15))}
          onResetZoom={() => setZoomLevel(100)}
          isPanning={isPanning}
          onTogglePan={() => setIsPanning((p) => !p)}
          onScrollToSliders={onScrollToSliders}
        />
      )}
    </div>
  );
};

export default LabCanvasStage;
