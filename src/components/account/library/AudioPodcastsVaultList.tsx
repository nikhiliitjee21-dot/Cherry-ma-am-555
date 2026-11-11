import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  Headphones,
  Download,
  Play,
  Pause,
  Calendar,
  Clock,
  Trash2,
  Volume2,
  VolumeX,
  Loader2,
} from "lucide-react";
import { SavedPodcastItem } from "./libraryTypes";
import { getOfflinePodcast } from "../../../utils/storage/offlineAudioStorage";
import { downloadPodcastAudioFile } from "../../../utils/vault/audioOverviewVaultSync";

interface AudioPodcastsVaultListProps {
  podcasts: SavedPodcastItem[];
  filteredPodcasts: SavedPodcastItem[];
  searchQuery: string;
  onPlayPodcast?: (podcast: SavedPodcastItem) => void;
  onDownloadMP3?: (podcast: SavedPodcastItem) => void;
  onDeletePodcast?: (id: string) => void;
}

const SPEED_OPTIONS = [1, 1.25, 1.5, 2] as const;

export const AudioPodcastsVaultList: React.FC<AudioPodcastsVaultListProps> = ({
  podcasts,
  filteredPodcasts,
  searchQuery,
  onDownloadMP3,
  onDeletePodcast,
}) => {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [playbackRateIndex, setPlaybackRateIndex] = useState<number>(0);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleDownload = async (podcast: SavedPodcastItem, e: React.MouseEvent) => {
    e.stopPropagation();
    if (onDownloadMP3) {
      onDownloadMP3(podcast);
      return;
    }

    setDownloadingId(podcast.id);
    try {
      await downloadPodcastAudioFile(podcast);
    } catch (err) {
      console.error("Audio download error:", err);
    } finally {
      setDownloadingId(null);
    }
  };

  // Stop audio on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
      }
    };
  }, []);

  const formatSeconds = (sec: number): string => {
    if (isNaN(sec) || sec <= 0) return "0:00";
    const mins = Math.floor(sec / 60);
    const secs = Math.floor(sec % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const handleTogglePlay = useCallback(
    async (podcast: SavedPodcastItem) => {
      // Toggle if already playing this podcast
      if (playingId === podcast.id && audioRef.current) {
        if (isPlaying) {
          audioRef.current.pause();
          setIsPlaying(false);
        } else {
          audioRef.current.play().catch(console.warn);
          setIsPlaying(true);
        }
        return;
      }

      // Stop previous audio
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
      }

      let sourceUrl = podcast.audioUrl;

      // If no direct audioUrl, attempt to retrieve offline blob
      if (!sourceUrl) {
        try {
          const offlineRec = await getOfflinePodcast(podcast.id);
          if (offlineRec?.fullBlob || offlineRec?.audioBlob) {
            const blob = offlineRec.fullBlob || offlineRec.audioBlob;
            sourceUrl = URL.createObjectURL(blob);
          } else if (offlineRec?.segmentAudios) {
            // Use first segment audio as fallback
            const keys = Object.keys(offlineRec.segmentAudios);
            if (keys.length > 0) {
              sourceUrl = offlineRec.segmentAudios[Number(keys[0])];
            }
          }
        } catch (e) {
          console.warn("Could not load offline blob for player:", e);
        }
      }

      if (!sourceUrl) {
        alert("Audio source unavailable for this episode. Try generating a new overview.");
        return;
      }

      const audio = new Audio(sourceUrl);
      audio.playbackRate = SPEED_OPTIONS[playbackRateIndex];
      audio.muted = isMuted;

      audio.ontimeupdate = () => {
        setCurrentTime(audio.currentTime);
      };

      audio.onloadedmetadata = () => {
        setDuration(audio.duration || podcast.duration || 0);
      };

      audio.onended = () => {
        setIsPlaying(false);
        setCurrentTime(0);
      };

      audio.onerror = () => {
        setIsPlaying(false);
      };

      audioRef.current = audio;
      setPlayingId(podcast.id);
      setIsPlaying(true);

      audio.play().catch((err) => {
        console.warn("Audio play interrupted:", err);
        setIsPlaying(false);
      });
    },
    [playingId, isPlaying, playbackRateIndex, isMuted]
  );

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    setCurrentTime(newTime);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
    }
  };

  const handleCycleSpeed = () => {
    const nextIdx = (playbackRateIndex + 1) % SPEED_OPTIONS.length;
    setPlaybackRateIndex(nextIdx);
    if (audioRef.current) {
      audioRef.current.playbackRate = SPEED_OPTIONS[nextIdx];
    }
  };

  const handleToggleMute = () => {
    const newMuted = !isMuted;
    setIsMuted(newMuted);
    if (audioRef.current) {
      audioRef.current.muted = newMuted;
    }
  };

  if (!podcasts || podcasts.length === 0) {
    return (
      <div className="border border-dashed border-slate-200 rounded-3xl p-10 bg-slate-50/60 text-center select-none space-y-3.5">
        <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-200/60 flex items-center justify-center mx-auto shadow-2xs">
          <Headphones className="w-7 h-7" />
        </div>
        <div className="space-y-1.5">
          <h3 className="text-base font-bold text-slate-800">No Audio Overviews Saved Yet</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
            Podcasts generated in Learning Mode: <strong>"Audio Overview"</strong> will automatically save here for offline playback and 1-click MP3 download.
          </p>
        </div>
      </div>
    );
  }

  if (filteredPodcasts.length === 0) {
    return (
      <div className="border border-dashed border-slate-200 rounded-3xl p-10 bg-slate-50/60 text-center select-none space-y-2">
        <p className="text-sm font-bold text-slate-700">No matching audio overviews found</p>
        <p className="text-xs text-slate-400">
          No episode matched "{searchQuery}". Try clearing search.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pb-12 animate-fade-in">
      {filteredPodcasts.map((podcast) => {
        const isCurrentActive = playingId === podcast.id;
        const totalSec = podcast.duration || 180;
        const displayDuration = duration > 0 && isCurrentActive ? duration : totalSec;

        return (
          <div
            key={podcast.id}
            className={`bg-white border rounded-2xl p-4 flex flex-col justify-between gap-3 transition-all group ${
              isCurrentActive
                ? "border-indigo-500 ring-2 ring-indigo-500/10 shadow-md"
                : "border-slate-200/90 hover:border-indigo-300 hover:shadow-xs"
            }`}
          >
            {/* Header: Subject & Date */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span className="flex items-center gap-1 font-semibold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
                  {podcast.subject || "Audio Overview"}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-slate-400" />
                  {typeof podcast.createdAt === "number"
                    ? new Date(podcast.createdAt).toLocaleDateString()
                    : String(podcast.createdAt)}
                </span>
              </div>

              {/* Title */}
              <h4 className="text-sm font-bold text-slate-900 line-clamp-2 group-hover:text-indigo-600 transition-colors">
                {podcast.title || podcast.topicTitle || "Classroom Audio Overview"}
              </h4>

              {/* Duration info */}
              {!isCurrentActive && podcast.formattedDuration && (
                <div className="flex items-center gap-1 text-xs text-slate-500">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span>{podcast.formattedDuration}</span>
                </div>
              )}
            </div>

            {/* Active Inline Audio Player Bar */}
            {isCurrentActive && (
              <div className="p-3 rounded-xl bg-slate-900 text-white space-y-2 shadow-inner">
                {/* Scrubbing Bar */}
                <div className="space-y-1">
                  <input
                    type="range"
                    min={0}
                    max={displayDuration || 100}
                    value={currentTime}
                    onChange={handleSeek}
                    className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-400"
                    aria-label="Seek audio position"
                  />
                  <div className="flex items-center justify-between text-[10.5px] font-mono text-slate-400">
                    <span>{formatSeconds(currentTime)}</span>
                    <div className="flex items-center gap-1">
                      {isPlaying && (
                        <span className="flex items-center gap-0.5">
                          <span className="w-1 h-2.5 bg-indigo-400 animate-pulse rounded-full" />
                          <span className="w-1 h-3.5 bg-indigo-300 animate-pulse delay-75 rounded-full" />
                          <span className="w-1 h-2 bg-indigo-400 animate-pulse delay-150 rounded-full" />
                        </span>
                      )}
                      <span>{formatSeconds(displayDuration)}</span>
                    </div>
                  </div>
                </div>

                {/* Player Controls Sub-row */}
                <div className="flex items-center justify-between pt-1 border-t border-slate-800 text-xs">
                  {/* Speed toggle */}
                  <button
                    type="button"
                    onClick={handleCycleSpeed}
                    className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-[11px] font-mono font-bold text-indigo-300 transition cursor-pointer"
                    title="Toggle playback speed"
                  >
                    {SPEED_OPTIONS[playbackRateIndex]}x
                  </button>

                  {/* Mute toggle */}
                  <button
                    type="button"
                    onClick={handleToggleMute}
                    className="p-1 rounded text-slate-400 hover:text-white transition cursor-pointer"
                    title={isMuted ? "Unmute" : "Mute"}
                  >
                    {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            )}

            {/* Bottom Actions Bar (>=44px touch targets) */}
            <div className="pt-2 border-t border-slate-100 flex items-center gap-2">
              {/* Play / Pause Toggle Button */}
              <button
                type="button"
                onClick={() => handleTogglePlay(podcast)}
                className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all min-h-[44px] cursor-pointer shadow-xs ${
                  isCurrentActive && isPlaying
                    ? "bg-amber-600 hover:bg-amber-700 text-white"
                    : "bg-indigo-600 hover:bg-indigo-700 text-white"
                }`}
                aria-label={isCurrentActive && isPlaying ? "Pause audio overview" : "Play audio overview"}
              >
                {isCurrentActive && isPlaying ? (
                  <>
                    <Pause className="w-4 h-4 fill-current" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    <span>{isCurrentActive ? "Resume" : "Listen"}</span>
                  </>
                )}
              </button>

              {/* Download MP3 */}
              <button
                type="button"
                onClick={(e) => handleDownload(podcast, e)}
                disabled={downloadingId === podcast.id}
                title="Download MP3 Audio File"
                className="p-2.5 rounded-xl border border-slate-200 hover:border-indigo-300 text-slate-600 hover:text-indigo-600 hover:bg-indigo-50/50 transition-all min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer disabled:opacity-50"
              >
                {downloadingId === podcast.id ? (
                  <Loader2 className="w-4 h-4 animate-spin text-indigo-600" />
                ) : (
                  <Download className="w-4 h-4" />
                )}
              </button>

              {/* Delete Podcast */}
              {onDeletePodcast && (
                <button
                  type="button"
                  onClick={() => onDeletePodcast(podcast.id)}
                  title="Delete Audio Overview"
                  className="p-2.5 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 border border-slate-200/80 hover:border-rose-200 transition-all min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
