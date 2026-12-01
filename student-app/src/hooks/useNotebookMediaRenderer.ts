import React, { useRef, useCallback, Dispatch, SetStateAction } from 'react';
import {
  UkelBoardItem,
  UkelImageBoardItem,
  UkelLoadingBoardItem,
  UkelAddVisualImageAction,
  UkelAddVisualLoadingAction,
  UkelBoardLayoutMetrics,
} from '../types/ukelBoard';
import { getBoardLayoutMetrics, NOTEBOOK_COLORS } from '../constants/ukelBoardTheme';
import { getBoardItemsBottom, snapToNotebookGrid } from '../utils/ukelBoardLayout';

export interface UseNotebookMediaRendererProps {
  canvasWidth?: number;
  items: UkelBoardItem[];
  setItems: React.Dispatch<React.SetStateAction<UkelBoardItem[]>>;
  currentMaxY: number;
  setCurrentMaxY: (y: number) => void;
  onMediaPlaced?: (newMaxY: number) => void;
  sharedItemsRef?: React.MutableRefObject<UkelBoardItem[]>;
  epochRef?: React.MutableRefObject<number>;
}

/**
 * Visual Media & Diagram Embedder Hook
 * Handles:
 * - add_visual_loading (animated skeleton with pulsing dots)
 * - add_visual_image (preloaded 8px rounded white card diagrams)
 * - dynamic Y-offset adjustment & auto-spacing
 */
export function useNotebookMediaRenderer({
  canvasWidth = 380,
  items,
  setItems,
  currentMaxY,
  setCurrentMaxY,
  onMediaPlaced,
  sharedItemsRef,
  epochRef,
}: UseNotebookMediaRendererProps) {
  const localItemsRef = useRef<UkelBoardItem[]>([]);
  const itemsRef = sharedItemsRef || localItemsRef;
  const localEpochRef = useRef<number>(1);
  const currentEpochRef = epochRef || localEpochRef;

  const loadingTasksRef = useRef<Map<string, { itemId: string; intervalId: NodeJS.Timeout }>>(
    new Map()
  );

  const layoutMetrics: UkelBoardLayoutMetrics = getBoardLayoutMetrics(canvasWidth);
  const availableWidth = Math.max(
    200,
    Math.min(
      canvasWidth - layoutMetrics.contentX - layoutMetrics.contentRightPadding,
      layoutMetrics.contentMaxWidth
    )
  );

  /**
   * Adds an animated visual loading placeholder on the notebook
   */
  const addVisualLoading = useCallback(
    (action: UkelAddVisualLoadingAction): string => {
      const opId = `loading-${action.seq ?? Date.now()}-${Math.random().toString(36).substr(2, 5)}`;
      const baseMessage = action.message || 'Generating diagram';
      const itemHeight = action.height || Math.round(120 * layoutMetrics.textScale);

      const itemsBottom = getBoardItemsBottom(itemsRef.current, 24);
      const startY = Math.max(currentMaxY, itemsBottom) + 24;

      let dotCount = 1;
      const intervalId = setInterval(() => {
        dotCount = (dotCount % 3) + 1;
        const msg = `${baseMessage}${'.'.repeat(dotCount)}`;

        setItems((prev) =>
          prev.map((item) =>
            item.id === opId && item.type === 'loading'
              ? { ...item, message: msg, progress: dotCount * 33 }
              : item
          )
        );
      }, 450);

      loadingTasksRef.current.set(opId, { itemId: opId, intervalId });

      const loadingItem: UkelLoadingBoardItem = {
        id: opId,
        type: 'loading',
        message: `${baseMessage}.`,
        progress: 33,
        y: startY,
        height: itemHeight,
        seq: action.seq,
      };

      const updatedMaxY = snapToNotebookGrid(startY + itemHeight, layoutMetrics.gridSize, 24);
      setCurrentMaxY(updatedMaxY);
      itemsRef.current = [...itemsRef.current, loadingItem];
      setItems((prev) => [...prev, loadingItem]);
      onMediaPlaced?.(updatedMaxY);

      return opId;
    },
    [currentMaxY, layoutMetrics.gridSize, layoutMetrics.textScale, onMediaPlaced, setCurrentMaxY, setItems]
  );

  /**
   * Adds or replaces diagram image onto the notebook paper
   */
  const addVisualImage = useCallback(
    async (
      action: UkelAddVisualImageAction,
      targetLoadingId?: string
    ): Promise<boolean> => {
      // Clear associated loading task if any
      if (targetLoadingId && loadingTasksRef.current.has(targetLoadingId)) {
        const task = loadingTasksRef.current.get(targetLoadingId);
        if (task) {
          clearInterval(task.intervalId);
          loadingTasksRef.current.delete(targetLoadingId);
        }
      }

      // Preload image with board epoch guard to prevent stale background diagrams from leaking
      const startEpoch = currentEpochRef.current;
      const img = new Image();
      img.crossOrigin = 'anonymous';

      const loaded = await new Promise<boolean>((resolve) => {
        img.onload = () => resolve(true);
        img.onerror = () => resolve(false);
        img.src = action.image_url;
      });

      // Cancellation check: If board was reset while image was downloading, abort immediately!
      if (currentEpochRef.current !== startEpoch) {
        console.log(
          `[NotebookMediaRenderer] Diagram preload aborted: board epoch changed from ${startEpoch} to ${currentEpochRef.current}`
        );
        return false;
      }

      const itemId = `img-${action.seq ?? Date.now()}-${Math.random().toString(36).substr(2, 5)}`;

      if (!loaded) {
        console.warn('[NotebookMediaRenderer] Diagram image failed to load:', action.image_url);
        // Replace loading placeholder with error text note
        if (targetLoadingId) {
          itemsRef.current = itemsRef.current.filter((item) => item.id !== targetLoadingId);
          setItems((prev) => prev.filter((item) => item.id !== targetLoadingId));
        }
        return false;
      }

      const naturalW = img.naturalWidth > 0 ? img.naturalWidth : (action.width || 400);
      const naturalH = img.naturalHeight > 0 ? img.naturalHeight : (action.height || 220);

      // Constrain display dimensions within notebook margins
      const displayW = Math.min(availableWidth, action.width || naturalW);
      const displayH = Math.round((displayW / naturalW) * (action.height || naturalH));

      const isFramed = Boolean(
        action.frame &&
        action.frame_background !== 'transparent' &&
        action.frame_border !== 'transparent'
      );
      const pad = isFramed ? (action.frame_padding ?? 8) : 0;
      const captionHeight = action.caption ? 24 : 0;
      const frameHeight = displayH + (isFramed ? pad * 2 : 0) + captionHeight;

      // Replace target loading placeholder position or append below currentMaxY / items bottom
      const itemsBottom = getBoardItemsBottom(itemsRef.current, 24);
      let placeY = Math.max(currentMaxY, itemsBottom) + 24;

      const finalImageItem: UkelImageBoardItem = {
        id: itemId,
        type: 'image',
        imageUrl: action.image_url,
        width: displayW,
        height: displayH,
        frame: Boolean(action.frame),
        caption: action.caption,
        frameBackground: action.frame_background || (action.frame ? '#ffffff' : 'transparent'),
        frameBorder: action.frame_border || (action.frame ? '#d1d5db' : 'transparent'),
        framePadding: pad,
        imgElement: img,
        loaded: true,
        y: placeY,
        seq: action.seq,
      };

      // Synchronously update itemsRef.current so next writeContent action immediately sees it
      if (targetLoadingId && itemsRef.current.some((item) => item.id === targetLoadingId)) {
        itemsRef.current = itemsRef.current.map((item) => {
          if (item.id === targetLoadingId) {
            placeY = item.y;
            return { ...finalImageItem, y: placeY };
          }
          return item;
        });
      } else {
        itemsRef.current = [...itemsRef.current, finalImageItem];
      }

      setItems((prev) => {
        let placed = false;
        const nextItems = prev.map((item) => {
          if (targetLoadingId && item.id === targetLoadingId) {
            placed = true;
            return { ...finalImageItem, y: item.y };
          }
          return item;
        });

        if (!placed) {
          return [...nextItems, finalImageItem];
        }

        return nextItems;
      });

      const nextMaxY = snapToNotebookGrid(placeY + frameHeight, layoutMetrics.gridSize, 24);
      setCurrentMaxY(nextMaxY);
      onMediaPlaced?.(nextMaxY);

      return true;
    },
    [availableWidth, currentMaxY, layoutMetrics.gridSize, onMediaPlaced, setCurrentMaxY, setItems]
  );

  /**
   * Safely cancels any ongoing media skeleton pulses and clearing media task state
   */
  const clearMedia = useCallback(() => {
    loadingTasksRef.current.forEach((task) => {
      clearInterval(task.intervalId);
    });
    loadingTasksRef.current.clear();
  }, []);

  return {
    addVisualLoading,
    addVisualImage,
    clearMedia,
  };
}
