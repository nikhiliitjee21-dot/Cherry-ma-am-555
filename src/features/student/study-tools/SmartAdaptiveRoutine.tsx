import React from "react";
import { AnimatePresence, motion } from "motion/react";
import { Sparkles } from "lucide-react";
import {
  RoutineSlot,
  RoutineProfile,
  SmartAdaptiveRoutineProps,
} from "../../../components/routine/types";
import { DEFAULT_SLOTS } from "../../../components/routine/defaultSlots";
import { PomodoroTimerCard } from "../../../components/routine/PomodoroTimerCard";
import { RoutineCustomizerDrawer } from "../../../components/routine/RoutineCustomizerDrawer";
import { RoutineHeaderCard } from "../../../components/routine/RoutineHeaderCard";
import { RoutineSlotItem } from "../../../components/routine/RoutineSlotItem";
import { useSmartRoutine } from "../../../components/routine/useSmartRoutine";

export type { RoutineSlot, RoutineProfile, SmartAdaptiveRoutineProps };

export const SmartAdaptiveRoutine: React.FC<SmartAdaptiveRoutineProps> = ({
  subject = "Mathematics",
  onNavigateToClassroom,
  onAskKiaraCustomRoutine,
}) => {
  const {
    profile,
    slots,
    setSlots,
    showCustomizer,
    setShowCustomizer,
    schoolHours,
    setSchoolHours,
    targetFocusSubject,
    setTargetFocusSubject,
    dailyFocusGoalHrs,
    setDailyFocusGoalHrs,
    isPomodoroActive,
    setIsPomodoroActive,
    pomodoroMode,
    setPomodoroMode,
    timeLeftSec,
    setTimeLeftSec,
    isTimerRunning,
    setIsTimerRunning,
    activeTaskTitle,
    completedPomodoros,
    ambientSound,
    setAmbientSound,
    handleToggleSlot,
    handleStartSlotPomodoro,
    handleSelectProfile,
    handleRecalculateAdaptive,
  } = useSmartRoutine(subject);

  const completedSlots = slots.filter((s) => s.completed).length;
  const totalSlots = slots.length;
  const totalFocusMins = slots
    .filter((s) => s.completed && s.category === "focus")
    .reduce((acc, s) => acc + s.durationMins, 0);

  return (
    <div className="space-y-4 text-left font-sans">
      <RoutineHeaderCard
        profile={profile}
        completedSlots={completedSlots}
        totalSlots={totalSlots}
        totalFocusMins={totalFocusMins}
        completedPomodoros={completedPomodoros}
        isPomodoroActive={isPomodoroActive}
        showCustomizer={showCustomizer}
        onTogglePomodoro={() => setIsPomodoroActive((prev) => !prev)}
        onToggleCustomizer={() => setShowCustomizer((prev) => !prev)}
      />

      {/* Dynamic Schedule Customizer Drawer */}
      <AnimatePresence>
        {showCustomizer && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <RoutineCustomizerDrawer
              profile={profile}
              schoolHours={schoolHours}
              setSchoolHours={setSchoolHours}
              targetFocusSubject={targetFocusSubject}
              setTargetFocusSubject={setTargetFocusSubject}
              dailyFocusGoalHrs={dailyFocusGoalHrs}
              setDailyFocusGoalHrs={setDailyFocusGoalHrs}
              onSelectProfile={handleSelectProfile}
              onResetToDefault={() => {
                setSlots(DEFAULT_SLOTS[profile]);
                setShowCustomizer(false);
              }}
              onApplyRecalculation={handleRecalculateAdaptive}
              onClose={() => setShowCustomizer(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Built-in Pomodoro Focus Engine */}
      <AnimatePresence>
        {isPomodoroActive && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
          >
            <PomodoroTimerCard
              isTimerRunning={isTimerRunning}
              activeTaskTitle={activeTaskTitle}
              pomodoroMode={pomodoroMode}
              timeLeftSec={timeLeftSec}
              ambientSound={ambientSound}
              onSetPomodoroMode={(mode) => {
                setPomodoroMode(mode);
                setTimeLeftSec(
                  mode === "work" ? 25 * 60 : mode === "short_break" ? 5 * 60 : 15 * 60
                );
                setIsTimerRunning(false);
              }}
              onToggleTimer={() => setIsTimerRunning((prev) => !prev)}
              onResetTimer={() => {
                setIsTimerRunning(false);
                setTimeLeftSec(
                  pomodoroMode === "work" ? 25 * 60 : pomodoroMode === "short_break" ? 5 * 60 : 15 * 60
                );
              }}
              onSetAmbientSound={setAmbientSound}
              onNavigateToClassroom={onNavigateToClassroom}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Schedule Timeline Blocks */}
      <div className="space-y-2.5">
        {slots.map((slot) => (
          <RoutineSlotItem
            key={slot.id}
            slot={slot}
            onToggleSlot={handleToggleSlot}
            onStartSlotPomodoro={handleStartSlotPomodoro}
            onNavigateToClassroom={onNavigateToClassroom}
          />
        ))}
      </div>

      {/* Bottom Ask Kiara Custom Timetable CTA */}
      <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => {
            if (onAskKiaraCustomRoutine) {
              onAskKiaraCustomRoutine(
                `Kiara, mujhe mera daily study routine customize karna hai. Mere school timing ${schoolHours} hain aur daily focus goal ${dailyFocusGoalHrs} ghante hai.`
              );
            }
          }}
          className="w-full sm:w-auto bg-[#796AEF] hover:bg-indigo-700 text-white text-xs font-bold uppercase px-6 py-3 rounded-2xl transition-all cursor-pointer shadow-md active:scale-95 flex items-center justify-center gap-2"
        >
          <Sparkles className="w-4 h-4" />
          <span>Ask Kiara AI to Customize My 24H Timetable 📅</span>
        </button>
      </div>
    </div>
  );
};

export default SmartAdaptiveRoutine;
