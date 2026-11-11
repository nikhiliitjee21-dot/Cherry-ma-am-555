/**
 * AccountBooksLibraryView.tsx
 * Classroom Media Vault Orchestrator:
 * 1. Blackboard Lecture Screenshots (with PDF/Image Download)
 * 2. Audio Podcasts (with MP3 Download)
 * Strict < 100 LOC, modular, accessible & clean.
 */
import React, { useState, useMemo } from "react";
import {
  AccountBooksLibraryViewProps,
  MediaVaultTab,
  SavedPodcastItem,
  MediaVaultHeader,
  SnapshotsGridList,
  AudioPodcastsVaultList,
} from "./library";

export const AccountBooksLibraryView: React.FC<AccountBooksLibraryViewProps> = ({
  studentName,
  grade,
  board,
  subject,
  snapshots = [],
  onOpenSnapshotModal,
  onDeleteSnapshot,
}) => {
  const [activeTab, setActiveTab] = useState<MediaVaultTab>("screenshots");
  const [searchQuery, setSearchQuery] = useState("");

  // Saved audio podcasts loaded from session/localStorage
  const [savedPodcasts] = useState<SavedPodcastItem[]>(() => {
    try {
      const raw =
        typeof window !== "undefined"
          ? localStorage.getItem("cherry_saved_podcasts")
          : null;
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const q = searchQuery.toLowerCase().trim();

  // Filtered Screenshots
  const filteredSnapshots = useMemo(() => {
    if (!snapshots) return [];
    if (!q) return snapshots;
    return snapshots.filter(
      (s) =>
        (s.topicTitle && s.topicTitle.toLowerCase().includes(q)) ||
        (s.subject && s.subject.toLowerCase().includes(q)) ||
        (s.description && s.description.toLowerCase().includes(q))
    );
  }, [snapshots, q]);

  // Filtered Podcasts
  const filteredPodcasts = useMemo(() => {
    if (!savedPodcasts) return [];
    if (!q) return savedPodcasts;
    return savedPodcasts.filter(
      (p) =>
        (p.title && p.title.toLowerCase().includes(q)) ||
        (p.topicTitle && p.topicTitle.toLowerCase().includes(q)) ||
        (p.subject && p.subject.toLowerCase().includes(q))
    );
  }, [savedPodcasts, q]);

  return (
    <div className="space-y-5">
      {/* 1. Clean Media Vault Header with 2-Way Tab Switcher & Search */}
      <MediaVaultHeader
        activeTab={activeTab}
        onTabChange={setActiveTab}
        screenshotsCount={snapshots.length}
        podcastsCount={savedPodcasts.length}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        studentName={studentName}
        grade={grade}
        board={board}
      />

      {/* 2. Media View: Screenshots or Audio Podcasts */}
      {activeTab === "screenshots" ? (
        <SnapshotsGridList
          snapshots={snapshots}
          filteredSnapshots={filteredSnapshots}
          snapshotsViewMode="grid"
          snapshotScrollContainerRef={{ current: null }}
          snapshotSearchQuery={searchQuery}
          subject={subject}
          onOpenSnapshotModal={onOpenSnapshotModal}
          onDeleteSnapshot={onDeleteSnapshot}
        />
      ) : (
        <AudioPodcastsVaultList
          podcasts={savedPodcasts}
          filteredPodcasts={filteredPodcasts}
          searchQuery={searchQuery}
        />
      )}
    </div>
  );
};
