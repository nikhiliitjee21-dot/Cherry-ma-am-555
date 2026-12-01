import { useState, useRef, useCallback } from 'react';

export type TutorTeachingState = 'idle' | 'speaking' | 'listening' | 'thinking';

export interface UseInterruptionCoordinatorOptions {
  stopWriting: () => void;
  stopSpeech: () => void;
  resetQueue: () => void;
  onInterrupted?: (reason?: string) => void;
  onStateChange?: (state: TutorTeachingState) => void;
}

/**
 * Instant Student Interruption Protocol Coordinator
 * Implements Ukel cancel_speaking protocol:
 * - Halts whiteboard pen stroke within single frame
 * - Cancels speech synthesis immediately
 * - Purges pending explanation queue
 * - Transitions teacher state cleanly to 'listening' or 'thinking'
 */
export function useInterruptionCoordinator({
  stopWriting,
  stopSpeech,
  resetQueue,
  onInterrupted,
  onStateChange,
}: UseInterruptionCoordinatorOptions) {
  const [tutorState, setTutorState] = useState<TutorTeachingState>('idle');
  const [isInterrupted, setIsInterrupted] = useState<boolean>(false);
  const lastInterruptionTimeRef = useRef<number>(0);

  const updateState = useCallback(
    (newState: TutorTeachingState) => {
      setTutorState(newState);
      onStateChange?.(newState);
    },
    [onStateChange]
  );

  /**
   * Primary interruption handler triggered by student voice or UI tap
   */
  const interrupt = useCallback(
    (reason: string = 'student_doubt') => {
      lastInterruptionTimeRef.current = Date.now();
      setIsInterrupted(true);

      // 1. Immediately halt whiteboard writing
      try {
        stopWriting();
      } catch (e) {
        console.debug('[InterruptionCoordinator] Error stopping stroke engine:', e);
      }

      // 2. Immediately cancel audio voice playback
      try {
        stopSpeech();
      } catch (e) {
        console.debug('[InterruptionCoordinator] Error stopping audio playback:', e);
      }

      // 3. Purge pending speech & board action queue
      try {
        resetQueue();
      } catch (e) {
        console.debug('[InterruptionCoordinator] Error resetting action queue:', e);
      }

      // 4. Switch teacher state to 'listening'
      updateState('listening');
      onInterrupted?.(reason);

      console.log(`[InterruptionCoordinator] ⚡ cancel_speaking executed cleanly. Reason: ${reason}`);
    },
    [onInterrupted, resetQueue, stopSpeech, stopWriting, updateState]
  );

  /**
   * Set state to 'thinking' (when processing student's doubt)
   */
  const setThinking = useCallback(() => {
    updateState('thinking');
  }, [updateState]);

  /**
   * Set state to 'speaking' (when Cherry Ma'am starts answering)
   */
  const setSpeaking = useCallback(() => {
    setIsInterrupted(false);
    updateState('speaking');
  }, [updateState]);

  /**
   * Set state to 'listening'
   */
  const setListening = useCallback(() => {
    updateState('listening');
  }, [updateState]);

  /**
   * Set state to 'idle'
   */
  const setIdle = useCallback(() => {
    setIsInterrupted(false);
    updateState('idle');
  }, [updateState]);

  return {
    tutorState,
    isInterrupted,
    interrupt,
    setThinking,
    setSpeaking,
    setListening,
    setIdle,
  };
}
