import { useState, useMemo } from "react";
import { AISimulationSpec } from "./labTypes";
import { matchCuratedSimulation } from "./customSimPresets";
import { apiFetch } from "../../utils/apiConfig";
import { buildFallbackSimulation } from "./generateSimFallback";
import { convertAISimSpecToExperiment } from "./customLabExperimentAdapter";

interface UseUserCustomSimsProps {
  studentGrade: string;
  studentSubject: string;
  showToast: (toast: { type: "success" | "info" | "error"; message: string }) => void;
  onSimSelected: (sim: AISimulationSpec) => void;
}

export function useUserCustomSims({
  studentGrade,
  studentSubject,
  showToast,
  onSimSelected,
}: UseUserCustomSimsProps) {
  const [userCustomSims, setUserCustomSims] = useState<AISimulationSpec[]>(() => {
    try {
      const saved = localStorage.getItem("stem_lab_user_custom_sims");
      return saved ? JSON.parse(saved) : [];
    } catch (_) {
      return [];
    }
  });

  const [isGeneratingSim, setIsGeneratingSim] = useState(false);
  const [generatingTopic, setGeneratingTopic] = useState("");

  const userCustomExperiments = useMemo(() => {
    return userCustomSims.map(convertAISimSpecToExperiment);
  }, [userCustomSims]);

  const handleSaveCustomSim = (sim: AISimulationSpec) => {
    setUserCustomSims((prev) => {
      const filtered = prev.filter((s) => s.id !== sim.id);
      const updated = [sim, ...filtered];
      try {
        localStorage.setItem("stem_lab_user_custom_sims", JSON.stringify(updated));
      } catch (_) {}
      return updated;
    });
  };

  const handleDeleteCustomSim = (id: string) => {
    setUserCustomSims((prev) => {
      const updated = prev.filter((s) => s.id !== id);
      try {
        localStorage.setItem("stem_lab_user_custom_sims", JSON.stringify(updated));
      } catch (_) {}
      return updated;
    });
  };

  const handleGenerateSim = async (topic: string) => {
    if (!topic || !topic.trim()) return;
    const cleanTopic = topic.trim();

    // 1. Instant 0ms matching for curated presets
    const matchedCurated = matchCuratedSimulation(cleanTopic);
    if (matchedCurated) {
      const instantSim: AISimulationSpec = {
        ...matchedCurated,
        id: matchedCurated.id || `sim-curated-${Date.now()}`,
        topic: cleanTopic,
        title: matchedCurated.title || cleanTopic,
      };
      onSimSelected(instantSim);
      handleSaveCustomSim(instantSim);
      return;
    }

    // 2. Dynamic generation with procedural fallback
    setGeneratingTopic(cleanTopic);
    setIsGeneratingSim(true);
    try {
      const resp = await apiFetch("/api/generate-simulation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: cleanTopic, grade: studentGrade, subject: studentSubject }),
      });
      const data = await resp.json();
      const simData = data.simulation || data.data;

      if (data.success && simData) {
        onSimSelected(simData);
        handleSaveCustomSim(simData);
        showToast({
          type: "success",
          message: `AI simulation for "${cleanTopic}" generated!`,
        });
        return;
      }
      throw new Error(data?.error || "AI generation failed");
    } catch (err) {
      console.warn("Could not generate simulation, activating procedural fallback:", err);
      const fallbackSim = buildFallbackSimulation(cleanTopic, studentGrade, studentSubject);
      onSimSelected(fallbackSim);
      handleSaveCustomSim(fallbackSim);
      showToast({
        type: "info",
        message: `Loaded simulation model for "${cleanTopic}".`,
      });
    } finally {
      setIsGeneratingSim(false);
      setGeneratingTopic("");
    }
  };

  return {
    userCustomSims,
    userCustomExperiments,
    isGeneratingSim,
    generatingTopic,
    handleGenerateSim,
    handleSaveCustomSim,
    handleDeleteCustomSim,
  };
}
