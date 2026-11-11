/**
 * useAudioOverviewStudio.ts
 * Modular hook managing Audio Overview Studio state, file extraction, AI generation, and offline storage
 */
import React, { useState, useEffect, useRef } from "react";
import { AudioPodcastData, PodcastLanguage, PodcastEpisodeType } from "../../../types";
import { generateAudioPodcast } from "../../../services/podcastService";
import { buildProceduralPodcast } from "../../../utils/podcastEngine";
import { downloadAndSavePodcastForOffline } from "../../../utils/offlineAudioStorage";
import { registerAudioOverviewInVault } from "../../../utils/vault/audioOverviewVaultSync";
import {
  AudioOverviewStudioProps,
  SourceFileState,
  SourceType,
  HostPairType,
  ActiveSourceDetails,
} from "./studioTypes";
import {
  extractDocumentContent,
  detectSubjectFromPastedText,
  detectTopicFromPastedText,
} from "./studioSourceExtractor";
import { useStudioOfflineLibrary } from "./useStudioOfflineLibrary";

export function useAudioOverviewStudio({
  studentDetails,
  activeDocument,
  addToast,
  onOpenPodcast,
}: AudioOverviewStudioProps) {
  const [sourceType, setSourceType] = useState<SourceType>("upload");
  const [sourceFile, setSourceFile] = useState<SourceFileState | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<string>(
    activeDocument?.detectedSubject || studentDetails.subject || "Physics"
  );
  const [pastedText, setPastedText] = useState<string>("");
  const [topicName, setTopicName] = useState<string>("");

  const resolvedLanguage: PodcastLanguage = (() => {
    const medium = (studentDetails?.mediumOfLearning || "").trim().toLowerCase();
    if (medium.includes("hindi") || medium === "हिंदी") return "Hindi";
    if (medium.includes("english")) return "English";
    return "Hinglish";
  })();

  const [episodeType, setEpisodeType] = useState<PodcastEpisodeType>("rapid_viva");
  const [targetDurationMins, setTargetDurationMins] = useState<number>(3);
  const [hostPair, setHostPair] = useState<HostPairType>("cherry_riya");

  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generationStep, setGenerationStep] = useState<string>("");
  const [generatedPodcast, setGeneratedPodcast] = useState<AudioPodcastData | null>(null);
  const [enableInteractiveMode, setEnableInteractiveMode] = useState<boolean>(true);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Sub-hook for offline library state & operations
  const {
    savedEpisodes,
    offlineEpisodes,
    activeLibraryTab,
    setActiveLibraryTab,
    refreshOfflineLibrary,
    handleDeleteOfflineRecord,
    handleDownloadOfflineRecordWav,
  } = useStudioOfflineLibrary({
    generatedPodcast,
    addToast,
  });

  useEffect(() => {
    if (activeDocument) {
      if (activeDocument.detectedSubject) {
        setSelectedSubject(activeDocument.detectedSubject);
      }
      if (activeDocument.detectedTitle && !/^[0-9\s_.-]+$/.test(activeDocument.detectedTitle)) {
        setTopicName(activeDocument.detectedTitle);
      }
    }
  }, [activeDocument]);

  const handleFileSelect = async (file: File) => {
    if (!file) return;
    if (file.size > 15 * 1024 * 1024) {
      addToast("File is too large! Please choose a file under 15MB.", "error");
      return;
    }

    setSourceFile({
      name: file.name,
      size: file.size,
      text: "",
      isExtracting: true,
    });
    addToast(`Extracting source content from "${file.name}"... 📄`, "info");

    try {
      const result = await extractDocumentContent(
        file,
        selectedSubject || studentDetails.subject || "Academic"
      );

      if (result.detectedSubject) {
        setSelectedSubject(result.detectedSubject);
      }
      setTopicName(result.topicName);

      setSourceFile({
        name: file.name,
        size: file.size,
        text: result.text,
        isExtracting: false,
        detectedSubject: result.detectedSubject,
      });

      addToast(`Document analyzed! Subject: ${result.detectedSubject || "Verified"} | Topic: ${result.topicName} 🎙️`, "success");
    } catch (err: any) {
      console.warn("File extraction fallback:", err);
      const cleanName = file.name.replace(/\.[^/.]+$/, "");
      const safeTitle = !cleanName || /^[0-9\s_.-]+$/.test(cleanName)
        ? `${selectedSubject || studentDetails.subject || "Academic"} Core Concepts`
        : cleanName;
      setSourceFile({
        name: file.name,
        size: file.size,
        text: `Source content from file: ${safeTitle}. Subject: ${selectedSubject || studentDetails.subject}, Grade: ${studentDetails.grade}`,
        isExtracting: false,
        detectedSubject: selectedSubject || studentDetails.subject,
      });
      setTopicName(safeTitle);
      addToast("File registered as source! 📄", "info");
    }
  };

  const handlePastedTextChange = (text: string) => {
    setPastedText(text);
    if (text.trim().length > 15) {
      const detectedTopic = detectTopicFromPastedText(text);
      if (detectedTopic) {
        setTopicName(detectedTopic);
      }
      const detectedSubj = detectSubjectFromPastedText(text);
      if (detectedSubj) {
        setSelectedSubject(detectedSubj);
      }
    }
  };

  const getActiveSourceDetails = (): ActiveSourceDetails | null => {
    if (sourceType === "upload" && sourceFile) {
      return {
        title: topicName || sourceFile.name,
        text: sourceFile.text,
        typeLabel: "Document / PDF",
        isReady: !sourceFile.isExtracting,
      };
    }
    if (sourceType === "paste" && pastedText.trim()) {
      return {
        title: topicName || "Pasted Notes & Text",
        text: pastedText.trim(),
        typeLabel: "Pasted Text",
        isReady: true,
      };
    }
    return null;
  };

  const handleGeneratePodcast = async () => {
    const activeSource = getActiveSourceDetails();
    if (!activeSource || !activeSource.text.trim()) {
      addToast("Please upload a document or paste notes first to analyze the topic & subject!", "error");
      return;
    }

    const resolvedSubject = selectedSubject || studentDetails.subject || "Physics";
    let finalTopic = topicName.trim();
    if (!finalTopic || /^[0-9\s_.-]+$/.test(finalTopic)) {
      finalTopic = `${resolvedSubject} Comprehensive Overview`;
      setTopicName(finalTopic);
    }

    const isCherry = hostPair === "cherry_riya";
    const mentorName = isCherry ? "Cherry Ma'am" : "Aarav Sir";

    setIsGenerating(true);
    setGenerationStep("Analyzing source content & core mental models...");
    addToast(`🎙️ Starting 2-Host Audio Overview with ${mentorName} & Riya...`, "info");

    const sourceText = activeSource.text;

    try {
      setTimeout(() => {
        setGenerationStep(`Scripting ${mentorName} & Riya Socratic dialogue...`);
      }, 1200);

      setTimeout(() => {
        setGenerationStep("Synthesizing analogies, doubts & exam traps...");
      }, 2600);

      const podcastData = await generateAudioPodcast({
        topic: finalTopic,
        subject: resolvedSubject,
        grade: studentDetails.grade || "Class 10-12",
        language: resolvedLanguage,
        notesOrDocumentText: sourceText,
        episodeType,
        targetDurationMins,
        hostPair,
      });

      podcastData.enableInteractiveMode = enableInteractiveMode;
      setGeneratedPodcast(podcastData);
      registerAudioOverviewInVault(podcastData);
      setGenerationStep("🎙️ Synthesizing 24kHz Seamless Audio (Zero Gap)...");

      try {
        await downloadAndSavePodcastForOffline(podcastData, {
          triggerFileDownload: false,
          onProgress: (p) => {
            setGenerationStep(`Synthesizing Turn ${p.currentTurn}/${p.totalTurns} (${p.speakerName})...`);
          },
        });
        await refreshOfflineLibrary();
      } catch (synthErr) {
        console.warn("[useAudioOverviewStudio] Seamless audio pre-synthesis notice:", synthErr);
      }

      setIsGenerating(false);
      setGenerationStep("");
      addToast("🎉 24kHz Seamless Audio Overview ready! (Zero Gap)", "success");
      onOpenPodcast(podcastData);
    } catch (err: any) {
      console.error("[useAudioOverviewStudio] Generation failed, recovering with procedural overview:", err);
      try {
        const fallbackPodcast = buildProceduralPodcast(
          finalTopic,
          resolvedSubject,
          studentDetails.grade || "Class 10-12",
          resolvedLanguage,
          hostPair,
          episodeType
        );
        fallbackPodcast.enableInteractiveMode = enableInteractiveMode;
        setGeneratedPodcast(fallbackPodcast);
        registerAudioOverviewInVault(fallbackPodcast);
        setGenerationStep("🎙️ Synthesizing 24kHz Seamless Audio...");
        try {
          await downloadAndSavePodcastForOffline(fallbackPodcast, {
            triggerFileDownload: false,
            onProgress: (p) => {
              setGenerationStep(`Synthesizing Turn ${p.currentTurn}/${p.totalTurns} (${p.speakerName})...`);
            },
          });
          await refreshOfflineLibrary();
        } catch (fallbackSynthErr) {
          console.warn("[useAudioOverviewStudio] Procedural audio synthesis notice:", fallbackSynthErr);
        }
        setIsGenerating(false);
        setGenerationStep("");
        addToast("🎉 Audio Overview ready! Launching player...", "success");
        onOpenPodcast(fallbackPodcast);
      } catch (fallbackErr) {
        console.error("[useAudioOverviewStudio] Procedural recovery failed:", fallbackErr);
        setIsGenerating(false);
        setGenerationStep("");
        addToast(err?.message || "Could not generate audio overview. Please try again!", "error");
      }
    }
  };

  return {
    sourceType,
    setSourceType,
    sourceFile,
    setSourceFile,
    selectedSubject,
    setSelectedSubject,
    pastedText,
    setPastedText,
    topicName,
    setTopicName,
    resolvedLanguage,
    episodeType,
    setEpisodeType,
    targetDurationMins,
    setTargetDurationMins,
    hostPair,
    setHostPair,
    isGenerating,
    generationStep,
    savedEpisodes,
    offlineEpisodes,
    activeLibraryTab,
    setActiveLibraryTab,
    fileInputRef,
    handleFileSelect,
    handlePastedTextChange,
    handleGeneratePodcast,
    handleDeleteOfflineRecord,
    handleDownloadOfflineRecordWav,
    enableInteractiveMode,
    setEnableInteractiveMode,
  };
}
