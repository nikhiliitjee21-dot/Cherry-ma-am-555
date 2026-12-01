import React, { useRef, useState, useCallback, useEffect } from 'react';
import { NotebookWhiteboardCanvas } from './NotebookWhiteboardCanvas';
import { useNotebookStrokeEngine } from '../../hooks/useNotebookStrokeEngine';
import { useAutoScrollCamera } from '../../hooks/useAutoScrollCamera';
import { useNotebookMediaRenderer } from '../../hooks/useNotebookMediaRenderer';
import { useTutorActionQueue } from '../../hooks/useTutorActionQueue';
import { useAudioStrokeSync } from '../../hooks/useAudioStrokeSync';
import { useInterruptionCoordinator } from '../../hooks/useInterruptionCoordinator';
import { convertToTutorActions } from '../../utils/tutorActionAdapter';
import { computeStreamDelta } from '../../utils/streamDiffHelper';
import { hasCompleteSvgDiagram, hasUnclosedSvg } from '../../utils/notebookSvgAdapter';
import { UkelWriteContentAction, UkelAddVisualImageAction, UkelAddVisualLoadingAction, UkelBoardItem } from '../../types/ukelBoard';

export interface UkelNotebookClassroomBoardProps {
  className?: string;
  initialContent?: string;
  initialTitle?: string;
  initialQuestionImage?: string;
  isLiveSpeaking?: boolean;
  audioMode?: 'native_session' | 'standalone_tts';
  cherryVolume?: number;
  getAudioClock?: () => any;
  onStudentInterrupt?: () => void;
  onNotesSaved?: () => void;
}

/**
 * All-In-One Ukel Lined Notebook Classroom Board
 * Unifies all 10 phases: Lined Notebook Paper, Kalam Font, Live Handwriting,
 * Voice Sync, Auto-Follow Camera, Diagram Embedder, and Interruption Protocol.
 */
export const UkelNotebookClassroomBoard: React.FC<UkelNotebookClassroomBoardProps> = ({
  className = '',
  initialContent,
  initialTitle,
  initialQuestionImage,
  isLiveSpeaking = true,
  audioMode = 'native_session',
  cherryVolume,
  getAudioClock,
  onStudentInterrupt,
  onNotesSaved,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [viewportHeight, setViewportHeight] = useState<number>(600);
  const [viewportWidth, setViewportWidth] = useState<number>(380);
  const [scrollY, setScrollY] = useState<number>(0);
  const [scale, setScale] = useState<number>(1);

  // Dynamic Viewport & Container ResizeObserver Binding (Phase 4.1)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateDimensions = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setViewportWidth(Math.round(rect.width));
        setViewportHeight(Math.round(rect.height));
      }
    };

    updateDimensions();

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => {
        updateDimensions();
      });
      observer.observe(el);
    } else {
      window.addEventListener('resize', updateDimensions);
    }

    return () => {
      if (observer) {
        observer.disconnect();
      } else {
        window.removeEventListener('resize', updateDimensions);
      }
    };
  }, []);

  // Shared board items reference for synchronous Y-offset and bounds coordination across hooks
  const sharedBoardItemsRef = useRef<UkelBoardItem[]>([]);
  // Generation epoch reference to isolate resets and abort stale background image loads
  const boardEpochRef = useRef<number>(1);

  // 1. Audio-Visual Stroke Synchronizer (Phase 7 & Fix 1)
  const { playStepChime, speakWithStrokeSync, stopSpeech } = useAudioStrokeSync({
    audioMode: audioMode as 'native_session' | 'standalone_tts',
    externalSpeechVolume: cherryVolume,
    getAudioClock,
  });

  // 2. Handwriting Stroke Engine (Phase 3)
  const {
    items,
    setItems,
    isWriting,
    activeCursor,
    currentMaxY,
    syncMaxY,
    writeContent,
    clearBoard: clearStrokeBoard,
    stopWriting,
  } = useNotebookStrokeEngine({
    canvasWidth: viewportWidth,
    sharedItemsRef: sharedBoardItemsRef,
    epochRef: boardEpochRef,
    onStrokeStep: (_updatedMaxY: number, cursorY?: number) => {
      if (cursorY !== undefined) {
        followActiveStream(cursorY);
      }
    },
    onItemComplete: () => {
      playStepChime();
      settleAutoScroll();
    },
  });

  // Track currentMaxY statefully for media hooks
  const [boardMaxY, setBoardMaxY] = useState<number>(currentMaxY);
  useEffect(() => {
    setBoardMaxY(currentMaxY);
  }, [currentMaxY]);

  // 3. Visual Media & Diagram Embedder (Phase 5)
  const { addVisualLoading, addVisualImage, clearMedia } = useNotebookMediaRenderer({
    canvasWidth: viewportWidth,
    items,
    setItems,
    currentMaxY: boardMaxY,
    setCurrentMaxY: (newY) => {
      setBoardMaxY(newY);
      syncMaxY(newY);
      settleAutoScroll(newY);
    },
    onMediaPlaced: (placedY?: number) => {
      if (placedY) syncMaxY(placedY);
      playStepChime();
      settleAutoScroll(placedY);
    },
    sharedItemsRef: sharedBoardItemsRef,
    epochRef: boardEpochRef,
  });

  // 4. Auto-Scroll Camera Algorithm (Phase 4)
  const {
    triggerAutoScroll,
    settleAutoScroll,
    followActiveStream,
    notifyUserInteraction,
    resetImmunity,
  } = useAutoScrollCamera({
    viewportHeight,
    items,
    currentMaxY: boardMaxY,
    scrollY,
    setScrollY,
    isWriting,
  });

  // 5. Interruption Coordinator (Phase 8)
  const {
    tutorState,
    interrupt,
    setSpeaking,
    setListening,
    setThinking,
    setIdle,
  } = useInterruptionCoordinator({
    stopWriting,
    stopSpeech,
    resetQueue: () => resetQueue(),
    onInterrupted: () => {
      onStudentInterrupt?.();
    },
  });

  // 6. Central Action Queue (Phase 6)
  const handleWriteAction = useCallback(
    async (action: UkelWriteContentAction) => {
      setSpeaking();
      // If voice enabled, speak simultaneously
      if (isLiveSpeaking) {
        speakWithStrokeSync(action.text);
      }
      await writeContent(action, { stream: true });
    },
    [isLiveSpeaking, setSpeaking, speakWithStrokeSync, writeContent]
  );

  const handleVisualLoadingAction = useCallback(
    (action: UkelAddVisualLoadingAction) => {
      return addVisualLoading(action);
    },
    [addVisualLoading]
  );

  const handleVisualImageAction = useCallback(
    async (action: UkelAddVisualImageAction, targetLoadingId?: string) => {
      return await addVisualImage(action, targetLoadingId);
    },
    [addVisualImage]
  );

  const { enqueueAction, enqueueBatch, resetQueue, isBusy } = useTutorActionQueue({
    onWriteContent: handleWriteAction,
    onAddVisualLoading: handleVisualLoadingAction,
    onAddVisualImage: handleVisualImageAction,
    onClearBoard: () => {
      boardEpochRef.current += 1;
      sharedBoardItemsRef.current = [];
      setBoardMaxY(24);
      clearStrokeBoard();
      clearMedia();
      resetImmunity();
      setScrollY(0);
    },
    onCancelSpeaking: () => stopWriting(),
    onQueueEmpty: () => {
      setIdle();
    },
  });

  const handleBoardReset = useCallback(() => {
    boardEpochRef.current += 1;
    sharedBoardItemsRef.current = [];
    setBoardMaxY(24);
    clearStrokeBoard();
    clearMedia();
    resetQueue();
    resetImmunity();
    setScrollY(0);
  }, [clearMedia, clearStrokeBoard, resetImmunity, resetQueue]);

  // Track container dimensions via ResizeObserver
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setViewportWidth(Math.round(entry.contentRect.width));
        setViewportHeight(Math.round(entry.contentRect.height));
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Track last processed streaming text and title (Fix 2 & Fix 3)
  const lastProcessedContentRef = useRef<string>('');
  const lastLessonTitleRef = useRef<string | undefined>(initialTitle);
  const initialHeaderProcessedRef = useRef<boolean>(false);

  // Streaming Content Loader with Incremental Diffing & Topic Switch Handshake
  useEffect(() => {
    const currentText = initialContent || '';
    const prevText = lastProcessedContentRef.current;

    // 0. Detect topic or chapter switch from syllabus
    if (initialTitle && initialTitle !== lastLessonTitleRef.current) {
      lastLessonTitleRef.current = initialTitle;
      lastProcessedContentRef.current = '';
      handleBoardReset();
      setScrollY(0);

      if (currentText.trim() !== '') {
        lastProcessedContentRef.current = currentText;
        const initialActions = convertToTutorActions(currentText, {
          lectureTitle: initialTitle,
          initialQuestionImage,
        });
        if (initialActions.length > 0) {
          enqueueBatch(initialActions);
        }
        return;
      } else {
        const headerActions = convertToTutorActions('', {
          lectureTitle: initialTitle,
          initialQuestionImage,
        });
        if (headerActions.length > 0) {
          enqueueBatch(headerActions);
        }
        return;
      }
    } else if (!initialHeaderProcessedRef.current) {
      initialHeaderProcessedRef.current = true;
      if (currentText.trim() !== '') {
        lastProcessedContentRef.current = currentText;
        const initialActions = convertToTutorActions(currentText, {
          lectureTitle: initialTitle,
          initialQuestionImage,
        });
        if (initialActions.length > 0) {
          enqueueBatch(initialActions);
        }
        return;
      } else if (initialTitle || initialQuestionImage) {
        const headerActions = convertToTutorActions('', {
          lectureTitle: initialTitle,
          initialQuestionImage,
        });
        if (headerActions.length > 0) {
          enqueueBatch(headerActions);
        }
        return;
      }
    }

    // 2. First content load if not already handled
    if (prevText === '' && currentText.trim() !== '') {
      lastProcessedContentRef.current = currentText;
      const initialActions = convertToTutorActions(currentText, {
        lectureTitle: initialTitle,
        initialQuestionImage,
      });
      if (initialActions.length > 0) {
        enqueueBatch(initialActions);
      }
      return;
    }

    // 3. Incremental Delta Update
    if (prevText !== currentText) {
      // 3.1. If incoming text contains SVG diagram (complete or cut-off)
      if (currentText.includes('<svg')) {
        const hadSvg = prevText.includes('<svg');
        const prevSvgMatch = prevText.match(/<svg[\s\S]*?(?:<\/svg>|$)/i);
        const currSvgMatch = currentText.match(/<svg[\s\S]*?(?:<\/svg>|$)/i);
        const prevSvgStr = prevSvgMatch ? prevSvgMatch[0] : '';
        const currSvgStr = currSvgMatch ? currSvgMatch[0] : '';

        // If SVG was just introduced or updated
        if (!hadSvg || (currSvgStr && currSvgStr !== prevSvgStr)) {
          lastProcessedContentRef.current = currentText;
          handleBoardReset();
          const freshActions = convertToTutorActions(currentText);
          if (freshActions.length > 0) {
            enqueueBatch(freshActions);
          }
          return;
        }
      }

      const delta = computeStreamDelta(prevText, currentText);

      if (delta.type === 'none') {
        return;
      }

      // 3.2. If delta contains ANY SVG tags or XML markup, re-sync cleanly instead of writing raw tags
      const deltaLower = delta.deltaText.toLowerCase();
      if (
        deltaLower.includes('<svg') ||
        deltaLower.includes('</svg>') ||
        deltaLower.includes('<polygon') ||
        deltaLower.includes('<line') ||
        deltaLower.includes('<!--') ||
        deltaLower.includes('points=') ||
        deltaLower.includes('stroke-width=')
      ) {
        lastProcessedContentRef.current = currentText;
        handleBoardReset();
        const freshActions = convertToTutorActions(currentText);
        if (freshActions.length > 0) {
          enqueueBatch(freshActions);
        }
        return;
      }

      if (delta.type === 'append') {
        lastProcessedContentRef.current = currentText;
        const lastItem = sharedBoardItemsRef.current[sharedBoardItemsRef.current.length - 1];
        const canActuallyAppend = !lastItem || lastItem.type === 'text';
        enqueueAction({
          type: 'write_content',
          text: delta.deltaText,
          style: delta.style,
          append: canActuallyAppend,
        });
      } else if (delta.type === 'new_block') {
        lastProcessedContentRef.current = currentText;
        enqueueAction({
          type: 'write_content',
          text: delta.deltaText,
          style: delta.style,
          append: false,
        });
      } else if (delta.type === 'reset') {
        if (currentText === '') {
          handleBoardReset();
          lastProcessedContentRef.current = '';
        } else {
          handleBoardReset();
          lastProcessedContentRef.current = currentText;
          const freshActions = convertToTutorActions(currentText);
          if (freshActions.length > 0) {
            enqueueBatch(freshActions);
          }
        }
      }
    }
  }, [
    clearStrokeBoard,
    enqueueAction,
    enqueueBatch,
    handleBoardReset,
    initialContent,
    initialQuestionImage,
    initialTitle,
    resetQueue,
  ]);

  // Export board as image
  const handleExportNotes = useCallback(() => {
    const canvas = containerRef.current?.querySelector('canvas');
    if (!canvas) return;

    try {
      const link = document.createElement('a');
      link.download = `cherry-notes-${Date.now()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      onNotesSaved?.();
    } catch (e) {
      console.warn('[UkelNotebookClassroomBoard] Canvas export restricted:', e);
    }
  }, [onNotesSaved]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full flex flex-col overflow-hidden bg-[#fdfbf6] ${className}`}
    >
      {/* 100% Distraction-Free Pure Lined Notebook Canvas Surface */}
      <div className="flex-1 w-full h-full min-h-0 relative">
        <NotebookWhiteboardCanvas
          items={items}
          scrollY={scrollY}
          onScrollChange={setScrollY}
          scale={scale}
          onScaleChange={setScale}
          activeCursor={activeCursor}
          onUserInteraction={notifyUserInteraction}
          className="w-full h-full"
        />
      </div>
    </div>
  );
};

export default UkelNotebookClassroomBoard;
