import { useState } from "react";
import { AudioPodcastData } from "../../../types";
import {
  isPodcastSavedOffline,
  getOfflinePodcast,
  deleteOfflinePodcast,
  downloadAndSavePodcastForOffline,
  PodcastDownloadProgress,
  OfflinePodcastRecord,
} from "../../../utils/offlineAudioStorage";

export function usePodcastOfflineSync() {
  const [isSavedOffline, setIsSavedOffline] = useState<boolean>(false);
  const [isDownloadingAudio, setIsDownloadingAudio] = useState<boolean>(false);
  const [downloadProgress, setDownloadProgress] = useState<PodcastDownloadProgress | null>(null);
  const [offlineRecord, setOfflineRecord] = useState<OfflinePodcastRecord | null>(null);
  const [downloadStatusNote, setDownloadStatusNote] = useState<string | null>(null);

  const resetOfflineState = () => {
    setDownloadProgress(null);
    setDownloadStatusNote(null);
  };

  const initOfflineStatus = async (
    podcastId: string,
    onLoadAudios?: (audios: Record<number, string>) => void
  ) => {
    try {
      const saved = await isPodcastSavedOffline(podcastId);
      setIsSavedOffline(saved);
      if (saved) {
        const rec = await getOfflinePodcast(podcastId);
        if (rec) {
          setOfflineRecord(rec);
          if (rec.segmentAudios && onLoadAudios) {
            onLoadAudios(rec.segmentAudios);
          }
        }
      }
    } catch {
      setIsSavedOffline(false);
    }
  };

  const prepareSeamlessOfflineAudio = async (
    podcast: AudioPodcastData,
    onLoadAudios?: (audios: Record<number, string>) => void
  ) => {
    setIsDownloadingAudio(true);
    setDownloadStatusNote("🎙️ Preparing 24kHz Seamless Audio (Zero Gap)...");
    try {
      const { offlineRecord: rec } = await downloadAndSavePodcastForOffline(podcast, {
        triggerFileDownload: false,
        onProgress: (p) => setDownloadProgress(p),
      });
      setIsSavedOffline(true);
      setOfflineRecord(rec);
      if (rec.segmentAudios && onLoadAudios) {
        onLoadAudios(rec.segmentAudios);
      }
      setIsDownloadingAudio(false);
      setDownloadProgress(null);
      setDownloadStatusNote("✓ 24kHz Seamless Audio Ready!");
      return true;
    } catch (err) {
      console.warn("[usePodcastOfflineSync] Seamless prep notice:", err);
      setIsDownloadingAudio(false);
      setDownloadProgress(null);
      return false;
    }
  };

  const downloadAudioWav = async (
    podcast: AudioPodcastData,
    existingAudios?: Record<number, string>
  ) => {
    if (isDownloadingAudio) return;
    setIsDownloadingAudio(true);
    setDownloadStatusNote("Preparing Real Human Voice .wav audio...");
    try {
      await downloadAndSavePodcastForOffline(podcast, {
        existingSegmentAudios: existingAudios,
        triggerFileDownload: true,
        onProgress: (p) => setDownloadProgress(p),
      });
      setIsSavedOffline(true);
      setDownloadStatusNote("✓ Audio downloaded to device & saved offline!");
      setTimeout(() => setDownloadStatusNote(null), 4000);
    } catch (err) {
      console.error("[usePodcastOfflineSync] Download error:", err);
      setDownloadStatusNote("Download error. Please try again.");
      setTimeout(() => setDownloadStatusNote(null), 4000);
    } finally {
      setIsDownloadingAudio(false);
      setDownloadProgress(null);
    }
  };

  const saveOffline = async (
    podcast: AudioPodcastData,
    existingAudios?: Record<number, string>,
    onLoadAudios?: (audios: Record<number, string>) => void
  ) => {
    if (isDownloadingAudio) return;
    setIsDownloadingAudio(true);
    setDownloadStatusNote("Saving podcast audio to local device storage...");
    try {
      const { offlineRecord: savedRecord } = await downloadAndSavePodcastForOffline(podcast, {
        existingSegmentAudios: existingAudios,
        triggerFileDownload: false,
        onProgress: (p) => setDownloadProgress(p),
      });
      setIsSavedOffline(true);
      setOfflineRecord(savedRecord);
      if (savedRecord.segmentAudios && onLoadAudios) {
        onLoadAudios(savedRecord.segmentAudios);
      }
      setDownloadStatusNote("✓ Saved for Offline Play! (बिना इंटरनेट सुन सकते हैं)");
      setTimeout(() => setDownloadStatusNote(null), 4000);
    } catch (err) {
      console.error("[usePodcastOfflineSync] Save offline error:", err);
      setDownloadStatusNote("Could not save offline. Please check storage.");
      setTimeout(() => setDownloadStatusNote(null), 4000);
    } finally {
      setIsDownloadingAudio(false);
      setDownloadProgress(null);
    }
  };

  const deleteOffline = async (podcastId: string) => {
    try {
      await deleteOfflinePodcast(podcastId);
      setIsSavedOffline(false);
      setOfflineRecord(null);
      setDownloadStatusNote("Removed from offline storage.");
      setTimeout(() => setDownloadStatusNote(null), 2500);
    } catch (err) {
      console.error("[usePodcastOfflineSync] Delete offline error:", err);
    }
  };

  return {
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
  };
}
