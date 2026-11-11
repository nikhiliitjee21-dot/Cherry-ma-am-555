import React, { useState, useRef } from "react";
import { CropRect, AspectPreset } from "./types";

export function useImageCropRotate(
  imageSrc?: string,
  rawImageSrc?: string,
  onComplete?: (croppedDataUrl: string, croppedFile: File) => void,
  onCropComplete?: (croppedDataUrl: string, croppedFile: File) => void
) {
  const effectiveImageSrc = imageSrc || rawImageSrc || "";
  const handleComplete = onComplete || onCropComplete || (() => {});
  const [rotation, setRotation] = useState<number>(0); // 0, 90, 180, 270
  const [crop, setCrop] = useState<CropRect>({ x: 8, y: 20, width: 84, height: 45 });
  const [aspectPreset, setAspectPreset] = useState<AspectPreset>("free");
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const dragInfoRef = useRef<{
    handle: string;
    startX: number;
    startY: number;
    initialCrop: CropRect;
  } | null>(null);

  // Rotate functions
  const rotateRight = () => setRotation((prev) => (prev + 90) % 360);
  const rotateLeft = () => setRotation((prev) => (prev - 90 + 360) % 360);
  const resetAll = () => {
    setRotation(0);
    setCrop({ x: 5, y: 5, width: 90, height: 90 });
    setAspectPreset("free");
  };

  // Handle aspect ratio adjustments
  const applyAspectPreset = (preset: AspectPreset) => {
    setAspectPreset(preset);
    if (preset === "free") return;

    let targetRatio = 1;
    if (preset === "1:1") targetRatio = 1;
    if (preset === "4:3") targetRatio = 4 / 3;
    if (preset === "3:4") targetRatio = 3 / 4;
    if (preset === "A4") targetRatio = 1 / 1.414;

    // Adjust crop height/width to fit container aspect ratio
    let newW = 80;
    let newH = newW / targetRatio;
    if (newH > 80) {
      newH = 80;
      newW = newH * targetRatio;
    }

    setCrop({
      x: Math.max(0, (100 - newW) / 2),
      y: Math.max(0, (100 - newH) / 2),
      width: Math.min(100, newW),
      height: Math.min(100, newH),
    });
  };

  // Mouse / Touch Drag handlers for Cropping Box
  const handlePointerDown = (handle: string, e: React.PointerEvent) => {
    e.stopPropagation();
    e.preventDefault();
    dragInfoRef.current = {
      handle,
      startX: e.clientX,
      startY: e.clientY,
      initialCrop: { ...crop },
    };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragInfoRef.current || !containerRef.current) return;
    const { handle, startX, startY, initialCrop } = dragInfoRef.current;
    const rect = containerRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const deltaXPercent = ((e.clientX - startX) / rect.width) * 100;
    const deltaYPercent = ((e.clientY - startY) / rect.height) * 100;

    let newCrop = { ...initialCrop };

    if (handle === "move") {
      newCrop.x = Math.max(0, Math.min(100 - initialCrop.width, initialCrop.x + deltaXPercent));
      newCrop.y = Math.max(0, Math.min(100 - initialCrop.height, initialCrop.y + deltaYPercent));
    } else {
      if (handle.includes("e")) {
        newCrop.width = Math.max(10, Math.min(100 - initialCrop.x, initialCrop.width + deltaXPercent));
      }
      if (handle.includes("s")) {
        newCrop.height = Math.max(10, Math.min(100 - initialCrop.y, initialCrop.height + deltaYPercent));
      }
      if (handle.includes("w")) {
        const possibleWidth = initialCrop.width - deltaXPercent;
        if (possibleWidth >= 10 && initialCrop.x + deltaXPercent >= 0) {
          newCrop.x = initialCrop.x + deltaXPercent;
          newCrop.width = possibleWidth;
        }
      }
      if (handle.includes("n")) {
        const possibleHeight = initialCrop.height - deltaYPercent;
        if (possibleHeight >= 10 && initialCrop.y + deltaYPercent >= 0) {
          newCrop.y = initialCrop.y + deltaYPercent;
          newCrop.height = possibleHeight;
        }
      }
    }

    setCrop(newCrop);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragInfoRef.current) {
      try {
        (e.target as HTMLElement).releasePointerCapture(e.pointerId);
      } catch (err) {
        // Ignore pointer release errors
      }
      dragInfoRef.current = null;
    }
  };

  // Perform rotation & crop using Offscreen Canvas
  const processCropAndExport = async () => {
    setIsProcessing(true);

    try {
      const image = new window.Image();
      image.crossOrigin = "anonymous";
      image.src = effectiveImageSrc;

      await new Promise((resolve, reject) => {
        image.onload = resolve;
        image.onerror = reject;
      });

      // 1. Create canvas for original image + rotation
      const rotCanvas = document.createElement("canvas");
      const rotCtx = rotCanvas.getContext("2d");
      if (!rotCtx) throw new Error("Could not create canvas context");

      const isLandscapeRotated = rotation === 90 || rotation === 270;
      rotCanvas.width = isLandscapeRotated ? image.naturalHeight : image.naturalWidth;
      rotCanvas.height = isLandscapeRotated ? image.naturalWidth : image.naturalHeight;

      rotCtx.save();
      rotCtx.translate(rotCanvas.width / 2, rotCanvas.height / 2);
      rotCtx.rotate((rotation * Math.PI) / 180);
      rotCtx.drawImage(
        image,
        -image.naturalWidth / 2,
        -image.naturalHeight / 2
      );
      rotCtx.restore();

      // 2. Crop from rotated canvas
      const cropX = (crop.x / 100) * rotCanvas.width;
      const cropY = (crop.y / 100) * rotCanvas.height;
      const cropW = (crop.width / 100) * rotCanvas.width;
      const cropH = (crop.height / 100) * rotCanvas.height;

      const finalCanvas = document.createElement("canvas");
      finalCanvas.width = Math.max(1, Math.round(cropW));
      finalCanvas.height = Math.max(1, Math.round(cropH));

      const finalCtx = finalCanvas.getContext("2d");
      if (!finalCtx) throw new Error("Could not create final context");

      finalCtx.drawImage(
        rotCanvas,
        cropX,
        cropY,
        cropW,
        cropH,
        0,
        0,
        finalCanvas.width,
        finalCanvas.height
      );

      const croppedDataUrl = finalCanvas.toDataURL("image/jpeg", 0.92);

      // Convert to File safely without fetch to ensure iframe sandbox compatibility
      let blob: Blob;
      try {
        const parts = croppedDataUrl.split(";base64,");
        const contentType = parts[0].split(":")[1] || "image/jpeg";
        const raw = window.atob(parts[1]);
        const uInt8Array = new Uint8Array(raw.length);
        for (let i = 0; i < raw.length; ++i) {
          uInt8Array[i] = raw.charCodeAt(i);
        }
        blob = new Blob([uInt8Array], { type: contentType });
      } catch (blobErr) {
        blob = await (await fetch(croppedDataUrl)).blob();
      }
      const croppedFile = new File([blob], `homework_photo_${Date.now()}.jpg`, {
        type: "image/jpeg",
      });

      handleComplete(croppedDataUrl, croppedFile);
    } catch (err) {
      console.error("Crop/rotate error:", err);
    } finally {
      setIsProcessing(false);
    }
  };

  return {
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
  };
}
