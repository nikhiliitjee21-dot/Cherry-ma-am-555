/**
 * usePodcastPlayer.ts
 * Modular hook managing DualVoiceAudioEngine, offline persistence, playback state, and actions
 */
import { useState, useEffect, useRef } from "react";
import { AudioPodcastData, PodcastSegment, PodcastAudioEngineMode, PodcastInterruptionTurn } from "../../types";
import { PodcastPlayerTab } from "./podcastPlayerTypes";
import { usePodcastOfflineSync } from "./hooks/usePodcastOfflineSync";
import { usePodcastAudioEngine } from "./hooks/usePodcastAudioEngine";
import { 
  downloadPodcastTakeawaysAndTranscript, 
  copyPodcastTranscript 
} from "./hooks/podcastExportUtils";

export interface UsePodcastPlayerProps {
  isOpen: boolean;
  onClose: () => void;
  podcast: AudioPodcastData | null;
  onSpeakSegment?: (segment: PodcastSegment, rate: number) => void;
  onStopAudio?: () => void;
  externalAudioPlaying?: boolean;
}

export function usePodcastPlayer({
  isOpen,
  onClose,
  podcast,
  onSpeakSegment,
  onStopAudio,
  externalAudioPlaying,
}: UsePodcastPlayerProps) {
  const [activeTab, setActiveTab] = useState<PodcastPlayerTab>("player");
  const [currentSegmentIndex, setCurrentSegmentIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1.0);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isInterruptOpen, setIsInterruptOpen] = useState<boolean>(false);
  const [interruptionTurns, setInterruptionTurns] = useState<PodcastInterruptionTurn[]>(
    podcast?.interactiveTurns || []
  );

  const transcriptScrollRef = useRef<HTMLDivElement | null>(null);

  // Sub-hook for offline storage and audio download operations
  const {
    isSavedOffline,
    isDownloadingAudio,
    downloadProgress,
    offlineRecord,
    downloadStatusNote,
    setDownloadStatusNote,
    setIsDownloadingAudio,
    setDownloadProgress,
    resetOfflineState,
    initOfflineStatus,
    prepareSeamlessOfflineAudio,
    downloadAudioWav,
    saveOffline,
    deleteOffline,
  } = usePodcastOfflineSync();

  // Sub-hook for DualVoiceAudioEngine lifecycle and playback state
  const {
    voicePair,
    audioMode,
    isSegmentLoading,
    segmentElapsed,
    setSegmentElapsed,
    play: enginePlay,
    pause: enginePause,
    stop: engineStop,
    seekToSegment: engineSeek,
    setRate: engineSetRate,
    setMuted: engineSetMuted,
    loadOfflineAudios: engineLoadOfflineAudios,
    hasOfflineAudios: engineHasOfflineAudios,
    getAudioUrlCache: engineGetAudioUrlCache,
  } = usePodcastAudioEngine({
    podcast,
    isOpen,
    externalAudioPlaying,
    onStopAudio,
    onSegmentChange: (idx) => setCurrentSegmentIndex(idx),
    onPlaybackEnd: () => setIsPlaying(false),
  });

  useEffect(() => {
    if (externalAudioPlaying !== undefined) {
      setIsPlaying(externalAudioPlaying);
    }
  }, [externalAudioPlaying]);

  useEffect(() => {
    if (isOpen && podcast) {
      setCurrentSegmentIndex(0);
      setIsPlaying(false);
      setIsInterruptOpen(false);
      setInterruptionTurns(podcast.interactiveTurns || []);
      setActiveTab("player");
      resetOfflineState();

      initOfflineStatus(podcast.id, (audios) => {
        engineLoadOfflineAudios(audios);
      });
    } else if (!isOpen) {
      setIsPlaying(false);
      setIsInterruptOpen(false);
    }
  }, [isOpen, podcast?.id]);

  const currentSegment: PodcastSegment | undefined =
    podcast?.segments && podcast.segments[currentSegmentIndex];
  const totalSegments = podcast?.segments?.length || 0;

  const currentSegmentDuration = currentSegment
    ? Math.max(3, Math.round((Math.max(4, Math.round((currentSegment.text.trim().split(/\s+/).length / 140) * 60)) / playbackSpeed)))
    : 8;

  useEffect(() => {
    if (activeTab === "transcript" && transcriptScrollRef.current) {
      const activeEl = transcriptScrollRef.current.querySelector(
        `[data-segment-idx="${currentSegmentIndex}"]`
      );
      if (activeEl) {
        activeEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }
  }, [currentSegmentIndex, activeTab]);

  const handleTogglePlay = async () => {
    if (isPlaying) {
      setIsPlaying(false);
      enginePause();
      if (onStopAudio) onStopAudio();
    } else {
      if (!isSavedOffline && !engineHasOfflineAudios()) {
        if (podcast) {
          await prepareSeamlessOfflineAudio(podcast, (audios) => {
            engineLoadOfflineAudios(audios);
          });
        }
      }

      setIsPlaying(true);
      enginePlay();
      if (onSpeakSegment && currentSegment && !isMuted) {
        onSpeakSegment(currentSegment, playbackSpeed);
      }
    }
  };

  const handleNextSegment = () => {
    if (currentSegmentIndex < totalSegments - 1) {
      const nextIdx = currentSegmentIndex + 1;
      setCurrentSegmentIndex(nextIdx);
      setSegmentElapsed(0);
      engineSeek(nextIdx);
    }
  };

  const handlePrevSegment = () => {
    const prevIdx = Math.max(0, currentSegmentIndex - 1);
    setCurrentSegmentIndex(prevIdx);
    setSegmentElapsed(0);
    engineSeek(prevIdx);
  };

  const handleRewind10 = () => {
    const targetIdx = Math.max(0, currentSegmentIndex - 1);
    setCurrentSegmentIndex(targetIdx);
    setSegmentElapsed(0);
    engineSeek(targetIdx);
  };

  const handleForward10 = () => {
    const targetIdx = Math.min(totalSegments - 1, currentSegmentIndex + 1);
    setCurrentSegmentIndex(targetIdx);
    setSegmentElapsed(0);
    engineSeek(targetIdx);
  };

  const cycleSpeed = () => {
    const speeds = [0.9, 1.0, 1.25, 1.5, 2.0];
    const nextIdx = (speeds.indexOf(playbackSpeed) + 1) % speeds.length;
    const nextSpeed = speeds[nextIdx];
    setPlaybackSpeed(nextSpeed);
    engineSetRate(nextSpeed);
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    engineSetMuted(nextMuted);
  };

  const handleSelectSegment = async (idx: number) => {
    setCurrentSegmentIndex(idx);
    setSegmentElapsed(0);
    if (!isSavedOffline && !engineHasOfflineAudios()) {
      if (podcast) {
        setIsDownloadingAudio(true);
        setDownloadStatusNote("🎙️ Preparing 24kHz Seamless Audio...");
        await prepareSeamlessOfflineAudio(podcast, (audios) => {
          engineLoadOfflineAudios(audios);
        });
        setIsDownloadingAudio(false);
        setDownloadProgress(null);
      }
    }
    setIsPlaying(true);
    engineSeek(idx);
  };

  const handleCloseModal = () => {
    engineStop();
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
    if (onStopAudio) onStopAudio();
    onClose();
  };

  const handleCopyTranscript = () => {
    if (!podcast) return;
    copyPodcastTranscript({ ...podcast, interactiveTurns: interruptionTurns }, () => {
      setCopiedId("full");
      setTimeout(() => setCopiedId(null), 2000);
    });
  };

  const handleDownloadTakeawaysAndTranscript = () => {
    if (!podcast) return;
    downloadPodcastTakeawaysAndTranscript({ ...podcast, interactiveTurns: interruptionTurns });
  };

  const handleDownloadAudioWav = async () => {
    if (!podcast) return;
    const existingAudios = engineGetAudioUrlCache();
    await downloadAudioWav({ ...podcast, interactiveTurns: interruptionTurns }, existingAudios);
  };

  const handleSaveOffline = async () => {
    if (!podcast) return;
    const existingAudios = engineGetAudioUrlCache();
    await saveOffline({ ...podcast, interactiveTurns: interruptionTurns }, existingAudios, (audios) => {
      engineLoadOfflineAudios(audios);
    });
  };

  const handleDeleteOffline = async () => {
    if (!podcast) return;
    await deleteOffline(podcast.id);
  };

  const [isSubmittingDoubt, setIsSubmittingDoubt] = useState<boolean>(false);
  const [activeDoubtNotice, setActiveDoubtNotice] = useState<string | null>(null);

  const handleOpenInterrupt = () => {
    if (isPlaying) {
      enginePause();
      setIsPlaying(false);
    }
    setIsInterruptOpen(true);
  };

  const handleCloseInterrupt = () => {
    setIsInterruptOpen(false);
  };

  const handleResumePlayback = () => {
    setIsInterruptOpen(false);
    enginePlay();
    setIsPlaying(true);
  };

  const handleSubmitDoubt = async (doubtText: string) => {
    setIsSubmittingDoubt(true);
    const newTurn: PodcastInterruptionTurn = {
      id: `turn_${Date.now()}`,
      question: doubtText,
      answer: `Thanks for asking! Let me break that down for you.`,
      speaker: "student",
      timestamp: Date.now(),
    };
    setInterruptionTurns((prev) => [...prev, newTurn]);
    setIsSubmittingDoubt(false);
    setIsInterruptOpen(false);
  };

  const progressPercent =
    totalSegments > 0
      ? Math.min(100, Math.round(((currentSegmentIndex + segmentElapsed / currentSegmentDuration) / totalSegments) * 100))
      : 0;

  return {
    activeTab,
    setActiveTab,
    currentSegmentIndex,
    isPlaying,
    playbackSpeed,
    isMuted,
    copiedId,
    voicePair,
    audioMode,
    isSegmentLoading,
    isSavedOffline,
    isDownloadingAudio,
    downloadProgress,
    offlineRecord,
    downloadStatusNote,
    currentSegment,
    totalSegments,
    progressPercent,
    transcriptScrollRef,
    isInterruptOpen,
    interruptionTurns,
    setInterruptionTurns,
    isSubmittingDoubt,
    activeDoubtNotice,
    handleSubmitDoubt,
    handleOpenInterrupt,
    handleCloseInterrupt,
    handleResumePlayback,
    handleTogglePlay,
    handleNextSegment,
    handlePrevSegment,
    handleRewind10,
    handleForward10,
    cycleSpeed,
    handleToggleMute,
    handleSelectSegment,
    handleCloseModal,
    handleCopyTranscript,
    handleDownloadTakeawaysAndTranscript,
    handleDownloadAudioWav,
    handleSaveOffline,
    handleDeleteOffline,
  };
}
