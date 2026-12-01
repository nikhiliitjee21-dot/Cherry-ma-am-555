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
  MediaVaultHeader,
  SnapshotsGridList,
  AudioPodcastsVaultList,
} from "./library";
import { useAudioOverviewVaultList } from "../../utils/vault/audioOverviewVaultSync";

export const AccountBooksLibraryView: React.FC<AccountBooksLibraryViewProps> = ({
  studentName,
  grade,
  board,
  subject,
  snapshots = [],
  onOpenSnapshotModal,
  onDeleteSnapshot,
  onBackToHub,
  isEnglish = false,
}) => {
  const [activeTab, setActiveTab] = useState<MediaVaultTab>("screenshots");
  const [searchQuery, setSearchQuery] = useState("");

  // Live auto-synced podcasts strictly from "Audio Overview" learning mode
  const { podcasts: savedPodcasts, handleDelete: handleDeletePodcast } = useAudioOverviewVaultList();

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
    <div className="space-y-4">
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
        subject={subject}
        isEnglish={isEnglish}
        onBackToHub={onBackToHub}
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
          isEnglish={isEnglish}
          onOpenSnapshotModal={onOpenSnapshotModal}
          onDeleteSnapshot={onDeleteSnapshot}
        />
      ) : (
        <AudioPodcastsVaultList
          podcasts={savedPodcasts}
          filteredPodcasts={filteredPodcasts}
          searchQuery={searchQuery}
          isEnglish={isEnglish}
          onDeletePodcast={handleDeletePodcast}
        />
      )}
    </div>
  );
};
