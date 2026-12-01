/**
 * Layout and vertical bounds calculation for Ukel Notebook Whiteboard
 * Prevents overlap between text strokes, diagram cards, and loading skeletons.
 */

import { UkelBoardItem } from '../types/ukelBoard';

/**
 * Calculates the exact bottom Y coordinate for any board item including frames, captions, and margins.
 */
export function getItemBottom(item: UkelBoardItem): number {
  if (!item) return 24;

  if (item.type === 'text') {
    return (item.y || 0) + (item.height || 0);
  }

  if (item.type === 'image') {
    const isFramed = Boolean(
      item.frame &&
      item.frameBackground &&
      item.frameBackground !== 'transparent' &&
      item.frameBorder &&
      item.frameBorder !== 'transparent'
    );
    const pad = isFramed ? (item.framePadding ?? 8) : 0;
    const captionHeight = item.caption ? 24 : 0;
    const frameHeight = item.height + (isFramed ? pad * 2 : 0) + captionHeight;
    return (item.y || 0) + frameHeight;
  }

  if (item.type === 'loading') {
    return (item.y || 0) + (item.height || 80);
  }

  return ((item as any).y || 0) + ((item as any).height || 0);
}

/**
 * Calculates the lowest bottom Y coordinate across all items on the board.
 */
export function getBoardItemsBottom(items: UkelBoardItem[], defaultMinY = 24): number {
  if (!items || items.length === 0) return defaultMinY;
  return items.reduce((maxY, it) => Math.max(maxY, getItemBottom(it)), defaultMinY);
}

/**
 * Snaps a Y coordinate to the next notebook horizontal ruled line with safe spacing.
 */
export function snapToNotebookGrid(
  rawY: number,
  gridSize = 24,
  minimumSpacing = 16
): number {
  const target = rawY + minimumSpacing;
  return Math.ceil(target / gridSize) * gridSize;
}
