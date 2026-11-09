import React from "react";
import { ImageCropRotateModalProps } from "./imageCrop/types";
import { useImageCropRotate } from "./imageCrop/useImageCropRotate";
import { ImageCropHeader } from "./imageCrop/ImageCropHeader";
import { ImageCropCanvas } from "./imageCrop/ImageCropCanvas";
import { ImageCropControls } from "./imageCrop/ImageCropControls";

export const ImageCropRotateModal: React.FC<ImageCropRotateModalProps> = ({
  imageSrc,
  rawImageSrc,
  onComplete,
  onCropComplete,
  onCancel,
}) => {
  const {
    effectiveImageSrc,
    rotation,
    crop,
    aspectPreset,
    isProcessing,
    containerRef,
    imgRef,
    rotateRight,
    rotateLeft,
    resetAll,
    applyAspectPreset,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    processCropAndExport,
  } = useImageCropRotate(imageSrc, rawImageSrc, onComplete, onCropComplete);

  return (
    <div className="fixed inset-0 z-[10000] bg-slate-950/90 backdrop-blur-md flex flex-col justify-between p-2 sm:p-4 animate-in fade-in duration-200">
      {/* Top Header Bar */}
      <ImageCropHeader onCancel={onCancel} />

      {/* Main Image Cropping Canvas Container */}
      <ImageCropCanvas
        containerRef={containerRef}
        imgRef={imgRef}
        effectiveImageSrc={effectiveImageSrc}
        rotation={rotation}
        crop={crop}
        handlePointerDown={handlePointerDown}
        handlePointerMove={handlePointerMove}
        handlePointerUp={handlePointerUp}
      />

      {/* Control Tools Bar */}
      <ImageCropControls
        aspectPreset={aspectPreset}
        applyAspectPreset={applyAspectPreset}
        rotateLeft={rotateLeft}
        rotateRight={rotateRight}
        resetAll={resetAll}
        onCancel={onCancel}
        processCropAndExport={processCropAndExport}
        isProcessing={isProcessing}
      />
    </div>
  );
};

export default ImageCropRotateModal;
