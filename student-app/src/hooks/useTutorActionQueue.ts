import { useRef, useCallback, useState } from 'react';
import {
  UkelTutorAction,
  UkelWriteContentAction,
  UkelAddVisualImageAction,
  UkelAddVisualLoadingAction,
  UkelBoardItem,
} from '../types/ukelBoard';

export interface UseTutorActionQueueOptions {
  onWriteContent: (action: UkelWriteContentAction) => Promise<void>;
  onAddVisualLoading: (action: UkelAddVisualLoadingAction) => string;
  onAddVisualImage: (action: UkelAddVisualImageAction, targetLoadingId?: string) => Promise<boolean>;
  onClearBoard: () => void;
  onCancelSpeaking: () => void;
  onQueueEmpty?: () => void;
}

export interface QueuedAction {
  id: string;
  seq: number;
  action: UkelTutorAction;
  targetLoadingId?: string;
  retryCount?: number;
}

/**
 * Tutor Action Queue & Protocol State Machine
 * Replicates exact Ukel ordered delivery, sequence barrier, and deduplication logic
 */
export function useTutorActionQueue({
  onWriteContent,
  onAddVisualLoading,
  onAddVisualImage,
  onClearBoard,
  onCancelSpeaking,
  onQueueEmpty,
}: UseTutorActionQueueOptions) {
  const queueRef = useRef<QueuedAction[]>([]);
  const queueEpochRef = useRef<number>(1);
  const processedOpIdsRef = useRef<Set<string>>(new Set());
  const nextExpectedSeqRef = useRef<number>(1);
  const isProcessingRef = useRef<boolean>(false);
  const activeLoadingMapRef = useRef<Map<string, string>>(new Map()); // opId -> loadingItemId

  const [queueDepth, setQueueDepth] = useState<number>(0);
  const [isBusy, setIsBusy] = useState<boolean>(false);

  /**
   * Process the queue in strict sequence order
   */
  const processQueue = useCallback(async () => {
    if (isProcessingRef.current) return;
    isProcessingRef.current = true;
    setIsBusy(true);
    const myEpoch = queueEpochRef.current;

    try {
      while (queueRef.current.length > 0) {
        // Epoch guard: If queue was reset, terminate this processing loop immediately
        if (queueEpochRef.current !== myEpoch) {
          break;
        }
        // 1. Sort queue by sequence number
        queueRef.current.sort((a, b) => a.seq - b.seq);

        const current = queueRef.current[0];
        if (!current) break;

        // 2. Deduplication check
        if (processedOpIdsRef.current.has(current.id)) {
          queueRef.current.shift();
          setQueueDepth(queueRef.current.length);
          continue;
        }

        // 3. Out-of-order tolerance: Wait if sequence gap is too large
        if (current.seq > nextExpectedSeqRef.current + 3) {
          console.warn(
            `[TutorActionQueue] Waiting for sequence gap: expected ${nextExpectedSeqRef.current}, got ${current.seq}`
          );
          break;
        }

        // Remove from queue to process
        queueRef.current.shift();
        setQueueDepth(queueRef.current.length);

        const { action } = current;

        // 4. Dispatch action
        try {
          if (action.type === 'write_content') {
            await onWriteContent(action);
          } else if (action.type === 'add_visual_loading') {
            const loadingId = onAddVisualLoading(action);
            if (action.seq) {
              activeLoadingMapRef.current.set(`seq-${action.seq}`, loadingId);
            }
          } else if (action.type === 'add_visual_image') {
            let targetLoadingId: string | undefined;
            if (action.seq && activeLoadingMapRef.current.has(`seq-${action.seq}`)) {
              targetLoadingId = activeLoadingMapRef.current.get(`seq-${action.seq}`);
              activeLoadingMapRef.current.delete(`seq-${action.seq}`);
            }
            await onAddVisualImage(action, targetLoadingId);
          } else if (action.type === 'clear_board') {
            onClearBoard();
          } else if (action.type === 'cancel_speaking') {
            onCancelSpeaking();
          }

          // If queue was reset during async execution, abandon further processing
          if (queueEpochRef.current !== myEpoch) {
            break;
          }

          // Mark op processed
          processedOpIdsRef.current.add(current.id);
          nextExpectedSeqRef.current = Math.max(nextExpectedSeqRef.current, current.seq + 1);
        } catch (err) {
          console.error(`[TutorActionQueue] Error executing action seq=${current.seq}:`, err);
          const retries = (current.retryCount ?? 0) + 1;
          if (retries < 3) {
            current.retryCount = retries;
            queueRef.current.unshift(current);
            break;
          }
        }
      }
    } finally {
      if (queueEpochRef.current === myEpoch) {
        isProcessingRef.current = false;
        const remaining = queueRef.current.length;
        setQueueDepth(remaining);
        if (remaining === 0) {
          setIsBusy(false);
          onQueueEmpty?.();
        }
      }
    }
  }, [
    onAddVisualImage,
    onAddVisualLoading,
    onCancelSpeaking,
    onClearBoard,
    onQueueEmpty,
    onWriteContent,
  ]);

  /**
   * Enqueue a new tutor action from network or tutor backend
   */
  const enqueueAction = useCallback(
    (action: UkelTutorAction, customSeq?: number) => {
      // Immediate actions (interruption & sequence barriers)
      if (action.type === 'cancel_speaking') {
        // Clear pending queue immediately
        queueRef.current = [];
        setQueueDepth(0);
        onCancelSpeaking();
        return;
      }

      if (action.type === 'seq_checkpoint') {
        const advanceTo = action.seq;
        nextExpectedSeqRef.current = Math.max(nextExpectedSeqRef.current, advanceTo);
        // Prune older obsolete actions
        queueRef.current = queueRef.current.filter((q) => q.seq >= advanceTo);
        setQueueDepth(queueRef.current.length);
        return;
      }

      const seq = customSeq ?? ('seq' in action && action.seq ? action.seq : nextExpectedSeqRef.current);
      const opId = `op-${seq}-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;

      queueRef.current.push({
        id: opId,
        seq,
        action,
      });

      setQueueDepth(queueRef.current.length);
      processQueue();
    },
    [onCancelSpeaking, processQueue]
  );

  /**
   * Enqueue multiple actions at once (e.g. initial lecture script or doubt response)
   */
  const enqueueBatch = useCallback(
    (actions: UkelTutorAction[]) => {
      let baseSeq = nextExpectedSeqRef.current;
      for (const action of actions) {
        const seq = 'seq' in action && action.seq ? action.seq : baseSeq++;
        const opId = `batch-op-${seq}-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;
        queueRef.current.push({
          id: opId,
          seq,
          action,
        });
      }
      setQueueDepth(queueRef.current.length);
      processQueue();
    },
    [processQueue]
  );

  /**
   * Reset the entire queue and tracking state
   */
  const resetQueue = useCallback(() => {
    queueEpochRef.current += 1;
    queueRef.current = [];
    processedOpIdsRef.current.clear();
    nextExpectedSeqRef.current = 1;
    activeLoadingMapRef.current.clear();
    isProcessingRef.current = false;
    setQueueDepth(0);
    setIsBusy(false);
  }, []);

  return {
    enqueueAction,
    enqueueBatch,
    resetQueue,
    queueDepth,
    isBusy,
  };
}
