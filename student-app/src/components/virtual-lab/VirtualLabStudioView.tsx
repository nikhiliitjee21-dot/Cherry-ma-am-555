import React from "react";
import { LabTopHeaderBar } from "./LabTopHeaderBar";
import { ReadyLabsPageView } from "./pages/ReadyLabsPageView";
import { AISimStudioPageView } from "./pages/AISimStudioPageView";
import { LabVisualiserPageView } from "./pages/LabVisualiserPageView";
import { LabNumericalProblemModal } from "./numerical/LabNumericalProblemModal";
import { useNumericalSolverState } from "./numerical/useNumericalSolverState";
import { isNumericalResultMatching } from "./numerical/numericalMatchHelper";
import { LabExperiment, AISimulationSpec } from "./labTypes";
import { PRESET_EXPERIMENTS } from "./catalogData";
import { VirtualLabStudioProps } from "./virtualLabTypes";
import { useVirtualLabState } from "./useVirtualLabState";
import { useLandscapeCinema } from "./landscape/useLandscapeCinema";
import { LabLandscapeCinemaView } from "./landscape/LabLandscapeCinemaView";
import { LabSimToast } from "./LabSimToast";

export const VirtualLabStudioView: React.FC<VirtualLabStudioProps> = ({
  studentGrade = "Class 8",
  studentSubject = "Physics",
  onOpenClassroomWithTopic,
  initialMode = "ready",
  hideHeader = false,
  openVisualiserDirectly = false,
}) => {
  const initialTab = initialMode === "custom_ai" ? "custom_ai" : "ready";
  const {
    activeTab,
    setActiveTab,
    selectedSubject,
    setSelectedSubject,
    selectedExp,
    allExperiments,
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
  } = useVirtualLabState({
    studentGrade,
    studentSubject,
    onOpenClassroomWithTopic,
    initialTab,
  });

  const {
    isModalOpen: isNumericalModalOpen,
    isSolving: isSolvingNumerical,
    problemInput: numericalProblemInput,
    setProblemInput: setNumericalProblemInput,
    parsedResult: parsedNumericalResult,
    errorMsg: numericalErrorMsg,
    isSolutionOpen: isNumericalSolutionOpen,
    setIsSolutionOpen: setIsNumericalSolutionOpen,
    handleOpenModal: handleOpenNumericalModal,
    handleCloseModal: handleCloseNumericalModal,
    handleSolve: handleSolveNumerical,
    handleDismissSolution,
    restoreNumericalResult,
  } = useNumericalSolverState({
    onLoadSimSpec: (spec, initialParams) => {
      setActiveTab("custom_ai");
      handleSelectAISim(spec);
      handleSaveCustomSim(spec);
      Object.entries(initialParams).forEach(([k, v]) => handleParamChange(k, v));
    },
    studentGrade,
    studentSubject,
  });

  const isMatchingNumericalSim = isNumericalResultMatching(
    parsedNumericalResult,
    activeTab,
    activeAISim,
    selectedExp
  );

  const handleSelectExpWithNumericalRestore = (exp: LabExperiment) => {
    handleSelectExperiment(exp);
    if (exp.isCustomAISim && exp.aiSimSpec?.numericalResult) {
      restoreNumericalResult(exp.aiSimSpec.numericalResult);
    }
  };

  const handleSelectAISimWithNumericalRestore = (sim: AISimulationSpec) => {
    handleSelectAISim(sim);
    if (sim.numericalResult) {
      restoreNumericalResult(sim.numericalResult);
    }
  };

  React.useEffect(() => {
    if (selectedExp?.isCustomAISim && selectedExp.aiSimSpec?.numericalResult) {
      restoreNumericalResult(selectedExp.aiSimSpec.numericalResult);
    }
  }, [selectedExp?.id]);

  const handleViewDerivation = () => {
    setIsNumericalSolutionOpen(true);
    setTimeout(() => {
      const card = document.getElementById("lab-numerical-solution-card");
      if (card) {
        card.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, 100);
  };

  const {
    isCinemaOpen,
    openCinema,
    closeCinema,
  } = useLandscapeCinema();

  React.useEffect(() => {
    if (openVisualiserDirectly && initialMode !== "visualiser") {
      handleOpenNumericalModal();
    }
  }, [openVisualiserDirectly, initialMode]);

  return (
    <div className="flex-1 w-full h-full min-h-0 overflow-y-auto bg-[#F6F7FB] px-3.5 py-4 pb-28 sm:p-5 sm:pb-20 flex flex-col gap-3.5 max-w-lg mx-auto select-none">
      {/* Dynamic Mobile Toast Notifications */}
      <LabSimToast toast={toast} onDismiss={dismissToast} />

      {/* 1. Top Header Bar (Dual Tabs + AI Visualiser, 60 FPS Engine) */}
      {!hideHeader && (
        <LabTopHeaderBar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          readyCount={allExperiments.length}
          aiSimCount={userCustomSims.length}
          fps={realFps}
          onOpenVisualiser={handleOpenNumericalModal}
          hasActiveSolution={isMatchingNumericalSim}
          onViewDerivation={handleViewDerivation}
          scenarioName={parsedNumericalResult?.detectedScenario}
          isDerivationOpen={isNumericalSolutionOpen}
        />
      )}

      {/* 2. Modular Mode Page Views */}
      {initialMode === "visualiser" ? (
        <LabVisualiserPageView
          studentGrade={studentGrade}
          problemInput={numericalProblemInput}
          onChangeInput={setNumericalProblemInput}
          onSubmit={handleSolveNumerical}
          isSolving={isSolvingNumerical}
          errorMsg={numericalErrorMsg}
          parsedResult={parsedNumericalResult}
          isSolutionOpen={isNumericalSolutionOpen}
          onToggleSolution={() => setIsNumericalSolutionOpen((v) => !v)}
          onDismissSolution={handleDismissSolution}
          activeAISim={activeAISim}
          activeExp={selectedExp}
          params={params}
          onParamChange={handleParamChange}
          isLive={isLive}
          onToggleLive={handleToggleLive}
          onStepForward={handleStepForward}
          onReset={handleResetParams}
          simTime={simTime}
          onOpenCinema={openCinema}
          onExplainOnWhiteboard={handleExplainOnWhiteboard}
          onOpenClassroomWithTopic={onOpenClassroomWithTopic}
        />
      ) : activeTab === "ready" ? (
        <ReadyLabsPageView
          studentGrade={studentGrade}
          selectedSubject={selectedSubject}
          onSelectSubject={setSelectedSubject}
          experiments={allExperiments}
          activeExp={selectedExp}
          onSelectExperiment={handleSelectExpWithNumericalRestore}
          onDeleteCustomExperiment={handleDeleteCustomSim}
          params={params}
          onParamChange={handleParamChange}
          isLive={isLive}
          onToggleLive={handleToggleLive}
          onStepForward={handleStepForward}
          onReset={handleResetParams}
          onLogReading={handleLogReading}
          logRecords={logRecords}
          onClearLogs={handleClearLogs}
          onScrollToSliders={handleScrollToSliders}
          simTime={simTime}
          onOpenCinema={openCinema}
          onExplainOnWhiteboard={handleExplainOnWhiteboard}
          isMatchingNumericalSim={isMatchingNumericalSim}
          parsedNumericalResult={parsedNumericalResult}
          isNumericalSolutionOpen={isNumericalSolutionOpen}
          setIsNumericalSolutionOpen={setIsNumericalSolutionOpen}
          onDismissSolution={handleDismissSolution}
          onOpenClassroomWithTopic={onOpenClassroomWithTopic}
        />
      ) : (
        <AISimStudioPageView
          onGenerateSim={handleGenerateSim}
          isGeneratingSim={isGeneratingSim}
          generatingTopic={generatingTopic}
          userCustomSims={userCustomSims}
          activeAISim={activeAISim}
          onSelectSim={handleSelectAISimWithNumericalRestore}
          onDeleteSim={handleDeleteCustomSim}
          params={params}
          onParamChange={handleParamChange}
          isLive={isLive}
          onToggleLive={handleToggleLive}
          onStepForward={handleStepForward}
          onReset={handleResetParams}
          onLogReading={handleLogReading}
          logRecords={logRecords}
          onClearLogs={handleClearLogs}
          onScrollToSliders={handleScrollToSliders}
          simTime={simTime}
          onOpenCinema={openCinema}
          onExplainOnWhiteboard={handleExplainOnWhiteboard}
          isMatchingNumericalSim={isMatchingNumericalSim}
          parsedNumericalResult={parsedNumericalResult}
          isNumericalSolutionOpen={isNumericalSolutionOpen}
          setIsNumericalSolutionOpen={setIsNumericalSolutionOpen}
          onDismissSolution={handleDismissSolution}
          onOpenClassroomWithTopic={onOpenClassroomWithTopic}
        />
      )}

      {/* 7. AI Numerical Problem Input Modal */}
      <LabNumericalProblemModal
        isOpen={isNumericalModalOpen}
        onClose={handleCloseNumericalModal}
        studentGrade={studentGrade}
        problemInput={numericalProblemInput}
        onChangeInput={setNumericalProblemInput}
        onSubmit={handleSolveNumerical}
        isSolving={isSolvingNumerical}
        errorMsg={numericalErrorMsg}
      />

      {/* 8. 75% : 25% Horizontal Cinema Mode Theater */}
      <LabLandscapeCinemaView
        isOpen={isCinemaOpen}
        onClose={closeCinema}
        activeExp={selectedExp}
        activeAISim={activeAISim}
        isAISimMode={activeTab === "custom_ai"}
        params={params}
        onParamChange={handleParamChange}
        isLive={isLive}
        onToggleLive={handleToggleLive}
        onStepForward={handleStepForward}
        onReset={handleResetParams}
        simTime={simTime}
      />
    </div>
  );
};

export default VirtualLabStudioView;
