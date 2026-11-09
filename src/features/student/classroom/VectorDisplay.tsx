import React, { useState } from "react";
import { VectorDisplayProps, RenderMode } from "../../../components/vectorDisplay/types";
import { processSvgString } from "../../../components/vectorDisplay/svgProcessor";
import { useVectorScribble } from "../../../components/vectorDisplay/useVectorScribble";
import { useVectorStrokeAnimation } from "../../../components/vectorDisplay/useVectorStrokeAnimation";
import { VectorDisplayHeader } from "../../../components/vectorDisplay/VectorDisplayHeader";
import { VectorCanvasContainer } from "../../../components/vectorDisplay/VectorCanvasContainer";
import { VectorZoomModal } from "../../../components/vectorDisplay/VectorZoomModal";

export const VectorDisplay: React.FC<VectorDisplayProps> = ({
  rawSvg,
  index,
  isComplete = true,
  isLightBg = false,
}) => {
  const [renderMode, setRenderMode] = useState<RenderMode>("rough");
  const [glowIntensity] = useState<number>(1);
  const [chalkTurbulence] = useState<number>(0.5);
  const [isZoomModalOpen, setIsZoomModalOpen] = useState(false);
  const [animationKey, setAnimationKey] = useState(0);
  const [localZoom, setLocalZoom] = useState(1);

  const {
    canvasRef,
    modalCanvasRef,
    scribbleCanvasRef,
    isScribbleActive,
    setIsScribbleActive,
    scribbleColor,
    setScribbleColor,
    clearScribbles,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
  } = useVectorScribble(rawSvg, animationKey, isZoomModalOpen, isComplete);

  const { isDrawingAnimation, completeDrawingNow } = useVectorStrokeAnimation({
    containerRef: canvasRef,
    animationKey,
    rawSvg,
    isComplete,
  });

  const processedSvgString = processSvgString(rawSvg, glowIntensity);

  if (!processedSvgString || !processedSvgString.includes("<svg")) {
    return null;
  }

  const handleDownload = () => {
    try {
      const blob = new Blob([processedSvgString], { type: "image/svg+xml" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `cherry-chalkboard-diagram-${index}.svg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (e) {
      console.error("Failed downloading SVG vector asset:", e);
    }
  };

  const triggerAnimationReset = () => {
    setAnimationKey((prev) => prev + 1);
  };

  return (
    <div 
      key={animationKey}
      className="my-2.5 sm:my-3 py-1 flex flex-col items-center justify-center relative max-w-full select-none w-full"
      id={`interactive-drawing-${index}`}
      data-html2canvas-ignore="true"
    >
      {/* Title Board Header */}
      <VectorDisplayHeader
        isLightBg={isLightBg}
        index={index}
        onResetAnimation={triggerAnimationReset}
        onDownload={handleDownload}
        onOpenZoomModal={() => setIsZoomModalOpen(true)}
      />

      {/* Canvas Container with chalk brush filter & interactive scribble stage */}
      <VectorCanvasContainer
        index={index}
        canvasRef={canvasRef}
        scribbleCanvasRef={scribbleCanvasRef}
        isComplete={isComplete}
        isDrawingAnimation={isDrawingAnimation}
        onCompleteNow={completeDrawingNow}
        renderMode={renderMode}
        chalkTurbulence={chalkTurbulence}
        processedSvgString={processedSvgString}
        isScribbleActive={isScribbleActive}
        scribbleColor={scribbleColor}
        onSetScribbleColor={setScribbleColor}
        onClearScribbles={clearScribbles}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        isLightBg={isLightBg}
      />

      {/* Full-Screen Zoom Modal */}
      <VectorZoomModal
        isOpen={isZoomModalOpen}
        onClose={() => setIsZoomModalOpen(false)}
        index={index}
        isComplete={isComplete}
        localZoom={localZoom}
        onZoomIn={() => setLocalZoom(prev => Math.min(3, prev + 0.25))}
        onZoomOut={() => setLocalZoom(prev => Math.max(0.5, prev - 0.25))}
        modalCanvasRef={modalCanvasRef}
        renderMode={renderMode}
        processedSvgString={processedSvgString}
      />
    </div>
  );
};

export default VectorDisplay;
