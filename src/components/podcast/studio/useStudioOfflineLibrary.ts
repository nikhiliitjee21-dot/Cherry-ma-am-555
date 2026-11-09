import React, { useState, useEffect } from "react";
import { AudioPodcastData } from "../../../types";
import { getSavedPodcasts } from "../../../services/podcastService";
import {
  getAllOfflinePodcasts,
  deleteOfflinePodcast,
  downloadAudioBlobAsFile,
  OfflinePodcastRecord,
} from "../../../utils/offlineAudioStorage";
import { LibraryTabType } from "./studioTypes";

export interface UseStudioOfflineLibraryOptions {
  generatedPodcast: AudioPodcastData | null;
  addToast: (message: string, type: "info" | "success" | "error") => void;
}

export function useStudioOfflineLibrary({
  generatedPodcast,
  addToast,
}: UseStudioOfflineLibraryOptions) {
  const [savedEpisodes, setSavedEpisodes] = useState<AudioPodcastData[]>([]);
  const [offlineEpisodes, setOfflineEpisodes] = useState<OfflinePodcastRecord[]>([]);
  const [activeLibraryTab, setActiveLibraryTab] = useState<LibraryTabType>("recent");

  useEffect(() => {
    try {
      const existing = getSavedPodcasts();
      setSavedEpisodes(existing);
    } catch (e) {
      console.warn("Could not read saved podcasts:", e);
    }

    getAllOfflinePodcasts()
      .then((records) => setOfflineEpisodes(records))
      .catch((e) => console.warn("Could not read offline podcasts:", e));
  }, [generatedPodcast]);

  const refreshOfflineLibrary = async () => {
    try {
      const records = await getAllOfflinePodcasts();
      setOfflineEpisodes(records);
    } catch (e) {
      console.warn("Could not refresh offline podcasts:", e);
    }
  };

  const handleDeleteOfflineRecord = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await deleteOfflinePodcast(id);
      addToast("Episode removed from offline storage", "info");
      refreshOfflineLibrary();
    } catch {
      addToast("Could not remove offline podcast", "error");
    }
  };

  const handleDownloadOfflineRecordWav = (record: OfflinePodcastRecord, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const safeTopic = (record.topic || "Audio_Podcast").replace(/[^a-zA-Z0-9_\-\u0900-\u097F]/g, "_");
      downloadAudioBlobAsFile(record.audioBlob, `${safeTopic}_CherryAI.wav`);
      addToast("Audio download started! (.wav)", "success");
    } catch {
      addToast("Download failed", "error");
    }
  };

  return {
    savedEpisodes,
    offlineEpisodes,
    activeLibraryTab,
    setActiveLibraryTab,
    refreshOfflineLibrary,
    handleDeleteOfflineRecord,
    handleDownloadOfflineRecordWav,
  };
}
