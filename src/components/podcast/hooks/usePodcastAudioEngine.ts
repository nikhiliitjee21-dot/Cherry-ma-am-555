import { useState, useEffect, useRef } from "react";
import { AudioPodcastData, PodcastSegment, PodcastAudioEngineMode } from "../../../types";
import { DualVoiceAudioEngine, VoicePair } from "../../../utils/dualVoiceAudioEngine";

interface UsePodcastAudioEngineOptions {
  podcast: AudioPodcastData | null;
  isOpen: boolean;
  externalAudioPlaying?: boolean;
  onStopAudio?: () => void;
  onSegmentChange: (idx: number) => void;
  onPlaybackEnd: () => void;
}

export function usePodcastAudioEngine({
  podcast,
  isOpen,
  externalAudioPlaying,
  onStopAudio,
  onSegmentChange,
  onPlaybackEnd,
}: UsePodcastAudioEngineOptions) {
  const [voicePair, setVoicePair] = useState<VoicePair | null>(null);
  const [audioMode, setAudioMode] = useState<PodcastAudioEngineMode>("ai_studio");
  const [isSegmentLoading, setIsSegmentLoading] = useState<boolean>(false);
  const [segmentElapsed, setSegmentElapsed] = useState<number>(0);

  const audioEngineRef = useRef<DualVoiceAudioEngine | null>(null);

  useEffect(() => {
    const engine = new DualVoiceAudioEngine({
      onSegmentStart: (idx, _seg) => {
        onSegmentChange(idx);
        setSegmentElapsed(0);
        setIsSegmentLoading(false);
      },
      onProgress: (segElapsed, _totalElapsed, _progressPct) => {
        setSegmentElapsed(segElapsed);
      },
      onPlaybackComplete: () => {
        setIsSegmentLoading(false);
        onPlaybackEnd();
        if (onStopAudio) onStopAudio();
      },
      onVoicesReady: (pair) => setVoicePair(pair),
      onAudioModeChange: (mode) => setAudioMode(mode),
      onSegmentLoading: (_idx, isLoading) => setIsSegmentLoading(isLoading),
    });

    audioEngineRef.current = engine;
    const initialVoices = engine.resolveVoicePair(podcast?.language || "Hinglish");
    setVoicePair(initialVoices);

    return () => {
      engine.stop();
    };
  }, []);

  useEffect(() => {
    if (externalAudioPlaying !== undefined && !externalAudioPlaying && audioEngineRef.current) {
      audioEngineRef.current.pause();
    }
  }, [externalAudioPlaying]);

  useEffect(() => {
    if (isOpen && podcast) {
      setSegmentElapsed(0);
      if (audioEngineRef.current) {
        audioEngineRef.current.loadPodcast(podcast);
        const resolved = audioEngineRef.current.resolveVoicePair(podcast.language);
        setVoicePair(resolved);
        audioEngineRef.current.prefetchAhead(-1, 2);
      }
    } else if (!isOpen && audioEngineRef.current) {
      audioEngineRef.current.stop();
    }
  }, [isOpen, podcast?.id]);

  return {
    audioEngineRef,
    voicePair,
    audioMode,
    isSegmentLoading,
    segmentElapsed,
    setSegmentElapsed,
    play: () => audioEngineRef.current?.play(),
    pause: () => audioEngineRef.current?.pause(),
    stop: () => audioEngineRef.current?.stop(),
    seekToSegment: (idx: number) => audioEngineRef.current?.seekToSegment(idx),
    setRate: (rate: number) => audioEngineRef.current?.setRate(rate),
    setMuted: (muted: boolean) => audioEngineRef.current?.setMuted(muted),
    loadOfflineAudios: (audios: Record<number, string>) => audioEngineRef.current?.loadOfflineAudios(audios),
    hasOfflineAudios: () => audioEngineRef.current?.hasOfflineAudios() || false,
    getAudioUrlCache: () => audioEngineRef.current?.getAudioUrlCache(),
  };
}
