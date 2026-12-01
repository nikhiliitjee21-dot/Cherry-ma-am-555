import { useState } from "react";
import { AudioPodcastData } from "../../types";
import { generateAudioPodcast } from "../../services/podcastService";

export interface UsePosterAudioOverviewParams {
  topic: string;
  subject: string;
  grade: string;
  notesText?: string;
  showToast?: (msg: string) => void;
}

export function usePosterAudioOverview({
  topic,
  subject,
  grade,
  notesText,
  showToast,
}: UsePosterAudioOverviewParams) {
  const [activePodcast, setActivePodcast] = useState<AudioPodcastData | null>(null);
  const [isAudioModalOpen, setIsAudioModalOpen] = useState(false);
  const [isGeneratingAudio, setIsGeneratingAudio] = useState(false);

  const handlePlayAudioOverview = async () => {
    if (activePodcast) {
      setIsAudioModalOpen(true);
      return;
    }

    setIsGeneratingAudio(true);
    showToast?.("Synthesizing 2-min audio walkthrough with Cherry Ma'am 🎙️...");

    try {
      const podcastData = await generateAudioPodcast({
        topic: topic || "Foundational Concept",
        subject: subject || "Science",
        grade: grade || "Class 10",
        language: "Hinglish",
        notesOrDocumentText: notesText || `${topic} visual cheat sheet summary for ${grade} ${subject}.`,
        episodeType: "concept_deep_dive",
        targetDurationMins: 2,
        hostPair: "cherry_aditi",
      });

      setActivePodcast(podcastData);
      setIsAudioModalOpen(true);
      showToast?.("Audio Overview ready! Playing now 🎧");
    } catch (err) {
      console.warn("[PosterAudioOverview] Generation error:", err);
      showToast?.("Could not load audio overview. Please try again.");
    } finally {
      setIsGeneratingAudio(false);
    }
  };

  const closeAudioModal = () => {
    setIsAudioModalOpen(false);
  };

  return {
    activePodcast,
    isAudioModalOpen,
    isGeneratingAudio,
    handlePlayAudioOverview,
    closeAudioModal,
  };
}
