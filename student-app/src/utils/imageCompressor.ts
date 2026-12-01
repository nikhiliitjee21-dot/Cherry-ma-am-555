/**
 * imageCompressor.ts
 * Client-side high-fidelity image compressor for document/textbook photos.
 * Downscales multi-megapixel camera shots to optimal OCR resolution (~1600px, ~200KB)
 * to avoid payload size limits and network latency.
 */

export function compressImageIfNeeded(
  file: File,
  maxDimension: number = 1800,
  quality: number = 0.85
): Promise<string> {
  return new Promise((resolve) => {
    const isImage =
      (Boolean(file.type) && file.type.startsWith("image/")) ||
      /\.(jpe?g|png|webp|gif|bmp|heic|tiff|svg)$/i.test(file.name);

    // If not an image or very small (< 200KB), read directly as Data URL
    if (!isImage || file.size < 200 * 1024) {
      const reader = new FileReader();
      reader.onload = (e) => resolve((e.target?.result as string) || "");
      reader.onerror = () => resolve("");
      reader.readAsDataURL(file);
      return;
    }

    const url = URL.createObjectURL(file);
    const img = new Image();

    img.onload = () => {
      URL.revokeObjectURL(url);
      try {
        let width = img.width;
        let height = img.height;
        const targetDim = Math.min(maxDimension, 2048);

        if (width > targetDim || height > targetDim) {
          if (width > height) {
            height = Math.round((height * targetDim) / width);
            width = targetDim;
          } else {
            width = Math.round((width * targetDim) / height);
            height = targetDim;
          }
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");

        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const compressed = canvas.toDataURL("image/jpeg", quality);
          resolve(compressed);
          return;
        }
      } catch (err) {
        console.warn("[imageCompressor] Canvas compression failed, falling back to raw data:", err);
      }

      // Fallback
      const reader = new FileReader();
      reader.onload = (e) => resolve((e.target?.result as string) || "");
      reader.readAsDataURL(file);
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      const reader = new FileReader();
      reader.onload = (e) => resolve((e.target?.result as string) || "");
      reader.readAsDataURL(file);
    };

    img.src = url;
  });
}

export const compressImageIfPossible = compressImageIfNeeded;
