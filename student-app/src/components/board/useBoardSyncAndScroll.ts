/**
 * useBoardSyncAndScroll.ts
 * Manages blackboard content synchronization, speech tag extraction, and vertical viewport scrolling
 */
import { useState, useRef, useEffect } from "react";
import { sanitizeRawBoardData } from "../../utils/boardFilter";
import { resolveOpeningBoardForMode } from "../../utils/socraticRevealers";
import { arbitrateSpeechBoardUpdate } from "./boardContentArbitrator";
import { triggerCelebrationConfetti } from "../../utils/confetti";
import { AutoSavedDraft } from "./boardTypes";
import { createAutoSavedDraft } from "./boardDraftHelper";
import { getStarterNotesForSubject } from "./boardStarterNotes";
import { UserTouchImmunityGuard } from "./userTouchImmunity";

interface UseBoardSyncAndScrollProps {
  latestSpeech: string;
  state: string;
  teachingPhase: string;
  customBoardContent?: string;
  activeTopicIndex: number;
  onSyncBoardContent?: (topicIndex: number, content: string) => void;
  primaryColor?: string;
  onClearBoard?: () => void;
  isExplainer?: boolean;
  hasActiveDocument?: boolean;
  activeTopicChunkContent?: string;
  detectedSubject?: string;
  activeDocumentMode?: string;
}

export function useBoardSyncAndScroll({
  latestSpeech,
  state,
  teachingPhase,
  customBoardContent,
  activeTopicIndex,
  onSyncBoardContent,
  primaryColor = "#0c201a",
  onClearBoard,
  isExplainer,
  hasActiveDocument,
  activeTopicChunkContent,
  detectedSubject,
  activeDocumentMode,
}: UseBoardSyncAndScrollProps) {
  const [activeBoardContent, setActiveBoardContent] = useState(() => {
    if (customBoardContent) return sanitizeRawBoardData(customBoardContent);
    if ((isExplainer || hasActiveDocument) && activeTopicChunkContent) {
      return resolveOpeningBoardForMode(activeTopicChunkContent, activeDocumentMode);
    }
    return "";
  });
  const [isBoardTagActive, setIsBoardTagActive] = useState(() => {
    if (customBoardContent && customBoardContent.trim() !== "") return true;
    if ((isExplainer || hasActiveDocument) && activeTopicChunkContent && activeTopicChunkContent.trim() !== "") {
      return true;
    }
    return false;
  });
  const [showJumpBadge, setShowJumpBadge] = useState(false);
  const [autoSavedDrafts, setAutoSavedDrafts] = useState<AutoSavedDraft[]>([]);

  const boardSliceRef = useRef<HTMLDivElement>(null);
  const activeBlockRef = useRef<HTMLDivElement>(null);
  const lastProcessedSpeechRef = useRef("");
  const lastSavedContentRef = useRef<string>("");

  // Sync customBoardContent if provided by the parent
  useEffect(() => {
    if (customBoardContent !== undefined) {
      const sanitized = sanitizeRawBoardData(customBoardContent);
      setActiveBoardContent(prev => {
        if (prev.trim() === sanitized.trim()) return prev;
        setIsBoardTagActive(sanitized.trim() !== "");
        return sanitized;
      });
    }
  }, [customBoardContent]);

  const lastChunkContentRef = useRef(activeTopicChunkContent);

  // Sync activeTopicChunkContent when document or focused topic chunk changes
  useEffect(() => {
    if (activeTopicChunkContent && activeTopicChunkContent !== lastChunkContentRef.current) {
      lastChunkContentRef.current = activeTopicChunkContent;
      const initialChunk = resolveOpeningBoardForMode(activeTopicChunkContent, activeDocumentMode);
      if (initialChunk) {
        setActiveBoardContent(initialChunk);
        setIsBoardTagActive(true);
        if (onSyncBoardContent) {
          onSyncBoardContent(activeTopicIndex, initialChunk);
        }
      }
    }
  }, [activeTopicChunkContent, activeTopicIndex, onSyncBoardContent, activeDocumentMode]);

  // Auto-seed starter chalkboard notes when classroom enters active state if notes are empty.
  // 100% BLOCKED in Explainer Mode or whenever hasActiveDocument is true!
  useEffect(() => {
    if (isExplainer || hasActiveDocument) {
      // In explainer/document mode, never auto-seed default physics notes.
      // If student chunk is available and board is empty, initialize exclusively with the student's chunk.
      if (activeTopicChunkContent && !activeBoardContent && !customBoardContent) {
        const initialChunk = resolveOpeningBoardForMode(activeTopicChunkContent, activeDocumentMode);
        if (initialChunk) {
          setActiveBoardContent(initialChunk);
          setIsBoardTagActive(true);
          if (onSyncBoardContent) {
            onSyncBoardContent(activeTopicIndex, initialChunk);
          }
        }
      }
      return;
    }

    if (state !== "disconnected" && state !== "connecting" && !activeBoardContent && !customBoardContent && !activeTopicChunkContent) {
      const seeded = getStarterNotesForSubject(detectedSubject);
      setActiveBoardContent(seeded);
      setIsBoardTagActive(true);
      if (onSyncBoardContent) {
        onSyncBoardContent(activeTopicIndex, seeded);
      }
    }
  }, [state, activeBoardContent, customBoardContent, detectedSubject, activeTopicIndex, onSyncBoardContent, isExplainer, hasActiveDocument, activeTopicChunkContent]);

  // Sync latest speech to active blackboard state
  useEffect(() => {
    if (!latestSpeech || latestSpeech.trim() === "") {
      lastProcessedSpeechRef.current = "";
      return;
    }

    if (latestSpeech === lastProcessedSpeechRef.current) return;
    lastProcessedSpeechRef.current = latestSpeech;

    const hasActiveToolContent = !!customBoardContent && customBoardContent.trim() !== "";
    const decision = arbitrateSpeechBoardUpdate({
      latestSpeech,
      hasActiveToolContent,
      currentBoardContent: activeBoardContent,
      isExplainer,
    });

    if (decision.action === "clear") {
      setActiveBoardContent("");
      setIsBoardTagActive(false);
    } else if (decision.action === "set_content" && decision.content) {
      setActiveBoardContent(decision.content);
      setIsBoardTagActive(true);
    }
  }, [latestSpeech, state, customBoardContent, activeBoardContent]);

  const lastTopicIndexRef = useRef(activeTopicIndex);

  // Propagate real-time whiteboard updates back up to parent
  useEffect(() => {
    if (lastTopicIndexRef.current !== activeTopicIndex) {
      lastTopicIndexRef.current = activeTopicIndex;
      // Re-initialize active board content for the newly focused topic to prevent cross-topic bleed
      const nextContent = customBoardContent
        ? sanitizeRawBoardData(customBoardContent)
        : (isExplainer || hasActiveDocument) && activeTopicChunkContent
          ? sanitizeRawBoardData(activeTopicChunkContent)
          : "";
      setActiveBoardContent(nextContent);
      setIsBoardTagActive(nextContent.trim() !== "");
      return;
    }
    if (onSyncBoardContent && activeBoardContent !== undefined && activeBoardContent.trim() !== "") {
      onSyncBoardContent(activeTopicIndex, activeBoardContent);
    }
  }, [activeBoardContent, activeTopicIndex, onSyncBoardContent, customBoardContent, isExplainer, hasActiveDocument, activeTopicChunkContent]);

  // Scroll to active topic block when topic index changes
  useEffect(() => {
    if (boardSliceRef.current && activeBlockRef.current) {
      const parent = boardSliceRef.current;
      const child = activeBlockRef.current;
      const scrollOffset = child.offsetTop - parent.offsetTop;

      parent.scrollTo({
        top: Math.max(0, scrollOffset - 24),
        behavior: "smooth"
      });
    }
  }, [activeTopicIndex]);

  const touchImmunityRef = useRef<UserTouchImmunityGuard | null>(null);
  if (!touchImmunityRef.current) {
    touchImmunityRef.current = new UserTouchImmunityGuard(1500);
  }

  // Keep scrolling to match active writing updates if student was near the bottom and not interacting
  useEffect(() => {
    if (boardSliceRef.current) {
      if (touchImmunityRef.current?.isImmune()) {
        return; // Checklist Item 4: Freeze auto-scroll for 1.5s on touch/scroll
      }
      const el = boardSliceRef.current;
      const isAtBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 240;
      if (isAtBottom && activeBoardContent) {
        el.scrollTo({
          top: el.scrollHeight,
          behavior: "smooth"
        });
      }
    }
  }, [activeBoardContent, teachingPhase]);

  const handleScroll = () => {
    touchImmunityRef.current?.recordUserInteraction();
    if (boardSliceRef.current) {
      const el = boardSliceRef.current;
      const isAtBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 180;
      setShowJumpBadge(!isAtBottom);
    }
  };

  const handleUserInteraction = () => {
    touchImmunityRef.current?.recordUserInteraction();
  };

  const handleJumpToActive = () => {
    if (boardSliceRef.current && activeBlockRef.current) {
      const parent = boardSliceRef.current;
      const child = activeBlockRef.current;
      const scrollOffset = child.offsetTop - parent.offsetTop;

      parent.scrollTo({
        top: Math.max(0, scrollOffset - 24),
        behavior: "smooth"
      });
    }
  };

  const triggerBackgroundAutoSave = async (reason: string) => {
    if (!activeBoardContent || activeBoardContent.trim() === "" || activeBoardContent === lastSavedContentRef.current) {
      return;
    }
    lastSavedContentRef.current = activeBoardContent;
    const newDraft = await createAutoSavedDraft(primaryColor, reason);
    if (newDraft) {
      setAutoSavedDrafts(prev => [newDraft, ...prev].slice(0, 5));
    }
  };

  // Class completion trigger
  const lastStateRef = useRef(state);
  useEffect(() => {
    const prev = lastStateRef.current;
    const curr = state;
    lastStateRef.current = state;

    if ((prev === "connected" || prev === "idle") && curr === "disconnected") {
      triggerBackgroundAutoSave("Class Ended (Automatic Save)");
    }
  }, [state, activeBoardContent]);

  // Major section / Phase change complete trigger
  const lastPhaseRef = useRef(teachingPhase);
  useEffect(() => {
    const prev = lastPhaseRef.current;
    const curr = teachingPhase;
    lastPhaseRef.current = teachingPhase;

    if (prev && curr && prev !== curr) {
      if (curr.toLowerCase() === "complete") {
        triggerCelebrationConfetti();
      }
    }
  }, [teachingPhase, activeBoardContent]);

  const fullClassroomReset = () => {
    setActiveBoardContent("");
    setIsBoardTagActive(false);
    if (onClearBoard) {
      onClearBoard();
    }
  };

  return {
    activeBoardContent,
    setActiveBoardContent,
    isBoardTagActive,
    boardSliceRef,
    activeBlockRef,
    showJumpBadge,
    autoSavedDrafts,
    handleScroll,
    handleUserInteraction,
    handleJumpToActive,
    triggerBackgroundAutoSave,
    fullClassroomReset
  };
}
