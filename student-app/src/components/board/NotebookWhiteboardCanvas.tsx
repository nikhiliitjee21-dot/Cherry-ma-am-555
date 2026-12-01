import React, { useRef, useEffect, useState, useCallback, useMemo } from 'react';
import { UkelBoardItem, UkelBoardLayoutMetrics } from '../../types/ukelBoard';
import { getBoardLayoutMetrics, NOTEBOOK_COLORS } from '../../constants/ukelBoardTheme';

export interface NotebookWhiteboardCanvasProps {
  items?: UkelBoardItem[];
  scrollY?: number;
  onScrollChange?: (scrollY: number) => void;
  scale?: number;
  onScaleChange?: (scale: number) => void;
  className?: string;
  showMarginLine?: boolean;
  onUserInteraction?: () => void;
  activeCursor?: { x: number; y: number; visible: boolean } | null;
}

/**
 * Hi-DPI Responsive Lined Notebook Canvas Whiteboard Surface
 * Replicates exact Ukel Ruled Notebook Paper (#fdfbf6, 30px/42px grid, #D8D8D8)
 */
export const NotebookWhiteboardCanvas: React.FC<NotebookWhiteboardCanvasProps> = ({
  items = [],
  scrollY: controlledScrollY,
  onScrollChange,
  scale = 1,
  onScaleChange,
  className = '',
  showMarginLine = true,
  onUserInteraction,
  activeCursor,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Dimensions
  const [dimensions, setDimensions] = useState<{ width: number; height: number }>({
    width: 0,
    height: 0,
  });

  // Internal scroll state if uncontrolled
  const [internalScrollY, setInternalScrollY] = useState(0);
  const currentScrollY = controlledScrollY !== undefined ? controlledScrollY : internalScrollY;

  const updateScrollY = useCallback(
    (newY: number) => {
      const clampedY = Math.max(0, newY);
      if (onScrollChange) {
        onScrollChange(clampedY);
      } else {
        setInternalScrollY(clampedY);
      }
      onUserInteraction?.();
    },
    [onScrollChange, onUserInteraction]
  );

  // Touch & Drag state
  const touchStartY = useRef<number>(0);
  const scrollStartY = useRef<number>(0);
  const isDragging = useRef<boolean>(false);
  const pinchStartDist = useRef<number | null>(null);
  const initialScale = useRef<number>(scale);

  // Layout Metrics based on container width
  const layoutMetrics: UkelBoardLayoutMetrics = useMemo(() => {
    return getBoardLayoutMetrics(dimensions.width || 360);
  }, [dimensions.width]);

  // Track container size with ResizeObserver
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setDimensions({ width: Math.round(rect.width), height: Math.round(rect.height) });
      }
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(container);

    return () => observer.disconnect();
  }, []);

  // Main Canvas Render Loop
  const renderCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || dimensions.width === 0 || dimensions.height === 0) return;

    const dpr = window.devicePixelRatio || 1;
    const targetW = Math.round(dimensions.width * dpr);
    const targetH = Math.round(dimensions.height * dpr);

    // Only reallocate the canvas backing buffer if physical dimensions or DPR actually changed!
    // Reallocating canvas.width/height resets the GPU texture buffer, which causes micro-flickers if done on every stroke!
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
      canvas.style.width = `${dimensions.width}px`;
      canvas.style.height = `${dimensions.height}px`;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Reset and apply DPR + scale transform
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // 1. Paper Background (#fdfbf6)
    ctx.fillStyle = layoutMetrics.paperBackgroundColor;
    ctx.fillRect(0, 0, dimensions.width, dimensions.height);

    const gridSize = layoutMetrics.gridSize;
    const effectiveScrollY = currentScrollY;

    // 2. Ruled Horizontal Lines (#D8D8D8) - Single-Pass Batched Rendering with Overscan
    const overscan = gridSize;
    const startLine = Math.floor((effectiveScrollY - overscan) / gridSize) * gridSize;
    const endLine = Math.ceil((effectiveScrollY + dimensions.height / scale + overscan) / gridSize) * gridSize;

    ctx.strokeStyle = layoutMetrics.gridLineColor;
    ctx.lineWidth = layoutMetrics.gridLineWidth;

    ctx.beginPath();
    for (let lineY = startLine; lineY <= endLine; lineY += gridSize) {
      // Sub-pixel continuous coordinates in exact lockstep with itemY translation
      const py = (lineY - effectiveScrollY) * scale;
      ctx.moveTo(0, py);
      ctx.lineTo(dimensions.width, py);
    }
    ctx.stroke();

    // 3. Optional Notebook Left Margin Line (Red tinted subtle vertical line)
    if (showMarginLine) {
      const marginX = Math.max(28, layoutMetrics.contentX - 12);
      ctx.strokeStyle = NOTEBOOK_COLORS.marginRedLine;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(marginX + 0.5, 0);
      ctx.lineTo(marginX + 0.5, dimensions.height);
      ctx.stroke();
    }

    // 4. Render Board Items (text, diagrams, placeholders)
    if (items && items.length > 0) {
      for (const item of items) {
        const itemY = (item.y - effectiveScrollY) * scale;

        // Viewport culling (only render visible items)
        if (itemY + item.height * scale < -50 || itemY > dimensions.height + 50) {
          continue;
        }

        ctx.save();
        ctx.translate(0, itemY);
        ctx.scale(scale, scale);

        if (item.type === 'text') {
          const textItem = item;
          const fontSize = textItem.style.fontSize * layoutMetrics.textScale;
          ctx.font = `${textItem.style.fontWeight || 400} ${fontSize}px ${textItem.style.fontFamily}`;
          ctx.textBaseline = 'top';

          const lineHeight = fontSize * (textItem.style.lineHeight || 1.4);
          const x = layoutMetrics.contentX;

          // Special Formula Card Presentation (Phase 2)
          if (textItem.styleKey === 'formula_box' && textItem.renderedLines.length > 0) {
            const padX = 14;
            const padY = 6;
            let maxLineW = 0;
            for (const l of textItem.renderedLines) {
              const w = ctx.measureText(l).width;
              if (w > maxLineW) maxLineW = w;
            }
            const boxWidth = Math.min(
              layoutMetrics.contentMaxWidth,
              Math.max(120, maxLineW + padX * 2)
            );
            const boxHeight = textItem.renderedLines.length * lineHeight + padY * 2;

            ctx.save();
            ctx.fillStyle = NOTEBOOK_COLORS.formulaBoxBg;
            ctx.strokeStyle = NOTEBOOK_COLORS.formulaBoxBorder;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.roundRect(x - padX, -padY, boxWidth, boxHeight, 8);
            ctx.fill();
            ctx.stroke();
            ctx.restore();
          }

          ctx.fillStyle = textItem.style.color || layoutMetrics.paperBackgroundColor;
          textItem.renderedLines.forEach((line, idx) => {
            ctx.fillText(line, x, idx * lineHeight);
          });
        } else if (item.type === 'image' && item.loaded && item.imgElement) {
          const imgItem = item;
          const x = layoutMetrics.contentX;

          const isFramed = Boolean(
            imgItem.frame &&
            imgItem.frameBackground &&
            imgItem.frameBackground !== 'transparent' &&
            imgItem.frameBorder &&
            imgItem.frameBorder !== 'transparent'
          );

          if (isFramed) {
            // Draw clean rounded card frame behind image with subtle drop shadow
            const pad = imgItem.framePadding ?? 8;
            const r = NOTEBOOK_COLORS.frameRadius || 8;
            const captionPad = imgItem.caption ? 20 : 0;
            const fw = imgItem.width + pad * 2;
            const fh = imgItem.height + pad * 2 + captionPad;

            ctx.save();
            ctx.shadowColor = 'rgba(15, 23, 42, 0.07)';
            ctx.shadowBlur = 10;
            ctx.shadowOffsetY = 3;
            ctx.fillStyle = imgItem.frameBackground || NOTEBOOK_COLORS.frameBackground;
            ctx.strokeStyle = imgItem.frameBorder || NOTEBOOK_COLORS.frameBorder;
            ctx.lineWidth = 1;

            ctx.beginPath();
            ctx.roundRect(x - pad, -pad, fw, fh, r);
            ctx.fill();
            ctx.stroke();
            ctx.restore();
          }

          ctx.drawImage(imgItem.imgElement, x, 0, imgItem.width, imgItem.height);

          if (imgItem.caption) {
            const captionFontSize = Math.round(14 * layoutMetrics.textScale);
            ctx.font = `600 ${captionFontSize}px 'Kalam', cursive`;
            ctx.fillStyle = NOTEBOOK_COLORS.inkNavy || '#1e3a8a';
            ctx.fillText(imgItem.caption, x, imgItem.height + 12);
          }
        } else if (item.type === 'loading') {
          const x = layoutMetrics.contentX;
          const w = Math.min(layoutMetrics.contentMaxWidth, dimensions.width - x - 20);
          const h = item.height || 80;

          // Placeholder skeleton card
          ctx.fillStyle = 'rgba(241, 245, 249, 0.85)';
          ctx.strokeStyle = '#cbd5e1';
          ctx.lineWidth = 1;
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.roundRect(x, 0, w, h, 8);
          ctx.fill();
          ctx.stroke();
          ctx.setLineDash([]);

          // Message
          ctx.font = `600 14px 'Kalam', cursive`;
          ctx.fillStyle = '#475569';
          ctx.fillText(`⏳ ${item.message || 'Generating visual note...'}`, x + 16, h / 2 - 8);
        }

        ctx.restore();
      }
    }

    // 5. Active Writing Pen Tip Cursor
    if (activeCursor && activeCursor.visible) {
      const cursorY = (activeCursor.y - effectiveScrollY) * scale;
      if (cursorY >= -10 && cursorY <= dimensions.height + 10) {
        ctx.save();
        ctx.fillStyle = NOTEBOOK_COLORS.writingCursor;
        ctx.beginPath();
        ctx.arc(activeCursor.x * scale, cursorY, 3.5, 0, Math.PI * 2);
        ctx.fill();
        // Subtle outer glow
        ctx.fillStyle = 'rgba(225, 29, 72, 0.25)';
        ctx.beginPath();
        ctx.arc(activeCursor.x * scale, cursorY, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
  }, [dimensions, currentScrollY, scale, layoutMetrics, showMarginLine, items, activeCursor]);

  const renderScheduledRef = useRef<number | null>(null);
  const renderCanvasRef = useRef(renderCanvas);
  renderCanvasRef.current = renderCanvas;

  // Stable Render Scheduler: Coalesces rapid keystroke/scroll updates into smooth 60fps/120fps frames
  useEffect(() => {
    if (renderScheduledRef.current === null) {
      renderScheduledRef.current = requestAnimationFrame(() => {
        renderScheduledRef.current = null;
        renderCanvasRef.current();
      });
    }
  }, [renderCanvas]);

  // Clean up on unmount
  useEffect(() => {
    return () => {
      if (renderScheduledRef.current !== null) {
        cancelAnimationFrame(renderScheduledRef.current);
        renderScheduledRef.current = null;
      }
    };
  }, []);

  // Touch Gesture Listeners (Drag-to-pan & Pinch-to-zoom)
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    onUserInteraction?.();
    if (e.touches.length === 1) {
      isDragging.current = true;
      touchStartY.current = e.touches[0].clientY;
      scrollStartY.current = currentScrollY;
    } else if (e.touches.length === 2 && onScaleChange) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      pinchStartDist.current = Math.hypot(dx, dy);
      initialScale.current = scale;
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 1 && isDragging.current) {
      const deltaY = touchStartY.current - e.touches[0].clientY;
      updateScrollY(scrollStartY.current + deltaY);
    } else if (e.touches.length === 2 && pinchStartDist.current && onScaleChange) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.hypot(dx, dy);
      const ratio = dist / pinchStartDist.current;
      const nextScale = Math.min(2.0, Math.max(0.75, initialScale.current * ratio));
      onScaleChange(nextScale);
      onUserInteraction?.();
    }
  };

  const handleTouchEnd = () => {
    isDragging.current = false;
    pinchStartDist.current = null;
  };

  // Mouse Drag Listeners (for Desktop / Pointer users)
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    onUserInteraction?.();
    isDragging.current = true;
    touchStartY.current = e.clientY;
    scrollStartY.current = currentScrollY;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;
    const deltaY = touchStartY.current - e.clientY;
    updateScrollY(scrollStartY.current + deltaY);
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  // Wheel listener
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    updateScrollY(currentScrollY + e.deltaY);
  };

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full overflow-hidden select-none touch-none ${className}`}
      style={{
        backgroundColor: NOTEBOOK_COLORS.paperBackground,
        cursor: isDragging.current ? 'grabbing' : 'grab',
      }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onWheel={handleWheel}
      role="region"
      aria-label="Interactive Lined Notebook Whiteboard"
    >
      <canvas
        ref={canvasRef}
        className="block absolute inset-0 pointer-events-none"
      />
    </div>
  );
};
