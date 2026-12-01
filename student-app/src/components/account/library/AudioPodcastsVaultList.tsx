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
  isEnglish?: boolean;
  onPlayPodcast?: (podcast: SavedPodcastItem) => void;
  onDownloadMP3?: (podcast: SavedPodcastItem) => void;
  onDeletePodcast?: (id: string) => void;
}

const SPEED_OPTIONS = [1, 1.25, 1.5, 2] as const;

export const AudioPodcastsVaultList: React.FC<AudioPodcastsVaultListProps> = ({
  podcasts,
  filteredPodcasts,
  searchQuery,
  isEnglish = false,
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
      <div className="border border-dashed border-slate-200/90 rounded-2xl sm:rounded-3xl p-6 sm:p-10 bg-slate-50/70 text-center select-none space-y-3">
        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-200/60 flex items-center justify-center mx-auto shadow-2xs">
          <Headphones className="w-6 h-6 sm:w-7 sm:h-7" />
        </div>
        <div className="space-y-1.5">
          <h3 className="text-sm sm:text-base font-bold text-slate-800">
            {isEnglish ? "No Audio Overviews Saved Yet" : "अभी तक कोई ऑडियो पॉडकास्ट सेव नहीं है"}
          </h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
            {isEnglish
              ? "Podcasts generated in Learning Mode: 'Audio Overview' will automatically save here for offline playback and 1-click MP3 download."
              : "'ऑडियो ओवरव्यू' लर्निंग मोड में बनाए गए पॉडकास्ट्स यहाँ ऑफलाइन सुनने व 1-क्लिक MP3 डाउनलोड के लिए सेव होते हैं।"}
          </p>
        </div>
      </div>
    );
  }

  if (filteredPodcasts.length === 0) {
    return (
      <div className="border border-dashed border-slate-200/90 rounded-2xl sm:rounded-3xl p-6 sm:p-10 bg-slate-50/70 text-center select-none space-y-2">
        <p className="text-sm font-bold text-slate-700">
          {isEnglish ? "No matching audio overviews found" : "कोई ऑडियो पॉडकास्ट नहीं मिला"}
        </p>
        <p className="text-xs text-slate-400">
          {isEnglish
            ? `No episode matched "${searchQuery}". Try clearing search.`
            : `"${searchQuery}" से मेल खाता कोई पॉडकास्ट नहीं मिला। खोज रीसेट करें।`}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4 pb-12 animate-fade-in">
      {filteredPodcasts.map((podcast) => {
        const isCurrentActive = playingId === podcast.id;
        const totalSec = podcast.duration || 180;
        const displayDuration = duration > 0 && isCurrentActive ? duration : totalSec;

        return (
          <div
            key={podcast.id}
            className={`bg-white border rounded-2xl p-3.5 sm:p-4 flex flex-col justify-between gap-3 transition-all group select-none active:scale-[0.99] shadow-2xs ${
              isCurrentActive
                ? "border-indigo-500 ring-2 ring-indigo-500/20 shadow-md bg-indigo-50/20"
                : "border-slate-200/90 hover:border-indigo-300 hover:shadow-xs"
            }`}
          >
            {/* Header: Subject & Date */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span className="flex items-center gap-1 font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-100/90">
                  {podcast.subject || (isEnglish ? "Audio Overview" : "ऑडियो ओवरव्यू")}
                </span>
                <span className="flex items-center gap-1 text-[11px]">
                  <Calendar className="w-3 h-3 text-slate-400" />
                  {typeof podcast.createdAt === "number"
                    ? new Date(podcast.createdAt).toLocaleDateString()
                    : String(podcast.createdAt)}
                </span>
              </div>

              {/* Title */}
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 line-clamp-2 group-hover:text-indigo-600 transition-colors leading-snug">
                {podcast.title || podcast.topicTitle || (isEnglish ? "Classroom Audio Overview" : "कक्षा ऑडियो सारांश")}
              </h4>

              {/* Duration info */}
              {!isCurrentActive && podcast.formattedDuration && (
                <div className="flex items-center gap-1 text-[11px] text-slate-500 font-mono">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span>{podcast.formattedDuration}</span>
                </div>
              )}
            </div>

            {/* Active Inline Audio Player Bar */}
            {isCurrentActive && (
              <div className="p-3 rounded-xl bg-slate-900 text-white space-y-2.5 shadow-inner">
                {/* Scrubbing Bar with Thumb Touch Target */}
                <div className="space-y-1">
                  <input
                    type="range"
                    min={0}
                    max={displayDuration || 100}
                    value={currentTime}
                    onChange={handleSeek}
                    className="w-full h-2 bg-slate-700/90 rounded-lg appearance-none cursor-pointer accent-indigo-400"
                    aria-label={isEnglish ? "Seek audio position" : "ऑडियो आगे-पीछे करें"}
                  />
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-300 font-bold">
                    <span>{formatSeconds(currentTime)}</span>
                    <div className="flex items-center gap-1.5">
                      {isPlaying && (
                        <span className="flex items-center gap-0.5">
                          <span className="w-1 h-2.5 bg-indigo-400 animate-pulse rounded-full" />
                          <span className="w-1 h-3.5 bg-indigo-300 animate-pulse delay-75 rounded-full" />
                          <span className="w-1 h-2 bg-indigo-400 animate-pulse delay-150 rounded-full" />
                          <span className="w-1 h-3 bg-indigo-200 animate-pulse delay-100 rounded-full" />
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
                    className="min-h-[32px] px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-mono font-bold text-indigo-300 border border-slate-700/70 transition cursor-pointer active:scale-95"
                    title={isEnglish ? "Toggle playback speed" : "प्लेबैक स्पीड बदलें"}
                  >
                    {SPEED_OPTIONS[playbackRateIndex]}x
                  </button>

                  {/* Mute toggle */}
                  <button
                    type="button"
                    onClick={handleToggleMute}
                    className="min-h-[32px] min-w-[32px] p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/70 transition cursor-pointer active:scale-95 flex items-center justify-center"
                    title={isMuted ? (isEnglish ? "Unmute" : "अनम्यूट") : (isEnglish ? "Mute" : "म्यूट")}
                    aria-label={isMuted ? "Unmute" : "Mute"}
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
                className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all min-h-[44px] cursor-pointer shadow-xs active:scale-95 ${
                  isCurrentActive && isPlaying
                    ? "bg-amber-600 hover:bg-amber-700 text-white font-extrabold"
                    : "bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold"
                }`}
                aria-label={isCurrentActive && isPlaying ? "Pause audio overview" : "Play audio overview"}
              >
                {isCurrentActive && isPlaying ? (
                  <>
                    <Pause className="w-4 h-4 fill-current" />
                    <span>{isEnglish ? "Pause" : "रोकें"}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    <span>
                      {isCurrentActive
                        ? isEnglish
                          ? "Resume"
                          : "जारी रखें"
                        : isEnglish
                        ? "Listen"
                        : "सुनें"}
                    </span>
                  </>
                )}
              </button>

              {/* Download MP3 */}
              <button
                type="button"
                onClick={(e) => handleDownload(podcast, e)}
                disabled={downloadingId === podcast.id}
                title={isEnglish ? "Download MP3 Audio File" : "MP3 ऑडियो डाउनलोड करें"}
                aria-label={isEnglish ? "Download MP3 Audio File" : "MP3 ऑडियो डाउनलोड करें"}
                className="p-2.5 rounded-xl border border-slate-200/90 hover:border-indigo-300 text-slate-700 hover:text-indigo-700 bg-slate-50 hover:bg-indigo-50/50 transition-all min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer active:scale-95 disabled:opacity-50"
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
                  title={isEnglish ? "Delete Audio Overview" : "ऑडियो सारांश हटाएं"}
                  aria-label={isEnglish ? "Delete Audio Overview" : "ऑडियो सारांश हटाएं"}
                  className="p-2.5 rounded-xl text-slate-400 hover:text-rose-600 bg-slate-50 hover:bg-rose-50 border border-slate-200/80 hover:border-rose-200 transition-all min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer active:scale-95"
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
