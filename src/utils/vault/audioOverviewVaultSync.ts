/**
 * audioOverviewVaultSync.ts
 * Manages storage, syncing, and retrieval of audio generated specifically
 * in the "Audio Overview" Learning Mode for the Classroom Media Vault.
 */
import { AudioPodcastData } from "../../types";
import { getSavedPodcasts, savePodcastLocally } from "../../services/podcastService";
import { getAllOfflinePodcastsSync, deleteOfflinePodcast } from "../storage/offlineAudioStorage";
import { SavedPodcastItem } from "../../components/account/library/libraryTypes";

const AUDIO_OVERVIEW_VAULT_EVENT = "cherry_audio_overview_updated";

/**
 * Formats duration in seconds to a friendly "M:SS" or "X mins" string
 */
export function formatAudioDuration(seconds?: number): string {
  if (!seconds || seconds <= 0) return "2-3 mins";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  if (mins === 0) return `${secs}s`;
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

/**
 * Loads all podcasts generated from the "Audio Overview" learning mode
 */
export function loadAudioOverviewVaultPodcasts(): SavedPodcastItem[] {
  try {
    const savedPodcasts = getSavedPodcasts();
    const offlineRecords = getAllOfflinePodcastsSync();

    // Map saved podcasts from Audio Overview
    const vaultItems: SavedPodcastItem[] = [];
    const seenIds = new Set<string>();

    // 1. Process local saved episodes from Audio Overview
    savedPodcasts.forEach((p: AudioPodcastData) => {
      if (!p || !p.id) return;
      seenIds.add(p.id);

      const durationSec = p.totalDurationSec || (p.dialogueScript ? p.dialogueScript.length * 8 : 180);
      vaultItems.push({
        id: p.id,
        title: p.topicTitle || "Audio Overview Lesson",
        topicTitle: p.topicTitle,
        subject: p.subject || "Classroom Lecture",
        grade: p.grade || "Class 10",
        audioUrl: p.audioUrl,
        duration: durationSec,
        formattedDuration: formatAudioDuration(durationSec),
        createdAt: p.createdAt || Date.now(),
      });
    });

    // 2. Merge any offline audio records from Audio Overview
    offlineRecords.forEach((rec) => {
      if (!rec || seenIds.has(rec.id) || seenIds.has(rec.podcast?.id)) return;
      const p: Partial<AudioPodcastData> = rec.podcast || {};
      const id = rec.id || p.id || `offline_${Date.now()}`;
      seenIds.add(id);

      const durationSec = rec.durationSeconds || p.totalDurationSec || 180;
      vaultItems.push({
        id,
        title: rec.title || rec.topic || p.topicTitle || "Audio Overview Lesson",
        topicTitle: rec.topic || p.topicTitle,
        subject: p.subject || "Classroom Lecture",
        grade: p.grade || "Class 10",
        audioUrl: p.audioUrl,
        duration: durationSec,
        formattedDuration: formatAudioDuration(durationSec),
        createdAt: rec.downloadedAt || p.createdAt || Date.now(),
      });
    });

    // Sort newest first
    return vaultItems.sort((a, b) => {
      const timeA = typeof a.createdAt === "number" ? a.createdAt : new Date(a.createdAt).getTime();
      const timeB = typeof b.createdAt === "number" ? b.createdAt : new Date(b.createdAt).getTime();
      return timeB - timeA;
    });
  } catch (err) {
    console.warn("Failed to load Audio Overview vault podcasts:", err);
    return [];
  }
}

/**
 * Deletes an Audio Overview podcast from vault storage
 */
export async function deleteAudioOverviewPodcastFromVault(id: string): Promise<void> {
  try {
    // 1. Remove from cherry_saved_podcasts
    const existing = getSavedPodcasts();
    const filtered = existing.filter((p) => p.id !== id);
    localStorage.setItem("cherry_saved_podcasts", JSON.stringify(filtered));

    // 2. Remove from offline storage if present
    await deleteOfflinePodcast(id);

    // Notify listeners to update UI
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent(AUDIO_OVERVIEW_VAULT_EVENT, { detail: { deletedId: id } }));
    }
  } catch (err) {
    console.error("Failed to delete Audio Overview podcast:", err);
  }
}

/**
 * Saves a newly generated Audio Overview podcast into the Media Vault
 */
export function registerAudioOverviewInVault(podcast: AudioPodcastData): void {
  try {
    savePodcastLocally(podcast);
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent(AUDIO_OVERVIEW_VAULT_EVENT, { detail: { podcast } }));
    }
  } catch (err) {
    console.warn("Failed to register Audio Overview in vault:", err);
  }
}

/**
 * React hook to subscribe to Audio Overview podcasts for the Media Vault
 */
export function useAudioOverviewVaultList() {
  const [podcasts, setPodcasts] = React.useState<SavedPodcastItem[]>(() => loadAudioOverviewVaultPodcasts());

  const reloadPodcasts = React.useCallback(() => {
    setPodcasts(loadAudioOverviewVaultPodcasts());
  }, []);

  React.useEffect(() => {
    reloadPodcasts();

    const handleStorageOrCustom = () => reloadPodcasts();
    if (typeof window !== "undefined") {
      window.addEventListener("storage", handleStorageOrCustom);
      window.addEventListener(AUDIO_OVERVIEW_VAULT_EVENT, handleStorageOrCustom);
    }
    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("storage", handleStorageOrCustom);
        window.removeEventListener(AUDIO_OVERVIEW_VAULT_EVENT, handleStorageOrCustom);
      }
    };
  }, [reloadPodcasts]);

  const handleDelete = React.useCallback(async (id: string) => {
    await deleteAudioOverviewPodcastFromVault(id);
    reloadPodcasts();
  }, [reloadPodcasts]);

  return {
    podcasts,
    reloadPodcasts,
    handleDelete,
  };
}
import React from "react";
