import React, { useState, useRef, useCallback, MutableRefObject } from 'react';
import {
  UkelBoardItem,
  UkelTextBoardItem,
  UkelActionStyleKey,
  UkelWriteContentAction,
  UkelBoardLayoutMetrics,
} from '../types/ukelBoard';
import { UKEL_TYPOGRAPHY, NOTEBOOK_COLORS, getBoardLayoutMetrics } from '../constants/ukelBoardTheme';
import { formatNotebookContent, stripXmlAndSvgTags } from '../utils/notebookTextFormatter';
import { getBoardItemsBottom, snapToNotebookGrid } from '../utils/ukelBoardLayout';

/**
 * Text wrapping algorithm extracted directly from Ukel Webpack Chunk 3379 ($ function)
 */
export function wrapNotebookText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const lines: string[] = [];
  const paragraphs = text.split('\n');

  for (const paragraph of paragraphs) {
    if (paragraph.trim() === '') {
      lines.push('');
      continue;
    }

    const words = paragraph.split(/\s+/);
    let currentLine = '';

    for (const word of words) {
      const testLine = currentLine ? `${currentLine} ${word}` : word;
      if (ctx.measureText(testLine).width > maxWidth && currentLine) {
        lines.push(currentLine);
        currentLine = word;
      } else {
        currentLine = testLine;
      }
    }
    if (currentLine) {
      lines.push(currentLine);
    }
  }

  return lines.length > 0 ? lines : [''];
}

export interface WritingCursor {
  x: number;
  y: number;
  visible: boolean;
}

export interface UseNotebookStrokeEngineOptions {
  canvasWidth?: number;
  defaultCharDelayMs?: number;
  sharedItemsRef?: React.MutableRefObject<UkelBoardItem[]>;
  epochRef?: React.MutableRefObject<number>;
  onStrokeStep?: (currentMaxY: number, cursorY?: number) => void;
  onItemComplete?: (item: UkelTextBoardItem) => void;
}

/**
 * Hook for managing blackboard handwriting strokes, line wrapping,
 * word-by-word streaming, and pen cursor tracking.
 */
export function useNotebookStrokeEngine(options: UseNotebookStrokeEngineOptions = {}) {
  const {
    canvasWidth = 380,
    defaultCharDelayMs = 28,
    sharedItemsRef,
    epochRef,
    onStrokeStep,
    onItemComplete,
  } = options;

  const [items, setItems] = useState<UkelBoardItem[]>([]);
  const [isWriting, setIsWriting] = useState<boolean>(false);
  const [activeCursor, setActiveCursor] = useState<WritingCursor | null>(null);

  const localItemsRef = useRef<UkelBoardItem[]>([]);
  const itemsRef = sharedItemsRef || localItemsRef;
  const localEpochRef = useRef<number>(1);
  const currentEpochRef = epochRef || localEpochRef;

  const currentMaxYRef = useRef<number>(24);
  const stopWritingRef = useRef<boolean>(false);
  const activeAnimationRef = useRef<number | null>(null);

  // Layout metrics
  const layoutMetrics: UkelBoardLayoutMetrics = getBoardLayoutMetrics(canvasWidth);
  const availableContentWidth = Math.max(
    200,
    Math.min(
      canvasWidth - layoutMetrics.contentX - layoutMetrics.contentRightPadding,
      layoutMetrics.contentMaxWidth
    )
  );

  /**
   * Clears the board
   */
  const clearBoard = useCallback(() => {
    stopWritingRef.current = true;
    if (activeAnimationRef.current) {
      cancelAnimationFrame(activeAnimationRef.current);
    }
    currentMaxYRef.current = 24;
    itemsRef.current = [];
    setItems([]);
    setIsWriting(false);
    setActiveCursor(null);
  }, [itemsRef]);

  /**
   * Stop writing immediately (for instant interruption)
   */
  const stopWriting = useCallback(() => {
    stopWritingRef.current = true;
    if (activeAnimationRef.current) {
      cancelAnimationFrame(activeAnimationRef.current);
    }
    setIsWriting(false);
    setActiveCursor(null);
  }, []);

  /**
   * Explicitly synchronize currentMaxY (e.g. after visual/diagram card is placed)
   */
  const syncMaxY = useCallback((newMaxY: number) => {
    currentMaxYRef.current = Math.max(currentMaxYRef.current, newMaxY);
  }, []);

  /**
   * Write text content with real-time streaming stroke animation
   */
  const writeContent = useCallback(
    async (
      action: UkelWriteContentAction,
      streamOptions?: { stream?: boolean; charDelayMs?: number }
    ): Promise<void> => {
      const stream = streamOptions?.stream !== false;
      const charDelay = streamOptions?.charDelayMs ?? defaultCharDelayMs;

      stopWritingRef.current = false;
      setIsWriting(true);

      const styleKey = (action.style as UkelActionStyleKey) || 'written_explanation';
      const baseStyle = UKEL_TYPOGRAPHY[styleKey] || UKEL_TYPOGRAPHY.default;
      const style = {
        ...baseStyle,
        fontSize: Math.round(baseStyle.fontSize * layoutMetrics.textScale),
      };

      // Firewall: Never draw SVG / XML markup on ruled canvas
      const raw = (action.text || '').toLowerCase();
      if (
        raw.includes('<svg') ||
        raw.includes('</svg>') ||
        raw.includes('<polygon') ||
        raw.includes('<path') ||
        raw.includes('<!--') ||
        raw.includes('points=') ||
        raw.includes('stroke-width=')
      ) {
        setIsWriting(false);
        setActiveCursor(null);
        return;
      }

      const isAppend = !!action.append;
      const incomingText = isAppend ? stripXmlAndSvgTags(action.text) : formatNotebookContent(action.text);

      if (!incomingText.trim()) {
        setIsWriting(false);
        setActiveCursor(null);
        return;
      }

      const lastItem = isAppend ? itemsRef.current[itemsRef.current.length - 1] : null;
      const canAppend = !!(lastItem && lastItem.type === 'text');

      const prevText = canAppend ? (lastItem as UkelTextBoardItem).text : '';
      const fullText = canAppend ? prevText + incomingText : incomingText;

      if (!fullText.trim()) {
        setIsWriting(false);
        setActiveCursor(null);
        return;
      }

      // Measure lines via offscreen canvas
      const offscreenCanvas = document.createElement('canvas');
      const ctx = offscreenCanvas.getContext('2d');
      if (!ctx) return;

      ctx.font = `${style.fontWeight || 400} ${style.fontSize}px ${style.fontFamily}`;
      const allLines = wrapNotebookText(ctx, fullText, availableContentWidth);
      const lineHeight = Math.round(style.fontSize * (style.lineHeight || 1.4));
      const totalHeight = Math.max(lineHeight, allLines.length * lineHeight);

      // Synchronize currentMaxYRef with the physical bottom of all existing items on board
      const isBoardEmpty = !itemsRef.current || itemsRef.current.length === 0;
      const actualItemsBottom = isBoardEmpty ? 0 : getBoardItemsBottom(itemsRef.current, 0);
      currentMaxYRef.current = isBoardEmpty ? 0 : Math.max(currentMaxYRef.current, actualItemsBottom);

      // Determine if this is the very first topic header or initial item on board
      const isFirstItem =
        isBoardEmpty ||
        action.seq === 1 ||
        (styleKey === 'explanation_title' && !itemsRef.current.some((it) => it.type === 'text'));

      // Starting Y position (including style padding and ruled-line grid alignment)
      let startY: number;
      if (canAppend) {
        startY = (lastItem as UkelTextBoardItem).y;
      } else if (isFirstItem) {
        // First item on whiteboard starts cleanly on top ruled lines (Line 1: ~30px)
        currentMaxYRef.current = 0;
        startY = snapToNotebookGrid(10, layoutMetrics.gridSize, 10);
      } else {
        const topPadding = Math.round(baseStyle.padding * (layoutMetrics.isTablet ? 1.25 : 1));
        const rawStartY = currentMaxYRef.current + topPadding;
        startY = snapToNotebookGrid(rawStartY, layoutMetrics.gridSize, 16);
      }
      const endY = startY + totalHeight;

      const itemId = canAppend
        ? (lastItem as UkelTextBoardItem).id
        : `text-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`;

      if (!stream) {
        // Instant write without streaming animation
        const completedItem: UkelTextBoardItem = {
          id: itemId,
          type: 'text',
          text: fullText,
          styleKey,
          style,
          y: startY,
          height: totalHeight,
          renderedLines: allLines,
          charIndex: fullText.length,
          isComplete: true,
          seq: action.seq,
        };

        currentMaxYRef.current = endY;
        if (canAppend) {
          itemsRef.current = itemsRef.current.map((it) => (it.id === itemId ? completedItem : it));
        } else {
          itemsRef.current = [...itemsRef.current, completedItem];
        }

        setItems((prev) => {
          if (canAppend) {
            return prev.map((it) => (it.id === itemId ? completedItem : it));
          }
          return [...prev, completedItem];
        });
        setIsWriting(false);
        setActiveCursor(null);
        onStrokeStep?.(endY, endY);
        onItemComplete?.(completedItem);
        return;
      }

      // Streaming character by character (starting from prevText length)
      let currentCharIndex = prevText.length;
      const startEpoch = currentEpochRef.current;

      return new Promise<void>((resolve) => {
        let lastTimestamp = performance.now();

        const step = (timestamp: number) => {
          if (stopWritingRef.current || currentEpochRef.current !== startEpoch) {
            setIsWriting(false);
            setActiveCursor(null);
            resolve();
            return;
          }

          const elapsed = timestamp - lastTimestamp;
          if (elapsed >= charDelay) {
            lastTimestamp = timestamp;

            // Advance by 1 to 2 characters for natural hand cadence
            const charsToAdvance = Math.min(2, fullText.length - currentCharIndex);
            currentCharIndex += charsToAdvance;

            const partialText = fullText.slice(0, currentCharIndex);
            const currentLines = wrapNotebookText(ctx, partialText, availableContentWidth);
            const currentItemHeight = Math.max(lineHeight, currentLines.length * lineHeight);

            // Compute active cursor tip coordinate
            const lastLineIdx = Math.max(0, currentLines.length - 1);
            const lastLine = currentLines[lastLineIdx] || '';
            const cursorX = layoutMetrics.contentX + ctx.measureText(lastLine).width + 2;
            const cursorY = startY + lastLineIdx * lineHeight + lineHeight * 0.7;

            setActiveCursor({
              x: cursorX,
              y: cursorY,
              visible: true,
            });

            const newItem: UkelTextBoardItem = {
              id: itemId,
              type: 'text',
              text: partialText,
              styleKey,
              style,
              y: startY,
              height: currentItemHeight,
              renderedLines: currentLines,
              charIndex: currentCharIndex,
              isComplete: currentCharIndex >= fullText.length,
              seq: action.seq,
            };

            // Synchronously mirror in itemsRef so immediate subsequent actions read true state
            const refExistingIdx = itemsRef.current.findIndex((i) => i.id === itemId);
            if (refExistingIdx >= 0) {
              itemsRef.current[refExistingIdx] = newItem;
            } else {
              itemsRef.current = [...itemsRef.current, newItem];
            }

            setItems((prev) => {
              const existingIdx = prev.findIndex((i) => i.id === itemId);
              if (existingIdx >= 0) {
                const updated = [...prev];
                updated[existingIdx] = newItem;
                return updated;
              }
              return [...prev, newItem];
            });

            const updatedMaxY = startY + currentItemHeight;
            currentMaxYRef.current = updatedMaxY;
            onStrokeStep?.(updatedMaxY, cursorY);

            if (currentCharIndex >= fullText.length) {
              const finalItem: UkelTextBoardItem = {
                ...newItem,
                text: fullText,
                renderedLines: allLines,
                isComplete: true,
              };
              const refIdx = itemsRef.current.findIndex((i) => i.id === itemId);
              if (refIdx >= 0) {
                itemsRef.current[refIdx] = finalItem;
              } else {
                itemsRef.current = [...itemsRef.current, finalItem];
              }

              currentMaxYRef.current = endY;
              setIsWriting(false);
              setActiveCursor(null);
              onItemComplete?.(finalItem);
              resolve();
              return;
            }
          }

          activeAnimationRef.current = requestAnimationFrame(step);
        };

        activeAnimationRef.current = requestAnimationFrame(step);
      });
    },
    [
      availableContentWidth,
      defaultCharDelayMs,
      layoutMetrics.contentX,
      layoutMetrics.isTablet,
      layoutMetrics.textScale,
      onItemComplete,
      onStrokeStep,
    ]
  );

  return {
    items,
    setItems,
    isWriting,
    activeCursor,
    currentMaxY: currentMaxYRef.current,
    syncMaxY,
    writeContent,
    clearBoard,
    stopWriting,
    layoutMetrics,
  };
}
