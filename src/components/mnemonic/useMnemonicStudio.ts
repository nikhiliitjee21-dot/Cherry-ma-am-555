import React, { useState, useEffect } from "react";
import { MnemonicItem } from "./types";
import { SEED_MNEMONICS } from "./seedMnemonics";
import { apiFetch } from "../../utils/apiConfig";

const VAULT_STORAGE_KEY = "cherry_kiara_mnemonic_vault_v1";

export function useMnemonicStudio(
  studentName: string = "Student",
  grade: string = "10",
  board: string = "CBSE"
) {
  const [mnemonics, setMnemonics] = useState<MnemonicItem[]>(SEED_MNEMONICS);
  const [selectedSubject, setSelectedSubject] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [savedVaultIds, setSavedVaultIds] = useState<string[]>([]);
  const [flippedCardId, setFlippedCardId] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  // Generator form states
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [customTopic, setCustomTopic] = useState<string>("");
  const [generatorStyle, setGeneratorStyle] = useState<
    "all" | "bollywood" | "acronym" | "visual_story"
  >("bollywood");
  const [generatorSubject, setGeneratorSubject] = useState<
    "Physics" | "Chemistry" | "Mathematics" | "Biology"
  >("Physics");
  const [showGeneratorDrawer, setShowGeneratorDrawer] = useState<boolean>(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(VAULT_STORAGE_KEY);
      if (saved) {
        setSavedVaultIds(JSON.parse(saved));
      }
    } catch (e) {
      console.warn("Failed to load mnemonic vault:", e);
    }
  }, []);

  const toggleSaveVault = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setSavedVaultIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem(VAULT_STORAGE_KEY, JSON.stringify(next));
      } catch (err) {}
      return next;
    });
  };

  const handleToggleMastered = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setMnemonics((prev) =>
      prev.map((item) => (item.id === id ? { ...item, mastered: !item.mastered } : item))
    );
  };

  const handleListenTrick = (mnemonic: MnemonicItem, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();

    if (speakingId === mnemonic.id) {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      setSpeakingId(null);
      return;
    }

    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      alert("Speech synthesis is not supported on this browser.");
      return;
    }

    window.speechSynthesis.cancel();
    const textToSpeak = mnemonic.audioScript || mnemonic.trickPhrase;
    const utterance = new SpeechSynthesisUtterance(textToSpeak.replace(/[*#_~]/g, ""));
    utterance.rate = 1.0;
    utterance.pitch = 1.1;

    const voices = window.speechSynthesis.getVoices();
    const preferredVoice = voices.find(
      (v) =>
        v.name.toLowerCase().includes("female") ||
        v.name.toLowerCase().includes("zira") ||
        v.lang.includes("en-IN") ||
        v.lang.includes("hi-IN")
    );
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);

    setSpeakingId(mnemonic.id);
    window.speechSynthesis.speak(utterance);
  };

  const handleGenerateCustomMnemonic = async (topicToGen?: string) => {
    const topic = topicToGen || customTopic;
    if (!topic || !topic.trim()) return;

    setIsGenerating(true);
    const abortCtrl = new AbortController();
    const timeoutId = setTimeout(() => abortCtrl.abort(), 25000);
    try {
      const res = await apiFetch("/api/generate-mnemonic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: abortCtrl.signal,
        body: JSON.stringify({
          topic: topic.trim(),
          subject: generatorSubject,
          grade,
          board,
          style: generatorStyle,
          studentName,
        }),
      });
      clearTimeout(timeoutId);

      const data = await res.json();
      if (data.success && Array.isArray(data.mnemonics) && data.mnemonics.length > 0) {
        const formatted: MnemonicItem[] = data.mnemonics.map((m: any, idx: number) => ({
          id: m.id || `custom-${Date.now()}-${idx}`,
          title: m.title || `${topic} Memory Trick`,
          topic: m.topic || topic,
          subject: m.subject || generatorSubject,
          style: m.style || generatorStyle,
          trickPhrase: m.trickPhrase || `Memory Anchor for ${topic}`,
          explanation: m.explanation || "Break down the core keywords into simple steps.",
          formulaOrRule: m.formulaOrRule || `Key Formula for ${topic}`,
          visualCue: m.visualCue || "Imagine this concept clearly in your mind!",
          funScore: m.funScore || 95,
          audioScript: m.audioScript || m.trickPhrase,
          mastered: false,
        }));

        setMnemonics((prev) => [...formatted, ...prev]);
        setCustomTopic("");
        setShowGeneratorDrawer(false);
        if (formatted[0]) {
          setFlippedCardId(formatted[0].id);
        }
      }
    } catch (err) {
      clearTimeout(timeoutId);
      console.warn("Failed to generate custom mnemonic:", err);
    } finally {
      setIsGenerating(false);
    }
  };

  const filteredMnemonics = mnemonics.filter((item) => {
    const matchesSubject =
      selectedSubject === "All" ||
      (selectedSubject === "Vault"
        ? savedVaultIds.includes(item.id)
        : item.subject === selectedSubject);

    const matchesSearch =
      !searchQuery.trim() ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.trickPhrase.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesSubject && matchesSearch;
  });

  const masteredCount = mnemonics.filter((m) => m.mastered).length;
  const masteryPercentage =
    mnemonics.length > 0 ? Math.round((masteredCount / mnemonics.length) * 100) : 0;

  return {
    mnemonics,
    selectedSubject,
    setSelectedSubject,
    searchQuery,
    setSearchQuery,
    savedVaultIds,
    flippedCardId,
    setFlippedCardId,
    speakingId,
    isGenerating,
    customTopic,
    setCustomTopic,
    generatorStyle,
    setGeneratorStyle,
    generatorSubject,
    setGeneratorSubject,
    showGeneratorDrawer,
    setShowGeneratorDrawer,
    toggleSaveVault,
    handleToggleMastered,
    handleListenTrick,
    handleGenerateCustomMnemonic,
    filteredMnemonics,
    masteredCount,
    masteryPercentage,
  };
}
