import { useState, useEffect, useMemo } from "react";
import { PRESET_EXPERIMENTS } from "./catalogData";
import { LabSubject, LabExperiment, AISimulationSpec } from "./labTypes";
import { LabMainTab } from "./LabTopHeaderBar";
import { useLabToastState } from "./useLabToastState";
import { useSimulationClock } from "./useSimulationClock";
import { useUserCustomSims } from "./useUserCustomSims";
import {
  filterExperimentsByGrade,
  isExperimentMatchingGrade,
  resolveGradeSafeExperiment,
} from "./gradeFilterHelper";

interface UseVirtualLabStateProps {
  studentGrade?: string;
  studentSubject?: string;
  onOpenClassroomWithTopic?: (topicTitle: string, experimentDetails?: any) => void;
  initialTab?: LabMainTab;
}

export function useVirtualLabState({
  studentGrade = "Class 8",
  studentSubject = "Physics",
  onOpenClassroomWithTopic,
  initialTab = "ready",
}: UseVirtualLabStateProps) {
  const [activeTab, setActiveTab] = useState<LabMainTab>(initialTab);

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);
  const [selectedSubject, setSelectedSubject] = useState<LabSubject>("all");
  const [activeAISim, setActiveAISim] = useState<AISimulationSpec | null>(null);
  const [isLive, setIsLive] = useState(true);

  const { simTime, realFps, handleStepForward } = useSimulationClock(isLive);
  const { toast, showToast, dismissToast } = useLabToastState();

  const handleSelectAISim = (sim: AISimulationSpec) => {
    setActiveTab("custom_ai");
    setActiveAISim(sim);
    const initParams: Record<string, number> = {};
    sim.parameters.forEach((p) => {
      initParams[p.key] = p.defaultValue;
    });
    setParams(initParams);
  };

  const {
    userCustomSims,
    userCustomExperiments,
    isGeneratingSim,
    generatingTopic,
    handleGenerateSim,
    handleSaveCustomSim,
    handleDeleteCustomSim: baseDeleteCustomSim,
  } = useUserCustomSims({
    studentGrade,
    studentSubject,
    showToast,
    onSimSelected: handleSelectAISim,
  });

  // Strict Class Standard Isolation: Experiments accessible are strictly filtered by studentGrade
  const allExperiments = useMemo(() => {
    const combined = [...userCustomExperiments, ...PRESET_EXPERIMENTS];
    return filterExperimentsByGrade(combined, studentGrade);
  }, [userCustomExperiments, studentGrade]);

  const [selectedExp, setSelectedExp] = useState<LabExperiment>(() => {
    return (
      resolveGradeSafeExperiment(PRESET_EXPERIMENTS, studentGrade) ||
      PRESET_EXPERIMENTS[0]
    );
  });

  const [params, setParams] = useState<Record<string, number>>(() => {
    const initial =
      resolveGradeSafeExperiment(PRESET_EXPERIMENTS, studentGrade) ||
      PRESET_EXPERIMENTS[0];
    return initial?.defaultParams || {};
  });

  // Auto-fallback: If current experiment does not belong to student's grade, auto-select first valid grade experiment
  useEffect(() => {
    if (!isExperimentMatchingGrade(selectedExp, studentGrade)) {
      const safeExp = resolveGradeSafeExperiment(allExperiments, studentGrade);
      if (safeExp) {
        setSelectedExp(safeExp);
        setParams(safeExp.defaultParams || {});
      }
    }
  }, [studentGrade, allExperiments, selectedExp]);

  const [logRecords, setLogRecords] = useState<any[]>(() => {
    try {
      const saved = localStorage.getItem("stem_lab_user_observations");
      return saved ? JSON.parse(saved) : [];
    } catch (_) {
      return [];
    }
  });

  const handleSelectExperiment = (exp: LabExperiment) => {
    setSelectedExp(exp);
    setParams(exp.defaultParams || {});
  };

  const handleParamChange = (key: string, val: number) => {
    setParams((prev) => ({ ...prev, [key]: val }));
  };

  const handleResetParams = () => {
    if (activeTab === "custom_ai" && activeAISim) {
      const init: Record<string, number> = {};
      activeAISim.parameters.forEach((p) => {
        init[p.key] = p.defaultValue;
      });
      setParams(init);
    } else {
      setParams(selectedExp.defaultParams || {});
    }
  };

  const handleToggleLive = () => {
    setIsLive((prev) => !prev);
  };

  const handleLogReading = () => {
    const newRecord = {
      id: "log_" + Date.now(),
      timestamp: new Date().toLocaleTimeString(),
      experimentTitle:
        activeTab === "custom_ai" && activeAISim
          ? activeAISim.title
          : selectedExp.title,
      inputs: { ...params },
    };
    setLogRecords((prev) => {
      const updated = [newRecord, ...prev];
      try {
        localStorage.setItem("stem_lab_user_observations", JSON.stringify(updated));
      } catch (_) {}
      return updated;
    });
  };

  const handleClearLogs = () => {
    setLogRecords([]);
    try {
      localStorage.removeItem("stem_lab_user_observations");
    } catch (_) {}
  };

  const handleScrollToSliders = () => {
    const el = document.getElementById("lab-parameter-deck-root");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleExplainOnWhiteboard = () => {
    const title =
      activeTab === "custom_ai" && activeAISim
        ? activeAISim.title
        : selectedExp.title;
    const formula =
      activeTab === "custom_ai" && activeAISim
        ? activeAISim.conceptFormula
        : selectedExp.conceptFormula;
    if (onOpenClassroomWithTopic) {
      onOpenClassroomWithTopic(title, {
        conceptFormula: formula,
        subject: selectedExp.subject,
        activeParams: params,
      });
    }
  };

  const handleDeleteCustomSim = (id: string) => {
    baseDeleteCustomSim(id);
    if (activeAISim?.id === id) {
      setActiveAISim(null);
    }
    if (selectedExp?.id === id) {
      const safeExp = resolveGradeSafeExperiment(allExperiments, studentGrade);
      if (safeExp) {
        setSelectedExp(safeExp);
        setParams(safeExp.defaultParams || {});
      }
    }
  };

  return {
    activeTab,
    setActiveTab,
    selectedSubject,
    setSelectedSubject,
    selectedExp,
    allExperiments,
    userCustomExperiments,
    activeAISim,
    setActiveAISim,
    isGeneratingSim,
    generatingTopic,
    params,
    isLive,
    simTime,
    realFps,
    logRecords,
    userCustomSims,
    toast,
    dismissToast,
    handleSelectExperiment,
    handleParamChange,
    handleResetParams,
    handleToggleLive,
    handleStepForward,
    handleLogReading,
    handleClearLogs,
    handleScrollToSliders,
    handleExplainOnWhiteboard,
    handleGenerateSim,
    handleSelectAISim,
    handleSaveCustomSim,
    handleDeleteCustomSim,
  };
}
