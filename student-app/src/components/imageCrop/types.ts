export interface CropRect {
  x: number;      // percentage (0 - 100)
  y: number;      // percentage (0 - 100)
  width: number;  // percentage (0 - 100)
  height: number; // percentage (0 - 100)
}

export type AspectPreset = "free" | "1:1" | "4:3" | "3:4" | "A4";

export interface ImageCropRotateModalProps {
  imageSrc?: string;
  rawImageSrc?: string;
  onComplete?: (croppedDataUrl: string, croppedFile: File) => void;
  onCropComplete?: (croppedDataUrl: string, croppedFile: File) => void;
  onCancel: () => void;
  addToast?: any;
}
